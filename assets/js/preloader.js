// ── PRELOADER ──────────────────────────────────────────────────
(function () {
  const pbar = document.getElementById('pbar');
  const ptext = document.getElementById('ptext');
  const messages = [
    'Initializing...',
    'Loading AI Modules...',
    'Compiling Neurons...',
    'Ready.'
  ];

  let pct = 0;

  const interval = setInterval(() => {
    pct += Math.random() * 18 + 5;
    if (pct >= 100) { pct = 100; clearInterval(interval); }

    pbar.style.width = pct + '%';
    const mi = Math.floor((pct / 100) * (messages.length - 1));
    ptext.textContent = messages[mi];

    if (pct === 100) {
      setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
      }, 400);
    }
  }, 120);
})();
