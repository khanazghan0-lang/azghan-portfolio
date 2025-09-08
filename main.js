
// Theme toggle (simple dark-mode illusion via page background swap)
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('alt-theme');
  });
}

// Modal helpers
function openModal(id){ const m = document.getElementById(id); if(m){ m.classList.add('show'); m.setAttribute('aria-hidden', 'false'); } }
function closeModal(id){ const m = document.getElementById(id); if(m){ m.classList.remove('show'); m.setAttribute('aria-hidden', 'true'); } }

// Close on backdrop or close button
document.querySelectorAll('[data-close-modal]').forEach(el => {
  el.addEventListener('click', () => {
    closeModal('portfolioModal'); closeModal('skillModal');
  });
});

// Open Behance portfolio modal
document.querySelectorAll('[data-open-portfolio]').forEach(btn => {
  btn.addEventListener('click', () => openModal('portfolioModal'));
});

// Skills wheel logic (init only on skills page)
(function initSkillsWheel(){
  const wheel = document.getElementById('skillsWheel');
  if(!wheel) return;

  // Place 10 items evenly around a circle
  const items = Array.from(wheel.querySelectorAll('.wheel-item'));
  const n = items.length;
  const radius = 130; // distance from center
  items.forEach((item, i) => {
    const angle = (i / n) * Math.PI * 2;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    item.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${angle}rad)`;
  });

  // Spin: start fast, slow to stop in ~3s
  let angle = 0;
  let velocity = 12; // radians per second (fast)
  const duration = 3000; // ms
  const start = performance.now();

  function animate(t){
    const elapsed = t - start;
    const k = Math.min(1, elapsed / duration);
    // Ease-out cubic
    const ease = 1 - Math.pow(1 - k, 3);
    const v = velocity * (1 - ease); // velocity decays to ~0
    angle += v * (1/60); // approx per frame increment
    wheel.style.transform = `rotate(${angle}rad)`;
    if (k < 1) requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);

  // Skill detail content
  const details = {
    "Illustrator": "Logos, icons, branding, vector illustrations and print-ready artwork.",
    "Photoshop": "Photo editing, social media graphics, compositing and mockups.",
    "After Effects": "Animated ads, motion graphics, lower thirds, typography animations.",
    "Premiere Pro": "Reels, shorts, promo edits, YouTube-ready cuts and color tweaks.",
    "CapCut": "Fast social edits, transitions, templates and platform-optimized exports.",
    "PicsArt": "Quick mobile edits, background removal, overlays and effects.",
    "Lightroom": "Color grading, presets and batch photo enhancements.",
    "Figma": "UI layouts, components, responsive design and prototypes.",
    "MS Office": "Presentations and documents with clean visual formatting.",
    "Adobe XD": "Wireframes and legacy prototypes (handoff to dev)."
  };

  items.forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.skill;
      document.getElementById('skillTitle').textContent = name;
      document.getElementById('skillDesc').textContent = details[name] || "Details coming soon.";
      openModal('skillModal');
    });
  });
})();
