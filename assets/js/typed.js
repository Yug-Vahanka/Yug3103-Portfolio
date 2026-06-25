// ── TYPED TEXT EFFECT ─────────────────────────────────────────
(function () {
  const words = [
    'intelligent systems',
    'ML pipelines',
    'AI solutions',
    'data models',
    'neural networks'
  ];

  let wi = 0, ci = 0, deleting = false;
  const el = document.getElementById('typed');
  if (!el) return;

  function type() {
    const word = words[wi];

    if (!deleting) {
      el.textContent = word.substring(0, ci + 1);
      ci++;
      if (ci === word.length) {
        deleting = true;
        setTimeout(type, 2000);
        return;
      }
    } else {
      el.textContent = word.substring(0, ci - 1);
      ci--;
      if (ci === 0) {
        deleting = false;
        wi = (wi + 1) % words.length;
      }
    }

    setTimeout(type, deleting ? 60 : 110);
  }

  setTimeout(type, 1800);
})();
