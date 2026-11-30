// Canonical public catalogue: only unique, verified HTTPS project destinations.
export const projects = [
  {
    name: 'Shakil APK Store',
    description: 'Discover Android APK apps, releases and source-code projects in one place.',
    url: 'https://shakil-apk-store.vercel.app/',
    badge: 'LIVE',
    icon: 'APK',
    image: 'https://files.catbox.moe/fm82hc.png',
    color1: '#22C55E',
    color2: '#065F46'
  },
  {
    name: 'Shakil AI Assistant Pro',
    description: 'বাংলা AI assistant for chat, coding, study help and everyday questions.',
    url: 'https://shakil-ai-assistant-pro.vercel.app/',
    badge: 'LIVE',
    icon: 'AI',
    image: 'https://www.google.com/s2/favicons?domain=shakil-ai-assistant-pro.vercel.app&sz=128',
    color1: '#8B5CF6',
    color2: '#3730A3'
  }
];

export function getPublicProjects() {
  return projects.map(({ name, description, url, badge, icon, image, color1, color2 }) =>
    ({ name, description, url, badge, icon, image, color1, color2 }));
}
