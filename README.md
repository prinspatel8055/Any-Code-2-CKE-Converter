# Any-Code-2-CKE-Converter (CodeCraft)

**CodeCraft CKE Converter** is a modern, client-side React + Vite web application that converts pasted or uploaded source code into clean, sanitized, **CKEditor-compatible HTML code blocks**. Everything runs 100% locally in the browser—no source code is ever sent to a server.

![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)
![DOMPurify](https://img.shields.io/badge/DOMPurify-3.2-green)
![PrismJS](https://img.shields.io/badge/PrismJS-1.29-2D3748)

---

## Preview

| Desktop Workspace | Mobile Responsive |
| :---: | :---: |
| ![Desktop Preview](docs/screenshots/desktop-preview.png) | ![Mobile Preview](docs/screenshots/mobile-preview.png) |

---

## Key Features

- **Auto Language Detection** — Automatically detects language from file extensions or code patterns across **HTML**, **CSS**, **JavaScript**, **React JSX/TSX**, **Bootstrap**, **Tailwind CSS**, **Markdown**, **JSON**, **XML/SVG**, **PHP**, and generic **Code Blocks**.
- **Safe CKEditor HTML Generation** — Escapes raw code, wraps it in semantic `<figure class="code-block cke-code-card">` + `<pre data-cke-preserve-whitespace="true"><code>` markup, and sanitizes the output with **DOMPurify**.
- **Code Beautification** — Formats pasted or uploaded snippets with `js-beautify` (2-space indentation, preserved newlines, 120-char line wrap).
- **Drag & Drop File Upload** — Supports dropping or browsing code files up to **1 MB** (`.html`, `.htm`, `.css`, `.js`, `.mjs`, `.cjs`, `.jsx`, `.tsx`, `.json`, `.xml`, `.php`, `.md`, `.markdown`, `.txt`) with instant language detection.
- **3-Tab Output Panel**:
  - **HTML**: Copy-ready CKEditor-compatible HTML output.
  - **Preview**: Sanitized live HTML rendering (for HTML/Bootstrap/Tailwind/XML) or **PrismJS** syntax-highlighted preview, with a clear notice for React JSX.
  - **Safety**: Built-in security report summarizing escaping and sanitization checks.
- **Local Conversion History** — Automatically saves recent conversions in `localStorage` (`cke-converter-history`) so you can restore previous snippets anytime.
- **Dark & Light Themes** — Smooth theme switching persisted in `localStorage` (`cke-theme`).
- **Keyboard Shortcuts** — Built-in shortcut modal (`?`) for fast power-user workflows.

---

## Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Ctrl / Cmd + Enter` | Convert current code |
| `Ctrl / Cmd + B` | Beautify source code |
| `Ctrl / Cmd + Shift + C` | Copy generated output |
| `?` | Open keyboard shortcuts modal |

---

## Tech Stack

| Category | Technology |
| :--- | :--- |
| **Framework** | React 18 (`react`, `react-dom`) |
| **Build Tool** | Vite 6 (`@vitejs/plugin-react`) |
| **Styling** | Tailwind CSS 3, PostCSS, Autoprefixer |
| **Animations** | Framer Motion |
| **Icons** | Lucide React |
| **Sanitization** | DOMPurify |
| **Syntax Highlighting** | PrismJS |
| **Code Formatting** | `js-beautify` |
| **Linting** | ESLint 9 (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`) |

---

## Getting Started

### Prerequisites

- **Node.js** 18+ and **npm**

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/prinspatel8055/Any-Code-2-CKE-Converter.git

# 2. Navigate to the project directory
cd Any-Code-2-CKE-Converter

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server (`--host 0.0.0.0`) |
| `npm run build` | Build production assets into `dist/` (with source maps) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project (`--max-warnings=0`) |
| `npm run docs:pdf` | Generate `docs/CodeCraft-CKE-Converter-Documentation.pdf` via `scripts/generate-docs-pdf.cjs` |

---

## Project Structure

```text
Any-Code-2-CKE-Converter/
├── docs/
│   ├── screenshots/
│   │   ├── desktop-preview.png
│   │   └── mobile-preview.png
│   ├── CodeCraft-CKE-Converter-Documentation.pdf
│   ├── documentation.html
│   └── PROJECT_DOCUMENTATION.md
├── public/
│   ├── docs/                        # Static docs served at /docs/documentation.html
│   └── favicon.svg
├── scripts/
│   └── generate-docs-pdf.cjs        # PDF documentation generator
├── src/
│   ├── components/
│   │   ├── CodeInputPanel.jsx       # Drag-and-drop upload, language selector, code editor
│   │   ├── EmptyState.jsx           # Empty output placeholder
│   │   ├── FeatureGrid.jsx          # Feature cards section
│   │   ├── Footer.jsx               # Application footer
│   │   ├── Header.jsx               # Sticky navbar with theme, docs, and shortcuts
│   │   ├── HeroPanel.jsx            # Hero banner
│   │   ├── HistoryPanel.jsx         # Local conversion history list
│   │   ├── OutputPanel.jsx          # HTML / Preview / Safety tabs + Copy & Download
│   │   ├── ShortcutModal.jsx        # Keyboard shortcuts dialog
│   │   ├── SkeletonLoader.jsx       # Loading state skeleton
│   │   ├── ToastStack.jsx           # Toast notifications
│   │   └── Tooltip.jsx              # Accessible hover tooltips
│   ├── data/
│   │   └── features.js              # Feature grid metadata
│   ├── styles/
│   │   └── index.css                # Tailwind directives & custom component styles
│   ├── utils/
│   │   ├── converter.js             # CKEditor HTML builder, DOMPurify, js-beautify, PrismJS
│   │   ├── history.js               # localStorage history helpers
│   │   └── languageDetection.js     # Extension & pattern-based language detection
│   ├── App.jsx                      # Main application state & layout
│   └── main.jsx                     # React DOM entry point
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
└── vite.config.js
```

---

## Documentation

Detailed project documentation is included in the repository:

- [`docs/PROJECT_DOCUMENTATION.md`](docs/PROJECT_DOCUMENTATION.md) — Full Markdown documentation
- [`docs/documentation.html`](docs/documentation.html) — Interactive HTML documentation (accessible via the header book icon at `/docs/documentation.html`)
- [`docs/CodeCraft-CKE-Converter-Documentation.pdf`](docs/CodeCraft-CKE-Converter-Documentation.pdf) — Printable PDF documentation
