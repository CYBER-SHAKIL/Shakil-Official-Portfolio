import { getPublicProjects } from '../server/services/project-service.js';
import { onlyMethod, sendJson } from '../server/utils/validation.js';

// The public project cards use the curated catalogue so stale Firebase entries,
// empty links and duplicate destinations cannot reappear on the portfolio.
export default async function handler(req, res) {
  if (!onlyMethod(req, res, 'GET')) return;
  return sendJson(res, 200, { projects: getPublicProjects() });
}
