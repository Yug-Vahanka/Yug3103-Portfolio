// ── HERO ANIMATIONS (GSAP) ────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  gsap.fromTo(
    '.hero-eyebrow',
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.9, delay: 1.2, ease: 'power3.out' }
  );
  gsap.fromTo(
    '.hero-name',
    { opacity: 0, y: 60 },
    { opacity: 1, y: 0, duration: 1.1, delay: 1.5, ease: 'power3.out' }
  );
  gsap.fromTo(
    '.hero-role',
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.9, delay: 1.9, ease: 'power3.out' }
  );
  gsap.fromTo(
    '.hero-cta',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.9, delay: 2.2, ease: 'power3.out' }
  );
});
