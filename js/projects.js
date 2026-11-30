// ---------------- LIVE PROJECTS ----------------
// Cards are intentionally limited to unique HTTPS URLs with verified READY Vercel deployments.
let PROJECTS = [
  {
    name: "Shakil APK Store",
    description: "Discover Android APK apps, releases and source-code projects in one place.",
    url: "https://shakil-apk-store.vercel.app/",
    badge: "LIVE",
    icon: "APK",
    image: "https://files.catbox.moe/fm82hc.png",
    color1: "#22C55E",
    color2: "#065F46"
  },
  {
    name: "Shakil AI Assistant Pro",
    description: "বাংলা AI assistant for chat, coding, study help and everyday questions.",
    url: "https://shakil-ai-assistant-pro.vercel.app/",
    badge: "LIVE",
    icon: "AI",
    image: "https://www.google.com/s2/favicons?domain=shakil-ai-assistant-pro.vercel.app&sz=128",
    color1: "#8B5CF6",
    color2: "#3730A3"
  }
];

function renderProjects() {
  const grid = document.getElementById('project-grid');
  if (!grid) return;
  grid.replaceChildren();

  // Reject missing/non-HTTPS URLs and suppress duplicate destinations.
  const seenUrls = new Set();
  const visibleProjects = (Array.isArray(PROJECTS) ? PROJECTS : []).filter(project => {
    if (!project || typeof project.url !== 'string') return false;
    let parsed;
    try { parsed = new URL(project.url.trim()); } catch { return false; }
    if (parsed.protocol !== 'https:' || !parsed.hostname) return false;
    const key = parsed.href.replace(/\\/$/, '').toLowerCase();
    if (seenUrls.has(key)) return false;
    seenUrls.add(key);
    return true;
  });

  if (!visibleProjects.length) {
    const empty = document.createElement('p');
    empty.className = 'project-empty';
    empty.textContent = 'প্রজেক্ট যোগ করলে এখানে দেখা যাবে';
    grid.appendChild(empty);
    return;
  }

  visibleProjects.forEach(project => {
    const card = document.createElement('a');
    card.className = 'project-card';
    card.href = project.url.trim();
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    card.setAttribute('aria-label', `${project.name}: ${project.description}`);

    const badge = document.createElement('span');
    badge.className = 'project-badge';
    badge.textContent = project.badge || 'LIVE';

    const thumb = document.createElement('div');
    thumb.className = 'project-thumb';
    const color1 = project.color1 || '#00eaff';
    const color2 = project.color2 || '#bf00ff';
    thumb.style.setProperty('--thumb-color', color1);
    thumb.style.background = `linear-gradient(155deg, ${color1}, ${color2})`;

    const thumbLabel = document.createElement('span');
    thumbLabel.className = 'project-thumb-label';
    thumbLabel.textContent = project.icon || 'WEB';
    if ((project.icon || '').length > 2) thumbLabel.style.fontSize = '13px';
    thumb.appendChild(thumbLabel);

    // Project logo images are PNGs; keep a text fallback if an image cannot load.
    if (typeof project.image === 'string' && project.image.trim()) {
      const image = document.createElement('img');
      image.className = 'project-thumb-image';
      image.src = project.image.trim();
      image.alt = `${project.name || 'Project'} PNG logo`;
      image.loading = 'lazy';
      image.onerror = () => image.remove();
      thumb.appendChild(image);
    }

    const name = document.createElement('strong');
    name.className = 'project-name';
    name.textContent = project.name || 'Project';

    const description = document.createElement('span');
    description.className = 'project-description';
    description.textContent = project.description || '';

    card.append(badge, thumb, name, description);
    grid.appendChild(card);
  });
}
