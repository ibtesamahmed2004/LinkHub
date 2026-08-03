```markdown
# 🚀 LinkHub — Enterprise AI & Developer Web Directory

A high-performance, privacy-first developer command center built with **React 19**, **TypeScript**, and **Vite**. LinkHub transforms scattered bookmarks into a structured, searchable directory of **524 verified AI, developer, and design tools** with zero-latency discovery and zero external telemetry.

**Live Demo:** [Insert your deployed URL here]

---

## 🔍 The Problem

Modern engineers, designers, and founders rely on dozens of specialized web tools daily—but managing and discovering them remains broken:

- **Browser Bookmark Chaos:** Static, deeply nested, unsearchable by use-case, and riddled with dead links and duplicates.
- **Discovery Friction:** Finding a tool for a specific task (e.g., "AI audio transcription" or "CSS glassmorphism generator") requires sifting through SEO-spam articles or repetitive searches.
- **Lack of Usage Intelligence:** Standard directories treat all links equally, failing to surface the tools you actually use most.

---

## ✅ The Solution

LinkHub is an intelligent, client-side workspace that turns passive bookmarking into a high-speed command center:

- **Curated & Verified:** 524 canonical, duplicate-free tools—individually probed to guarantee zero broken links. [27]
- **Instant ⌘K Discovery:** Multi-field search across titles, categories, use-cases, and tags with zero UI lag.
- **Engagement-Driven Ranking:** Automatically elevates your most-used and highest-utility websites to the top of your dashboard.
- **100% Private:** All data stays in your browser's localStorage—no accounts, no tracking, no cloud sync.

---

## 👤 Who It Is For

- **Full-Stack Engineers:** API docs, cloud IDEs, regex testers, SQL playgrounds, JSON formatters.
- **AI Engineers & LLM Practitioners:** Frontier chat models, AI developer studios, prompt benchmarks, research papers.
- **UI/UX Designers & Front-End Engineers:** CSS generators, icon libraries, SVG pattern makers, typography curators, color contrast checkers.
- **DevOps & Cloud Architects:** DNS checkers, SSL analyzers, CI/CD pipelines, uptime monitors, cloud consoles.
- **Founders & Creators:** Notion boards, analytics portals, scheduling tools, marketing suites.

---

## ⭐ Key Features

### ⌨️ Command Palette & Search
- Global **⌘K / Ctrl+K** command palette for instant access.
- Multi-field fuzzy search across names, descriptions, categories, tags, and use-cases.
- 250ms debounced filtering with memoized rendering for smooth interactions.

### 🧠 Smart Dashboard
- Usage-based ranking powered by engagement scoring (openCount × 15 + popularityScore).
- Multiple sorting modes: Relevance, Popularity, Most Opened, Recently Opened, Alphabetical, Category.
- Personalized greeting (morning/afternoon/evening) and quick statistical metrics.

### 📁 Collections & Workspaces
- Unlimited custom collections with editable names and icons.
- Save a website to multiple collections with one click.
- Dedicated views for Favorites, Recent History, and custom folders.

### 🛡️ Verified & Duplicate-Free Directory
- 524 manually verified websites with no broken or inactive links.
- Automatic URL normalization and deduplication.
- Safe external link validation with built-in XSS protection.

### 🎨 Modern Design System
- Premium dark theme with handcrafted HSL design tokens.
- WCAG 2.2 AA accessibility compliance (ARIA dialogs, focus trapping, keyboard navigation).
- Intelligent favicon fallback system (official CDN → `/favicon.ico` → Google Favicon proxy).
- Fully responsive interface for mobile, tablet, and desktop.

### 🔒 Privacy-First Architecture
- 100% client-side application with localStorage persistence.
- Zero tracking, analytics, or cloud account required.
- Graceful storage recovery to prevent data loss.

---

## 🖼 Screenshots

> Add your screenshots or GIFs here:
> - Dashboard view
> - Explore directory with search
> - Detail drawer
> - Mobile layout
> - Dark/light theme comparison

---

## 🌐 Live Demo

- **Demo:** [Insert your deployed URL here]
- No login required—all data stored locally in your browser.
- Best experienced on modern Chromium-based browsers and Firefox.

---

## 🧩 Tech Stack

| Category | Technology | Purpose |
|----------|------------|---------|
| **Framework** | React 19 | High-performance SPA with reusable components and modern hooks. |
| **Language** | TypeScript 6 | End-to-end type safety across all 30 source files (strict mode). |
| **Build Tool** | Vite 8 | Fast dev server, HMR, and optimized production bundles (~70 kB gzipped). |
| **Styling** | Vanilla CSS | Lightweight design system with custom HSL tokens and glassmorphism. |
| **Icons** | Lucide React | Crisp, scalable SVG iconography. |
| **State** | React Context API | Centralized state for bookmarks, themes, notifications, and preferences. |
| **Storage** | LocalStorage API | Persistent storage for bookmarks, favorites, collections, and settings. |
| **Quality** | Oxlint | Rust-powered linter enforcing 103 strict code-quality rules. |
| **Security** | CSP, JSON-LD, Open Graph | Secure external links, structured data, and SEO metadata. |

---

## 🏗 Architecture Overview

LinkHub follows a modular, component-based architecture that separates state management, search, presentation, and utilities: [27][34]

### 1. State & Data Layer (`src/context/`, `src/types/`)
- Centralized bookmark management via `BookmarkContext`.
- Favorites, recent history, custom collections, themes, and toast notifications.
- LocalStorage synchronization with error handling and recovery.

### 2. Search & Filtering Layer (`src/components/search/`, `src/components/filters/`)
- Global command palette with ⌘K / Ctrl+K.
- Weighted relevance scoring (exact title +100, prefix +50, subcategory +35, category +25, tags/description +15).
- Memoized filtering and debounced input for smooth UX.

### 3. Presentation Layer (`src/components/views/`, `src/components/cards/`)
- Views: Dashboard, Explore, Categories, Favorites, Collections, Recent.
- Reusable website cards with one-click URL copy and detail drawer.
- Accessible, responsive components with semantic HTML.

### 4. Core Utilities (`src/utils/`)
- URL normalization and deduplication.
- External link validation (`isSafeHttpUrl`).
- Intelligent favicon resolution (multi-tier fallback).
- Dynamic SEO metadata and JSON-LD structured data.
- Cross-tab synchronization for preferences.

---

## ⚙️ Quick Start

LinkHub is **zero-config**—no `.env` files, API keys, or external databases required.

### Prerequisites
- Node.js v18.0.0+ (v20+ LTS recommended)
- npm v9+, pnpm, yarn, or bun

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/linkhub.git
cd linkhub

# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev
```

### Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Vite dev server with HMR at http://localhost:5173 |
| `npm run build` | Compiles TypeScript and bundles production assets to `/dist` |
| `npm run lint` | Runs Oxlint across all 103 rules |
| `npm run preview` | Local static server to preview `/dist` production bundle |

---

## 🗂 Project Structure

```
src/
  components/
    bookmarks/
    cards/
    filters/
    modals/
    palette/
    search/
    views/
  context/
    BookmarkContext.tsx
    ThemeContext.tsx
    ToastContext.tsx
  types/
  utils/
    brandLogos.ts
    normalize.ts
    storage.ts
    validation.ts
  index.css
  main.tsx
public/
  robots.txt
  sitemap.xml
  favicon.ico
```

---

## 📌 Usage Guide

1. Open the live demo or run `npm run dev`.
2. Use **⌘K / Ctrl+K** to instantly search tools by name, category, tag, or use-case.
3. Explore via **Dashboard**, **Explore**, **Categories**, **Favorites**, **Collections**, or **Recent** views.
4. Star tools to add them to **Favorites**.
5. Create custom folders in **Collections** for specific workflows or projects.
6. Add your own links via the **Add Custom Link** modal (URL validation, category selection, favicon resolution).
7. Switch between **dark and light themes** (persisted automatically).

---

## 🎯 Real-World Use Cases

### 1. AI Researcher & Prompt Engineer
Compare LLM outputs across Claude, ChatGPT, and Gemini while testing prompts on LM Arena. Use **⌘K** to jump to canonical AI endpoints in <100ms and create a custom "LLM Evaluation Stack" collection.

### 2. Full-Stack Web Architect
Spin up a Next.js front-end on Vercel, connect Supabase Postgres, integrate Stripe webhooks, and test regex patterns. Access 100% probed canonical links without navigating cluttered search engines.

### 3. Design Systems Lead
Design a glassmorphic interface using curated UI/UX tools: SVG icon sets, CSS gradient generators, color contrast tools, and Google Fonts typography pairings. Save top icon repositories to **Favorites** for one-click access.

### 4. DevOps CI/CD Engineer
Diagnose production SSL warnings and DNS propagation issues. Open **Explore** and search "dns" or "ssl" to launch canonical utilities with zero 404/redirect errors. Track visited tools via **Recently Opened** history.

### 5. Personalized Start Page
Set LinkHub as your browser's homepage. Let the **Usage-Driven Dashboard** automatically rank and display your top 12 most-visited tools based on engagement scores.

---

## 🚧 Roadmap

- Optional privacy-preserving cross-device sync (still zero telemetry).
- Collaborative collections (shared folders for teams).
- AI-assisted auto-categorization and tag suggestions for custom links.
- Multi-language support and localization.

---

## 🤝 Contributing

Contributions are welcome! To add a new tool to the directory:

1. Fork the repo and clone locally.
2. Open `src/data/rawBookmarksData.json`.
3. Append your tool following the canonical link standard:
   - Active HTTPS canonical URL (`officialUrl`).
   - No duplicate domain.
   - Clear `shortUseCase` and accurate category/subcategory.
4. Verify changes pass quality gates:
   ```bash
   npm run lint
   npm run build
   ```
5. Submit a PR with a clear description.

**Code Style:**
- Use existing CSS custom properties (no ad-hoc hex colors).
- Support full keyboard navigation for interactive components.
- Never bypass `isSafeHttpUrl()` for external URLs.

---

## 📄 License

This project is open-source under the **MIT License**. [41]

```
MIT License

Copyright (c) 2026 LinkHub

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

**Permissions Summary:**
- ✔ Commercial use
- ✔ Modification and forking
- ✔ Distribution and deployment
- ✔ Private use

---

## 📬 Contact

- **Author:** Mohammad Ibtesam Ahmed
- **GitHub:** [@ibtesamahmed2004](https://github.com/ibtesamahmed2004)
- **LinkedIn:** [Mohammad Ibtesam Ahmed](https://www.linkedin.com/in/mohammad-ibtesam-ahmed-538b37266/)
- **Email:** anonymousbaccha9@gmail.com
- **Issues:** [Open an Issue](https://github.com/ibtesamahmed2004/linkhub/issues)
- **Feature Requests:** [Request a Feature](https://github.com/ibtesamahmed2004/linkhub/issues/new)

---

*Built with industry-leading engineering standards for speed, security, and developer productivity.*
```
