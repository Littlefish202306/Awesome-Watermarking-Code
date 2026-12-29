/* Hero background: a field of bits hiding an invisible watermark.
   The hidden word is revealed around the cursor (or an auto-wandering probe) and by passing ripples. */
(() => {
  const cv = document.getElementById('hero-canvas');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CELL = 18;
  let W, H, cols, rows, bits, mask, dpr, glyphs = {}, mouse = { x: -1e4, y: -1e4, t: 0 }, ripples = [], visible = true;

  function makeGlyphs() {
    for (const ch of ['0', '1']) {
      for (const tone of ['dim', 'hot']) {
        const c = document.createElement('canvas');
        c.width = c.height = CELL * dpr;
        const g = c.getContext('2d');
        g.scale(dpr, dpr);
        g.font = '600 12px ui-monospace, SFMono-Regular, Menlo, monospace';
        g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillStyle = tone === 'dim' ? '#5b6b8c' : '#ffffff';
        g.fillText(ch, CELL / 2, CELL / 2 + 1);
        glyphs[ch + tone] = c;
      }
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const r = cv.getBoundingClientRect();
    W = r.width; H = r.height;
    if (W < 10 || H < 10) { W = Math.max(W, window.innerWidth); H = Math.max(H, window.innerHeight * 0.88); }
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(W / CELL); rows = Math.ceil(H / CELL);
    bits = new Uint8Array(cols * rows).map(() => Math.random() < 0.5 ? 1 : 0);
    // hidden watermark mask
    const m = document.createElement('canvas'); m.width = cols; m.height = rows;
    const g = m.getContext('2d');
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const word = W > 900 ? 'WATERMARK' : 'WM';
    let fs = rows * 0.5;
    g.font = `900 ${fs}px Inter, Arial Black, sans-serif`;
    while (g.measureText(word).width > cols * 0.9 && fs > 4) { fs -= 1; g.font = `900 ${fs}px Inter, Arial Black, sans-serif`; }
    g.fillText(word, cols / 2, rows * 0.56);
    const d = g.getImageData(0, 0, cols, rows).data;
    mask = new Uint8Array(cols * rows);
    for (let i = 0; i < mask.length; i++) mask[i] = d[i * 4 + 3] > 110 ? 1 : 0;
    makeGlyphs();
  }

  function frame(t) {
    if (!visible) { requestAnimationFrame(frame); return; }
    ctx.clearRect(0, 0, W, H);
    // auto probe when the mouse is idle
    let px = mouse.x, py = mouse.y;
    if (t - mouse.t > 2500) {
      px = W * (0.5 + 0.38 * Math.sin(t / 3100));
      py = H * (0.55 + 0.25 * Math.sin(t / 1900 + 1));
    }
    if (Math.random() < 0.02 && ripples.length < 4) ripples.push({ x: Math.random() * W, y: Math.random() * H, t0: t });
    ripples = ripples.filter(r => t - r.t0 < 5000);
    // flip a few bits
    for (let k = 0; k < 30; k++) { const i = (Math.random() * bits.length) | 0; bits[i] ^= 1; }
    const R = Math.min(260, W * 0.25);
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const i = y * cols + x, cx = x * CELL + CELL / 2, cy = y * CELL + CELL / 2;
        const dx = cx - px, dy = cy - py, d = Math.sqrt(dx * dx + dy * dy);
        let probe = d < R ? (1 - d / R) : 0;
        probe = probe * probe * (3 - 2 * probe);
        let wave = 0;
        for (const r of ripples) {
          const age = (t - r.t0) / 1000, rad = age * 260, dd = Math.hypot(cx - r.x, cy - r.y);
          const band = Math.exp(-((dd - rad) ** 2) / 900) * Math.max(0, 1 - age / 5);
          wave = Math.max(wave, band);
        }
        const inMask = mask[i];
        const lit = inMask ? Math.max(probe, wave * 0.8) : Math.max(probe * 0.18, wave * 0.12);
        const ch = bits[i] ? '1' : '0';
        ctx.globalAlpha = 0.13 + (inMask ? 0.02 : 0);
        ctx.drawImage(glyphs[ch + 'dim'], x * CELL, y * CELL, CELL, CELL);
        if (lit > 0.03) {
          ctx.globalAlpha = Math.min(1, lit);
          if (inMask) {
            const hue = 190 + (x / cols) * 110;
            ctx.fillStyle = `hsla(${hue}, 90%, 62%, ${0.55 * lit})`;
            ctx.fillRect(x * CELL + 2, y * CELL + 2, CELL - 4, CELL - 4);
            ctx.drawImage(glyphs[ch + 'hot'], x * CELL, y * CELL, CELL, CELL);
          } else {
            ctx.drawImage(glyphs[ch + 'hot'], x * CELL, y * CELL, CELL, CELL);
          }
        }
      }
    }
    ctx.globalAlpha = 1;
    if (!reduce) requestAnimationFrame(frame);
  }

  window.addEventListener('resize', () => { resize(); if (reduce) frame(0); });
  cv.parentElement.addEventListener('pointermove', e => {
    const r = cv.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() };
    if (reduce) requestAnimationFrame(frame);
  });
  cv.parentElement.addEventListener('pointerleave', () => { mouse.t = 0; });
  cv.parentElement.addEventListener('click', e => {
    const r = cv.getBoundingClientRect(); ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, t0: performance.now() });
  });
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(cv);
  resize();
  requestAnimationFrame(frame);
})();
