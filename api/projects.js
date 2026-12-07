import { getPublicProjects } from '../server/services/project-service.js';
import { getDatabase } from '../server/utils/firebase-admin.js';
import { onlyMethod, sendJson } from '../server/utils/validation.js';

export default async function handler(req, res) {
  if (!onlyMethod(req, res, 'GET')) return;
  try {
    const snapshot = await getDatabase().ref('portfolioContent/projects').once('value');
    const saved = snapshot.val();
    if (saved && typeof saved === 'object') {
      // Preserve admin-created projects, but let the canonical catalogue own
      // metadata (especially verified logo paths) for matching project URLs.
      const normalizeUrl = value => String(value || '').trim().replace(/\/$/, '').toLowerCase();
      const canonicalProjects = getPublicProjects();
      const canonicalByUrl = new Map(canonicalProjects.map(item => [normalizeUrl(item.url), item]));
      const dynamicProjects = Object.entries(saved).map(([id, item]) => ({
        id, name: item.title || 'Project', description: item.description || '',
        url: item.url || '', badge: item.badge || 'NEW', icon: item.icon || 'WEB',
        ...(item.image ? { image: item.image } : {}),
        color1: item.color1 || '#4D6BFE', color2: item.color2 || '#1E3A8A'
      })).filter(item => /^https?:\/\//i.test(item.url));

      const mergedByUrl = new Map();
      for (const item of dynamicProjects) {
        const key = normalizeUrl(item.url);
        const canonical = canonicalByUrl.get(key);
        mergedByUrl.set(key, canonical ? { ...item, ...canonical, id: item.id } : item);
      }
      for (const item of canonicalProjects) {
        const key = normalizeUrl(item.url);
        if (!mergedByUrl.has(key)) mergedByUrl.set(key, item);
      }
      return sendJson(res, 200, { projects: [...mergedByUrl.values()] });
    }
  } catch (error) {
    // If Firebase is not configured yet, keep the original portfolio catalogue available.
    console.error('Dynamic projects unavailable:', error.message);
  }
  return sendJson(res, 200, { projects: getPublicProjects() });
}
