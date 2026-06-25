// ── NEURAL NET MINI CANVAS ────────────────────────────────────
(function () {
  const c = document.getElementById('neural-canvas');
  if (!c) return;
  const ctx = c.getContext('2d');

  function resize() {
    c.width  = c.offsetWidth;
    c.height = c.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const layers = [3, 5, 6, 5, 3];
  const nodes  = [];
  const W = () => c.width;
  const H = () => c.height;

  function buildNodes() {
    nodes.length = 0;
    const lx = W() / (layers.length + 1);
    layers.forEach((n, li) => {
      const ly = H() / (n + 1);
      for (let ni = 0; ni < n; ni++) {
        nodes.push({
          x: lx * (li + 1),
          y: ly * (ni + 1),
          l: li,
          phase: Math.random() * Math.PI * 2
        });
      }
    });
  }
  buildNodes();
  window.addEventListener('resize', buildNodes);

  let t = 0;

  function drawNeural() {
    ctx.clearRect(0, 0, W(), H());
    t += 0.02;

    // Connections
    nodes.forEach(n => {
      nodes.forEach(m => {
        if (m.l === n.l + 1) {
          const alpha = (Math.sin(t * 0.8 + n.phase) + 1) * 0.5 * 0.15 + 0.03;
          const grad = ctx.createLinearGradient(n.x, n.y, m.x, m.y);
          grad.addColorStop(0, `rgba(0,212,255,${alpha})`);
          grad.addColorStop(1, `rgba(123,47,255,${alpha})`);
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.strokeStyle = grad;
          ctx.lineWidth   = 1;
          ctx.stroke();
        }
      });
    });

    // Signal packets
    nodes.forEach(n => {
      if (n.l < layers.length - 1) {
        const targets = nodes.filter(m => m.l === n.l + 1);
        if (targets.length) {
          const target = targets[Math.floor(n.phase * targets.length) % targets.length];
          const prog   = ((t * 0.5 + n.phase) % 1);
          const px = n.x + (target.x - n.x) * prog;
          const py = n.y + (target.y - n.y) * prog;
          const brightness = 1 - Math.abs(prog - 0.5) * 2;

          ctx.beginPath();
          ctx.arc(px, py, 3, 0, Math.PI * 2);
          ctx.fillStyle  = `rgba(0,255,136,${brightness * 0.95})`;
          ctx.shadowColor = '#00ff88';
          ctx.shadowBlur  = 10;
          ctx.fill();
          ctx.shadowBlur  = 0;
        }
      }
    });

    // Nodes
    nodes.forEach(n => {
      const pulse    = (Math.sin(t * 1.4 + n.phase) + 1) * 0.5;
      const r        = 6 + pulse * 3;
      const isHidden = n.l > 0 && n.l < layers.length - 1;
      const col      = isHidden ? '123,47,255' : '0,212,255';

      const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 3.5);
      g.addColorStop(0, `rgba(${col},${0.5 * pulse + 0.15})`);
      g.addColorStop(1, `rgba(${col},0)`);
      ctx.beginPath();
      ctx.arc(n.x, n.y, r * 3.5, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(n.x, n.y, r * 0.65, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${col},${0.8 + 0.2 * pulse})`;
      ctx.fill();
    });

    requestAnimationFrame(drawNeural);
  }
  drawNeural();
})();
