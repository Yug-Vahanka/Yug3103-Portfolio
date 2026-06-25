// ── PORTFOLIO.JSON DATA LOADER ────────────────────────────────
// Dynamically renders skills, projects, experience & certs
// from data/portfolio.json so you only update one file.

(async function () {
  let data;
  try {
    const res = await fetch('data/portfolio.json');
    data = await res.json();
  } catch (e) {
    console.warn('portfolio.json not loaded — static HTML used.', e);
    return;
  }

  // ── SKILLS ──
  const skillsGrid = document.querySelector('.skills-grid');
  if (skillsGrid && data.skills) {
    skillsGrid.innerHTML = data.skills.map(s => `
      <div class="skill-card">
        <span class="skill-icon">${s.icon}</span>
        <div class="skill-category">${s.category}</div>
        <div class="skill-title">${s.title}</div>
        <div class="skill-tags">
          ${s.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
      </div>
    `).join('');
  }

  // ── PROJECTS ──
  const projectsGrid = document.querySelector('.projects-grid');
  if (projectsGrid && data.projects) {
    projectsGrid.innerHTML = data.projects.map(p => `
      <div class="project-card" onmousemove="tiltCard(event,this)">
        <div class="project-accent" style="background:${p.accent};"></div>
        <div class="project-emoji">${p.emoji}</div>
        <div class="project-badge">${p.badge}</div>
        <div class="project-title">${p.title}</div>
        <p class="project-desc">${p.description}</p>
        <div class="project-tech">
          ${p.tech.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        <a href="${p.link}" target="_blank" class="project-link">View on GitHub →</a>
      </div>
    `).join('');

    // Re-attach tilt reset listeners after dynamic render
    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('mouseleave', () => {
        card.style.setProperty('--mx', '50%');
        card.style.setProperty('--my', '50%');
      });
    });
  }

  // ── EXPERIENCE ──
  const timeline = document.querySelector('.timeline');
  if (timeline && data.experience) {
    timeline.innerHTML = data.experience.map(e => {
      const accentColor = e.color === 'cyan' ? 'var(--accent-cyan)' : 'var(--accent-violet)';
      const glowColor   = e.color === 'cyan' ? 'rgba(0,212,255,0.7)' : 'rgba(123,47,255,0.7)';
      const durationStyle = e.color === 'violet'
        ? 'border-color:rgba(123,47,255,0.25);color:#a78bfa;background:rgba(123,47,255,0.08);'
        : '';
      const linkHtml = e.link
        ? `<a href="${e.link.url}" target="_blank" class="timeline-link">${e.link.label}</a>`
        : '';
      return `
        <div class="timeline-item">
          <div class="timeline-dot" style="background:${accentColor};box-shadow:0 0 18px ${glowColor};"></div>
          <div class="timeline-card">
            <div class="timeline-meta">
              <span style="color:${accentColor};">${e.period}</span>
              <span class="timeline-duration" style="${durationStyle}">${e.duration}</span>
            </div>
            <div class="timeline-role">${e.role}</div>
            <div class="timeline-company">
              ${e.company}
              <span class="company-badge">${e.location}</span>
            </div>
            <ul class="timeline-bullets">
              ${e.bullets.map(b => `<li>${b}</li>`).join('')}
            </ul>
            ${linkHtml}
          </div>
        </div>
      `;
    }).join('');
  }

  // ── CERTIFICATIONS ──
  const certsGrid = document.querySelector('.certs-grid');
  if (certsGrid && data.certifications) {
    certsGrid.innerHTML = data.certifications.map(c => `
      <div class="cert-card">
        <div class="cert-icon">${c.icon}</div>
        <div class="cert-info">
          <div class="cert-title">${c.title}</div>
          <div class="cert-org">${c.org}</div>
          <div class="cert-date">${c.date}</div>
        </div>
        ${c.link ? `<a href="${c.link}" target="_blank" class="cert-verify">↗</a>` : `<div class="cert-checkmark">✔</div>`}
      </div>
    `).join('');
  }

  // ── STATS ──
  if (data.stats) {
    const statNums = document.querySelectorAll('.stat-num');
    data.stats.forEach((s, i) => {
      if (statNums[i]) {
        statNums[i].dataset.target = s.value;
        statNums[i].dataset.suffix = s.suffix;
      }
    });
  }

  // Re-run scroll-reveal on newly injected elements
  const newItems = document.querySelectorAll(
    '.skill-card, .project-card, .timeline-item, .cert-card'
  );
  newItems.forEach((el, i) => {
    if (el.style.opacity === '') {
      el.style.opacity   = '0';
      el.style.transform = 'translateY(36px) scale(0.98)';
      el.dataset.delay   = (i % 4) * 0.1;
    }
  });

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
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

  newItems.forEach(el => obs.observe(el));

  console.log('✅ portfolio.json loaded & rendered');
})();
