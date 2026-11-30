# Shakil Official Portfolio

Portfolio frontend with Vercel serverless API routes. The existing HTML layout and styling rules have been moved into external CSS files while retaining their cascade order. Browser behavior is split into focused JavaScript modules.

## Project structure

- `index.html` — portfolio markup and social profile links
- `assets/` — static images, icons and fonts
- `css/main.css` — global/layout styles, with responsive and animation rules kept in their original cascade groups
- `css/components.css` — join/subscribe modal styles
- `css/chatbot.css` — chatbot overrides, loaded last
- `js/animations.js`, `js/theme.js`, `js/navigation.js`, `js/projects.js`, `js/chatbot.js`, `js/api-client.js` — browser-side modules
- `js/main.js` — page initialization and video viewer behavior
- `api/` — Vercel serverless endpoints
- `server/services/` — AI and curated public project data logic
- `server/utils/` — validation and Firebase Admin setup
- `config/firebase-client.js` — public Firebase web configuration only

## Featured live projects

The public project section currently lists only unique HTTPS destinations with a READY production deployment in Vercel. Each card has a PNG logo, title, description and direct website link.

| Project | Website | Description |
| --- | --- | --- |
| Shakil APK Store | https://shakil-apk-store.vercel.app/ | Android APK apps, releases and source-code projects |
| Shakil AI Assistant Pro | https://shakil-ai-assistant-pro.vercel.app/ | Bangla AI assistant for chat, coding, study help and everyday questions |

**Shakil Store** (`https://shakil-store.vercel.app`) is not shown yet: its latest Vercel deployment is in an ERROR state and the requested domain is not listed among the project's current assigned domains. It can be added after a successful production deployment and domain assignment.

The project renderer and public API reject missing/non-HTTPS URLs and prevent duplicate destinations. The public cards use the curated catalogue in `server/services/project-service.js`, so old Firebase entries cannot reintroduce empty or duplicate cards.

## Social links

- Facebook: https://www.facebook.com/profile.php?id=61595978663077
- GitHub: https://github.com/CYBER-SHAKIL
- Messenger group: https://m.me/j/AbYFmx9vbR0K3WXt/?send_source=gc%3Acopy_invite_link_t

The GitHub profile and Messenger group links already matched the requested destinations, so they were retained without adding duplicate buttons.

## Required Vercel environment variables

In Vercel → Project → Settings → Environment Variables, configure these for Production (and Preview if desired):

- `GEMINI_API_KEY`: Gemini API key from Google AI Studio. This remains server-side.
- `FIREBASE_PROJECT_ID`: `shakil-dev-pro`
- `FIREBASE_DATABASE_URL`: `https://shakil-dev-pro-default-rtdb.asia-southeast1.firebasedatabase.app`
- `FIREBASE_SERVICE_ACCOUNT_JSON`: Firebase service-account JSON as a single-line JSON value, with the necessary Realtime Database access.

`.env.example` documents variable names only. Do not commit real keys, private keys or `.env` files. The Firebase web API key in `config/firebase-client.js` is public client configuration, not an Admin credential; protect the project with Firebase API restrictions and appropriate database rules.

## Admin panel setup

- Open `/admin.html` after deployment. Sign in with Firebase Authentication (email/password); password reset is available on the login form.
- In Firebase Console → Authentication, enable **Email/Password**, create the administrator account for the approved admin email, and verify that email.
- In Firebase Console → Realtime Database → Rules, publish the rules from `database.rules.json`. They permit public reads of portfolio content but only allow the verified admin email to write. Review the rules before publishing.
- Keep `FIREBASE_PROJECT_ID`, `FIREBASE_DATABASE_URL`, and `FIREBASE_SERVICE_ACCOUNT_JSON` configured in Vercel as described above. Do not put service-account credentials or passwords in source code.
- The panel manages video metadata and HTTPS URLs (including thumbnail URLs); the featured public project cards are curated in `server/services/project-service.js`.
- Project/video media should be hosted on a trusted media host first, then referenced by its HTTPS URL.

## API endpoints

- `POST /api/ai` — server-side Gemini response. Body: `{ "message": "...", "history": [{ "role": "user" | "model", "text": "..." }] }`.
- `GET /api/projects` — returns the curated public project catalogue.
- `POST /api/contact` — validates and stores contact messages at Firebase Realtime Database `contactMessages`.
- `GET /api/visits` — atomically increments and returns `publicStats/totalVisits`.

## Local development

```sh
npm install
npm run check
npx vercel dev
```

The AI endpoint needs `GEMINI_API_KEY`; contact and visit endpoints need Firebase Admin credentials. Until these are configured in the deployment environment, those features return safe errors. Public write endpoints should have rate limiting or bot protection before broad production traffic. Repository changes do not by themselves configure Vercel secrets or prove a live deployment.

---

**Last Updated:** 2026-11-30 11:54 PM (Asia/Dhaka, UTC+06:00)
