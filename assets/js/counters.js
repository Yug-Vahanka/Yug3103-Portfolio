// ── COUNTER ANIMATION ─────────────────────────────────────────
(function () {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el      = entry.target;
      const target  = parseFloat(el.dataset.target);
      const suffix  = el.dataset.suffix || '';
      const decimals = target % 1 !== 0
        ? (String(target).split('.')[1] || '').length
        : 0;
      const dur = 2200;
      const t0  = performance.now();

      function step(now) {
        const p    = Math.min((now - t0) / dur, 1);
        const ease = 1 - Math.pow(1 - p, 4);
        el.textContent = (target * ease).toFixed(decimals) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-target]').forEach(el => obs.observe(el));
})();
