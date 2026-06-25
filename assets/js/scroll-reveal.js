// ── SCROLL REVEAL ─────────────────────────────────────────────
(function () {
  const items = document.querySelectorAll(
    '.skill-card, .project-card, .timeline-item, .cert-card, .stats-bar .stat-item'
  );

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el    = entry.target;
        const delay = el.dataset.delay || 0;
        el.style.transition = `opacity 0.7s ease ${delay}s, transform 0.7s cubic-bezier(0.34,1.4,0.64,1) ${delay}s`;
        el.style.opacity    = '1';
        el.style.transform  = 'translateY(0) scale(1)';
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.1 });

  items.forEach((el, i) => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(36px) scale(0.98)';
    el.dataset.delay   = (i % 4) * 0.1;
    obs.observe(el);
  });
})();
