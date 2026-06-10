# LinkedLens 🔍🚀

An executive-tier, **AI-Powered LinkedIn Profile Scorer & Analyzer** web application that transforms standard professional profiles and CV/PDF exports into structured career engines. LinkedLens evaluates structural density, optimizes metadata, outlines talent gaps, recommends strategic upskilling roadmaps, and provides automated, high-fidelity rewrites.

---

## 🎨 Visual Identity & Core Mood

Structured with clean typography (**Inter** & **JetBrains Mono**), a slate-based high-contrast light layout, and fluid, responsive entry transitions driven by `motion/react`, LinkedLens is designed to present complex resume telemetry simply and elegantly.

---

## ⚡ Core Capabilities

- **AI-Driven Profile Scoring**: Seamless multi-metric scoring broken down across 8 compliance pillars including headline alignment, experience depth, skill diversity, and overall completeness.
- **LinkedIn PDF Extractor**: Direct file parser powered by a specialized server-side execution pipeline (`pdf-parse`) that strips data from uploaded LinkedIn PDF exports.
- **Keyword SEO Optimization**: Evaluates industry density to surface critical missing keywords, identify stale overused buzzwords, and compute ATS (Applicant Tracking System) indexing scores with actionable tips.
- **Interactive Strategic Upskilling Path**: Dynamic, match-percentage roadmap matching your profile against modern career opportunities with estimated average salary data, actions steps, and sample hiring entities.
- **Dual-Model Resilient AI Engine**: Configured with a fallback pipeline that defaults to high-speed native **Gemini 3.5 Flash** models with automatic retries and exponential backoff, and transparently attempts **OpenRouter (Mistral/Mixtral)** when specified. Includes a complete, high-continuity algorithmic heuristic generator if all API services are disconnected.
- **Secure Persistence & History Tracker**: Built with secure JSON Web Token (JWT) account controls and password reset email automation (`nodemailer`), allowing you to save previous profile analysis files, trace improvements over time, and recall past reports.

---

## 📁 Project Architecture

The workspace follows a clean full-stack convention using a unified Node.js environment:

```text
├── assets/                     # App assets & configurations
├── src/                        # React Frontend App
│   ├── components/             # Reusable UI dashboard, Login, Register, & Analyze views
│   ├── store/                  # Client-side store powered by Zustand state management
│   ├── main.tsx                # Client application entry point
│   ├── index.css               # Global CSS importing layout configurations
│   └── App.tsx                 # Core layout router & animation container
├── .env.example                # Blank environment blueprint documenting secret keys
├── server.ts                   # Full-Stack Express Server & AI Generation Pipeline
├── package.json                # Project dependencies, compile hooks, & entry metadata
├── tsconfig.json               # Type safety compilation configurations
└── vite.config.ts              # Vite asset server and bundler settings
```

---

## 🛠️ Environmental Setup

To boot LinkedLens, duplicate the `.env.example` blueprint and populate keys:

```bash
cp .env.example .env
```

Open `.env` and configure:

```ini
# Core AI Credentials
GEMINI_API_KEY=your_gemini_api_key_here

# OpenRouter (Optional Fallback)
OPENROUTER_API_KEY=your_openrouter_api_key_here
OPENROUTER_BASE_URL=https://openrouter.ai/api/v1
MODEL_NAME=mistralai/mixtral-8x7b-instruct

# JWT Configurations for Local Accounts
JWT_SECRET=use_a_custom_cryptographic_secret
JWT_ALGORITHM=HS256
JWT_EXPIRY_MINUTES=60

# Email configurations for automated password-reset tokens
EMAIL_SERVICE=gmail
EMAIL_USER=your_email_address@gmail.com
EMAIL_PASSWORD=your_app_specific_email_password
EMAIL_FROM=your_email_address@gmail.com
```

---

## 🏃 Run & Build Instructions

Ensure dependencies are installed and select your desired script:

### 1. Developer Mode (Interactive Hot-Reloading)

Launches the multi-threaded Express backend running the Vite middleware:

```bash
npm run dev
```

The application will bind to `0.0.0.0` and serve traffic on **port 3000**:
- Client View: `http://localhost:3000`
- API Backend Root: `http://localhost:3000/api`

### 2. Formulating local static builds

Validates TypeScript structures, builds standard frontend static modules, and compiles the Express server using a optimized bundles:

```bash
npm run build
```

This generates:
- Core static production files inside `/dist`
- A single compiled backend CJS script within `dist/server.cjs` (built using `esbuild`)

### 3. Production Boot

Launches compiled production-grade servers:

```bash
npm run start
```

### 4. Code Formatting & Validation

```bash
# Validates TypeScript types (strict checks)
npm run lint

# Clears compiled build folders
npm run clean
```

---

## 🔒 Security Practices

- **Zero Client-Side Keys**: Secret APIs (such as OpenRouter & Google Gemini API tokens) remain exclusively context-hidden from client networks on the Express backend server layer.
- **Client Sanitization**: All uploaded PDF binary parsing and heuristic logic run inside sandboxed try-catch modules to protect the user environment.
