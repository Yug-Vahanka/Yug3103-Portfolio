// ── MAIN INIT ─────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

  // ── NAV SCROLL STATE ──
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('nav');
    if (window.scrollY > 60) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');

    // Scroll progress bar
    const doc = document.documentElement;
    const pct = (window.scrollY / (doc.scrollHeight - doc.clientHeight)) * 100;
    document.getElementById('progress-bar').style.width = pct + '%';

    // Back to top
    const btt = document.getElementById('back-to-top');
    if (window.scrollY > 600) btt.classList.add('visible');
    else btt.classList.remove('visible');
  });

  // ── MOBILE NAV ──
  document.getElementById('nav-toggle').addEventListener('click', () => {
    document.getElementById('mobile-menu').classList.add('open');
  });
  document.getElementById('mobile-close').addEventListener('click', closeMobileMenu);

  // ── PROJECT CARD TILT RESET (defined in tilt.js — no duplicate here) ──
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--mx', '50%');
      card.style.setProperty('--my', '50%');
    });
  });

});

// ── MOBILE MENU CLOSE (global, used inline too) ──
function closeMobileMenu() {
  document.getElementById('mobile-menu').classList.remove('open');
}
