<div align="center">

<img src="assets/shakil-store-logo.png" alt="Shakil Dev portfolio logo" width="150">

# ✨ SHAKIL OFFICIAL PORTFOLIO

### Personal Portfolio · Projects · AI Assistant · Digital Experiences

<img src="https://readme-typing-svg.herokuapp.com?font=Orbitron&size=22&duration=3000&pause=700&color=00D9FF&center=true&vCenter=true&width=700&lines=Welcome+to+Shakil+Dev;Explore+Projects+%26+Creative+Work;Built+with+HTML%2C+CSS+%26+JavaScript" alt="Typing SVG">

<br>

[![Live Website](https://img.shields.io/badge/LIVE_WEBSITE-Visit_Portfolio-00C7E8?style=for-the-badge&logo=vercel&logoColor=white)](https://shakil-dev-pro.vercel.app/)
[![Repository](https://img.shields.io/badge/GITHUB-Source_Code-181717?style=for-the-badge&logo=github)](https://github.com/CYBER-SHAKIL/Shakil-Official-Portfolio)
[![Deploy](https://img.shields.io/badge/DEPLOYED_ON-Vercel-000000?style=for-the-badge&logo=vercel)](https://vercel.com/)

<br>

[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=111)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel)](https://vercel.com/)
[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=111)](https://firebase.google.com/)

<br>

**Designed & maintained by MD SHAKIL HOSSEN · Bangladesh 🇧🇩**

</div>

---

## 📌 About the Project

**Shakil Official Portfolio** is a responsive personal portfolio website that brings together project showcases, social links, video content, an AI-powered chat experience, and a Firebase-backed admin workflow.

The site is built with a lightweight frontend and Vercel serverless API routes. Its interface includes animated visual elements, theme colors, responsive project cards, and dedicated sections for featured work.

## ✨ Highlights

| Feature | Description |
|:--|:--|
| 🧑‍💻 Personal profile | Portfolio introduction, skills and profile details |
| 🚀 Project showcase | Responsive project cards with links, badges and thumbnails |
| 🆕 Featured projects | Highlight new work with a **NEW** label |
| 🤖 AI assistant | Chat interface connected to the server-side AI endpoint |
| 🎬 Video section | Video previews and playback controls |
| 🌐 Social channels | Quick links to creator channels and profiles |
| 🎨 Theme controls | Switch accent colors and visual effects |
| 📊 Visit counter | Public visit statistics through an API endpoint |
| ✉️ Contact form | Validated contact messages stored through Firebase |
| 🛠️ Admin panel | Manage project and video metadata after authentication |
| 📱 Responsive layout | Adapted for mobile, tablet and desktop screens |

## 🧰 Technology Stack

<div align="center">

| Frontend | Backend & Services | Hosting |
|:--:|:--:|:--:|
| HTML5 | Vercel Functions | Vercel |
| CSS3 | Firebase Admin SDK | GitHub |
| JavaScript | Firebase Realtime Database | Google Gemini API |
| Three.js | Firebase Authentication | — |
| GSAP | REST API | — |

</div>

## 🗂️ Repository Structure

```text
Shakil-Official-Portfolio/
├── index.html                 # Main portfolio page
├── admin.html                 # Admin dashboard
├── assets/                    # Images, icons and static assets
│   └── shakil-store-logo.png  # Shakil Store project logo
├── css/
│   ├── main.css               # Main layout, responsive styles and effects
│   ├── components.css         # Reusable interface components
│   └── chatbot.css            # Chatbot styles
├── js/
│   ├── animations.js          # UI animations
│   ├── theme.js               # Theme and accent color controls
│   ├── navigation.js          # Navigation and menu behavior
│   ├── projects.js            # Project catalogue and card rendering
│   ├── chatbot.js              # Chat interface behavior
│   ├── api-client.js           # Frontend API client
│   ├── main.js                 # Page initialization and video viewer
│   └── join-modal.js           # Community invitation modal
├── api/                        # Vercel serverless API routes
├── server/
│   ├── services/               # AI and project data services
│   └── utils/                  # Validation and Firebase helpers
├── config/
│   └── firebase-client.js      # Public Firebase web configuration
├── database.rules.json         # Firebase Realtime Database rules
├── .env.example                # Environment variable names (no secrets)
└── README.md
```

## 🌍 Live Projects

<div align="center">

| Project | Description | Link |
|:--|:--|:--:|
| 🛍️ **Shakil Store** <br> <img src="assets/shakil-store-logo.png" width="72" alt="Shakil Store logo"> | Dedicated online store experience | [Open Store](https://shakil-store.vercel.app/) |
| 💻 **Shakil Dev Portfolio** | Main portfolio and featured work | [Visit Website](https://shakil-dev-pro.vercel.app/) |

</div>

## ⚙️ Getting Started

### Requirements

- Node.js (use the version supported by the project)
- npm
- A Vercel account for local serverless development
- Firebase project credentials for admin, contact and visit features
- Gemini API key for the AI endpoint

### Run locally

```bash
# Clone the repository
git clone https://github.com/CYBER-SHAKIL/Shakil-Official-Portfolio.git

# Enter the project directory
cd Shakil-Official-Portfolio

# Install dependencies
npm install

# Run project checks
npm run check

# Start the local Vercel development server
npx vercel dev
```

Open the local URL printed by the Vercel CLI.

## 🔐 Environment Configuration

Set the following values in **Vercel → Project → Settings → Environment Variables**:

| Variable | Purpose |
|:--|:--|
| `GEMINI_API_KEY` | Server-side Gemini API access |
| `FIREBASE_PROJECT_ID` | Firebase project identifier |
| `FIREBASE_DATABASE_URL` | Firebase Realtime Database URL |
| `FIREBASE_SERVICE_ACCOUNT_JSON` | Firebase Admin service-account JSON |

Use `.env.example` as a reference. Never commit real API keys, service-account JSON, private keys, passwords, cookies, or local `.env` files.

## 🛠️ Admin Panel

1. Deploy the project to Vercel and configure the required environment variables.
2. Enable **Email/Password** sign-in in Firebase Authentication.
3. Create and verify the authorized administrator account in Firebase.
4. Review and publish the rules in `database.rules.json` to Firebase Realtime Database.
5. Open `/admin.html` on the deployed site and sign in.

The admin panel manages project and video metadata. Upload media to a trusted media host and use its HTTPS URL as the thumbnail or media link.

## 🔌 API Routes

| Method | Endpoint | Purpose |
|:--:|:--|:--|
| POST | `/api/ai` | Server-side AI response |
| GET | `/api/projects` | Public project catalogue |
| POST | `/api/contact` | Validate and store contact messages |
| GET | `/api/visits` | Increment and return public visit count |
| GET | `/api/content` | Video/content metadata |

## 🚀 Deployment

This repository is connected to **Vercel**. Push changes to the configured production branch to trigger the deployment workflow.

1. Import the GitHub repository into Vercel.
2. Configure the environment variables listed above.
3. Select the required production branch.
4. Deploy and verify the production URL and serverless functions.

> A successful GitHub commit does not by itself confirm a successful Vercel deployment. Check the Vercel deployment status after each release.

## 🔗 Connect

<div align="center">

[![Facebook](https://img.shields.io/badge/Facebook-Profile-1877F2?style=for-the-badge&logo=facebook&logoColor=white)](https://www.facebook.com/profile.php?id=61595978663077)
[![Messenger](https://img.shields.io/badge/Messenger-Community-0866FF?style=for-the-badge&logo=messenger&logoColor=white)](https://m.me/j/AbYFmx9vbR0K3WXt/?send_source=gc%3Acopy_invite_link_t)
[![GitHub](https://img.shields.io/badge/GitHub-CYBER--SHAKIL-181717?style=for-the-badge&logo=github)](https://github.com/CYBER-SHAKIL)

</div>

---

<div align="center">

### 💙 Thanks for visiting!

*Building, learning and creating — one project at a time.*

![Visitor Badge](https://visitor-badge.laobi.icu/badge?page_id=CYBER-SHAKIL.Shakil-Official-Portfolio&style=for-the-badge)

**© 2026 · SHAKIL OFFICIAL PORTFOLIO**

</div>

---

**Last Updated:** 2026-12-01 01:19:41 (Bangladesh Time, UTC+06:00)
