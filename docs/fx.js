/* Interaction effects: cursor spotlight on cards + hidden watermark reveal in every section. */
(() => {
  let raf = 0, ev = null;
  function apply() {
    raf = 0; if (!ev) return;
    const x = ev.clientX, y = ev.clientY;
    // sections: giant outlined word + bit field revealed around the cursor
    document.querySelectorAll('.section').forEach(s => {
      const r = s.getBoundingClientRect();
      if (y < r.top - 300 || y > r.bottom + 300) return;
      s.style.setProperty('--mx', (x - r.left) + 'px'); s.style.setProperty('--my', (y - r.top) + 'px');
    });
    // cards: glow border + local bit field
    document.querySelectorAll('.spot').forEach(c => {
      const r = c.getBoundingClientRect();
      if (r.bottom < -50 || r.top > innerHeight + 50) return;
      c.style.setProperty('--x', (x - r.left) + 'px'); c.style.setProperty('--y', (y - r.top) + 'px');
    });
  }
  addEventListener('pointermove', e => { ev = e; if (!raf) raf = requestAnimationFrame(apply); }, { passive: true });
  addEventListener('scroll', () => { if (ev && !raf) raf = requestAnimationFrame(apply); }, { passive: true });

  // highlight the current section in the nav
  addEventListener('DOMContentLoaded', () => {
    const links = [...document.querySelectorAll('.nav-links a')];
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('.section').forEach(s => io.observe(s));
  });
})();
