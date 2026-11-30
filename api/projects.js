import { getPublicProjects } from '../server/services/project-service.js';
import { getDatabase } from '../server/utils/firebase-admin.js';
import { onlyMethod, sendJson } from '../server/utils/validation.js';

function uniqueHttpsProjects(items) {
  const seen = new Set();
  return items.filter(item => {
    if (!item || typeof item.url !== 'string') return false;
    let parsed;
    try { parsed = new URL(item.url.trim()); } catch { return false; }
    if (parsed.protocol !== 'https:' || !parsed.hostname) return false;
    const key = parsed.href.replace(/\\/$/, '').toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export default async function handler(req, res) {
  if (!onlyMethod(req, res, 'GET')) return;
  try {
    const snapshot = await getDatabase().ref('portfolioContent/projects').once('value');
    const saved = snapshot.val();
    if (saved && typeof saved === 'object') {
      const savedProjects = Object.entries(saved).map(([id, item]) => ({
        id, name: item.title || 'Project', description: item.description || '',
        url: item.url || '', badge: item.badge || 'LIVE', icon: item.icon || 'WEB',
        ...(item.image ? { image: item.image } : {}),
        color1: item.color1 || '#4D6BFE', color2: item.color2 || '#1E3A8A'
      }));
      const projects = uniqueHttpsProjects(savedProjects);
      if (projects.length) return sendJson(res, 200, { projects });
    }
  } catch (error) {
    // Keep the curated catalogue available when Firebase is not configured.
    console.error('Dynamic projects unavailable:', error.message);
  }
  return sendJson(res, 200, { projects: uniqueHttpsProjects(getPublicProjects()) });
}
