<div class="cover">
  <p class="doc-label">Professional Project Documentation</p>
  <h1>CodeCraft CKE Converter</h1>
  <p class="subtitle">A premium Code to CKEditor-compatible HTML converter built with React, Vite, Tailwind CSS, Framer Motion, Prism.js, DOMPurify, js-beautify, and Lucide React.</p>
  <div class="cover-grid">
    <span>Version: 1.0.0</span>
    <span>Project Type: Frontend SaaS Tool</span>
    <span>Documentation Date: May 7, 2026</span>
  </div>
</div>

# Project Introduction

CodeCraft CKE Converter is a professional web application that lets users paste code, upload code files, automatically detect the programming or markup language, beautify the input, convert it into safe CKEditor-compatible HTML, preview the final result, copy the generated HTML, and download it as a file.

The project is designed to feel like a real SaaS developer tool. It includes a sticky product header, premium glass-style panels, smooth motion, responsive editor panels, syntax-highlighted previews, file drag-and-drop, loading states, empty states, toast notifications, keyboard shortcuts, dark/light mode, and local conversion history.

> This project is intentionally client-side. Code stays inside the user's browser, which is safer for private snippets and makes the tool simple to deploy on Vercel, Netlify, GitHub Pages, or any static hosting platform.

# Feature Summary

| Feature | What It Does | User Benefit |
|---|---|---|
| Paste code | The textarea accepts raw code snippets | Fast manual workflow |
| File upload | Browse and import common code files | Beginner-friendly file workflow |
| Drag and drop | Drop a code file on the upload zone | Modern SaaS interaction |
| Auto detection | Detects file extension and code patterns | Fewer manual choices |
| Beautify | Formats HTML, CSS, JS, JSX, JSON, XML, PHP, and Markdown | Cleaner output before publishing |
| CKE HTML conversion | Produces CKEditor-compatible `<pre><code>` output | Easy paste into editor systems |
| XSS protection | Escapes code and sanitizes generated markup | Safer previews and exports |
| Live preview | Shows highlighted preview instantly | Confidence before copy/download |
| Copy output | Copies final HTML to clipboard | Fast publishing workflow |
| Download output | Saves final HTML as a file | Useful for handoff and storage |
| Dark/light mode | Stores theme preference locally | Comfortable for different users |
| History | Stores recent conversions in localStorage | Easy restore without server storage |
| Toasts | Shows success, warning, info, and error messages | Clear feedback |
| Keyboard shortcuts | Speeds up convert, beautify, copy, and modal access | Professional power-user workflow |

# Required Software

Before running the project, install these applications.

| Software | Recommended Version | Why It Is Needed | Official Download Link |
|---|---:|---|---|
| Visual Studio Code | Latest stable | Code editor for opening, editing, searching, and managing project files | [https://code.visualstudio.com/download](https://code.visualstudio.com/download) |
| Node.js | Current LTS shown on the official website | Runs Vite, React build tools, npm scripts, and package installation | [https://nodejs.org/en/download](https://nodejs.org/en/download) |
| npm | Included with Node.js | Installs libraries and runs project commands | Installed automatically with Node.js |
| Git | Latest stable | Version control, GitHub deployment, and project sharing | [https://git-scm.com/downloads](https://git-scm.com/downloads) |
| Modern browser | Latest Chrome, Edge, Firefox, or Safari | Runs the web application and browser APIs such as clipboard, FileReader, and localStorage | [Chrome](https://www.google.com/chrome/), [Edge](https://www.microsoft.com/edge/download), [Firefox](https://www.mozilla.org/firefox/new/) |

## How to Install VS Code

1. Open [https://code.visualstudio.com/download](https://code.visualstudio.com/download).
2. Download the installer for your operating system.
3. Run the installer.
4. Keep the default options unless your teacher or company gives a different rule.
5. Open VS Code.
6. Choose `File > Open Folder`.
7. Select the `code-to-cke-editor-converter` folder.

## How to Install Node.js and npm

1. Open [https://nodejs.org/en/download](https://nodejs.org/en/download).
2. Download the LTS installer shown on the website.
3. Run the installer.
4. Keep `npm package manager` selected.
5. Finish installation.
6. Open a new terminal.
7. Run:

```bash
node -v
npm -v
```

If both commands print version numbers, Node.js and npm are installed correctly.

## How to Install Git

1. Open [https://git-scm.com/downloads](https://git-scm.com/downloads).
2. Download Git for your operating system.
3. Run the installer.
4. Beginners can keep default settings.
5. Open a new terminal.
6. Run:

```bash
git --version
```

If the command prints a Git version, installation is complete.

# Complete Installation Guide

## Step 1: Open the Project Folder

Open VS Code, click `File > Open Folder`, and select:

```text
code-to-cke-editor-converter
```

This folder contains `package.json`, `src`, `docs`, `public`, and project configuration files.

## Step 2: Open the Terminal

Inside VS Code:

1. Click `Terminal`.
2. Click `New Terminal`.
3. Confirm the terminal path ends with `code-to-cke-editor-converter`.

If you are outside the folder, run:

```bash
cd code-to-cke-editor-converter
```

## Step 3: Install Dependencies

Run:

```bash
npm install
```

This reads `package.json`, downloads required libraries, and creates the `node_modules` folder.

## Step 4: Start the Development Server

Run:

```bash
npm run dev
```

Vite will print a local URL, usually:

```text
http://localhost:5173
```

Open that URL in your browser.

## Step 5: Build for Production

Run:

```bash
npm run build
```

This creates a `dist` folder containing optimized production files.

## Step 6: Preview Production Build

Run:

```bash
npm run preview
```

This serves the `dist` folder locally so you can test the production version before deployment.

# Complete Dependency Guide

The project uses a modern React frontend stack. Every dependency has a clear purpose.

| Library | Type | Purpose |
|---|---|---|
| React | Runtime dependency | Builds the component-based user interface |
| React DOM | Runtime dependency | Mounts React into the browser DOM |
| Vite | Development dependency | Fast dev server and production build tool |
| @vitejs/plugin-react | Development dependency | Adds React support to Vite |
| Tailwind CSS | Development dependency | Utility-first styling system |
| PostCSS | Development dependency | CSS transformation pipeline used by Tailwind |
| Autoprefixer | Development dependency | Adds browser prefixes for CSS compatibility |
| Framer Motion | Runtime dependency | Smooth animations, transitions, and modal/toast motion |
| Prism.js | Runtime dependency | Syntax highlighting for code preview |
| DOMPurify | Runtime dependency | Sanitizes generated HTML to reduce XSS risk |
| js-beautify | Runtime dependency | Beautifies HTML, CSS, JavaScript, JSX, JSON, XML, and snippets |
| Lucide React | Runtime dependency | Clean professional SVG icons |
| ESLint | Development dependency | Finds code quality problems |

## React

React is used because the app has multiple interactive states: source code, selected language, detected language, generated output, preview tab, theme mode, toast notifications, history, modal visibility, and file import state. React makes these states predictable.

Install command:

```bash
npm install react react-dom
```

Example usage:

```jsx
function Button({ children, onClick }) {
  return <button onClick={onClick}>{children}</button>;
}
```

## Vite

Vite provides a fast local development server and optimized production builds. It is simpler and faster than older bundlers for a modern React application.

Install command:

```bash
npm install -D vite @vitejs/plugin-react
```

Example command:

```bash
npm run dev
```

## Tailwind CSS

Tailwind CSS is used for layout, spacing, typography, responsive behavior, dark mode utilities, and rapid professional UI development. Custom CSS variables are also used for the premium theme tokens.

Install command:

```bash
npm install -D tailwindcss postcss autoprefixer
```

Example usage:

```jsx
<section className="grid gap-5 lg:grid-cols-2">
  <Editor />
  <Preview />
</section>
```

## Framer Motion

Framer Motion powers smooth entrance animations, modal transitions, feature-card reveal effects, and toast animations.

Install command:

```bash
npm install framer-motion
```

Example usage:

```jsx
<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
  Premium animation
</motion.div>
```

## Prism.js

Prism.js provides syntax highlighting for the live preview. The app imports only the needed language components: markup, CSS, JavaScript, JSX, JSON, Markdown, and PHP.

Install command:

```bash
npm install prismjs
```

Example usage:

```js
const highlighted = Prism.highlight(code, Prism.languages.javascript, "javascript");
```

## DOMPurify

DOMPurify sanitizes generated HTML before preview and export. This is important because the app handles user-provided code, and unsafe strings must never be rendered directly.

Install command:

```bash
npm install dompurify
```

Example usage:

```js
const cleanHtml = DOMPurify.sanitize(generatedHtml);
```

## js-beautify

js-beautify formats code so output is clean and readable. It handles HTML, CSS, JavaScript, JSX-style JavaScript, JSON through parser formatting, and XML-like markup.

Install command:

```bash
npm install js-beautify
```

Example usage:

```js
import { html } from "js-beautify";
const clean = html(rawHtml, { indent_size: 2 });
```

## Lucide React

Lucide React provides consistent, modern SVG icons for buttons, cards, tabs, alerts, and navigation. It keeps the UI looking clean and professional.

Install command:

```bash
npm install lucide-react
```

Example usage:

```jsx
import { Copy } from "lucide-react";
<button><Copy size={18} /> Copy</button>
```

## React Icons

React Icons is not installed in this project because Lucide React already provides a consistent icon family. Using one icon family keeps stroke width, spacing, and visual style more professional.

# Complete Folder Structure

```text
code-to-cke-editor-converter/
  docs/
    PROJECT_DOCUMENTATION.md
    documentation.html
    CodeCraft-CKE-Converter-Documentation.pdf
    screenshots/
      desktop-preview.png
      mobile-preview.png
  public/
    docs/
      documentation.html
      CodeCraft-CKE-Converter-Documentation.pdf
  scripts/
    generate-docs-pdf.cjs
  src/
    assets/
    components/
      CodeInputPanel.jsx
      EmptyState.jsx
      FeatureGrid.jsx
      Footer.jsx
      Header.jsx
      HeroPanel.jsx
      HistoryPanel.jsx
      OutputPanel.jsx
      ShortcutModal.jsx
      SkeletonLoader.jsx
      ToastStack.jsx
      Tooltip.jsx
    data/
      features.js
    styles/
      index.css
    utils/
      converter.js
      history.js
      languageDetection.js
    App.jsx
    main.jsx
  .gitignore
  eslint.config.js
  index.html
  package.json
  postcss.config.js
  README.md
  tailwind.config.js
  vite.config.js
```

# File Purpose Explanation

| File | Purpose |
|---|---|
| `package.json` | Stores project metadata, npm scripts, dependencies, and dev dependencies |
| `index.html` | Main HTML entry used by Vite |
| `vite.config.js` | Vite configuration for React and dev server behavior |
| `tailwind.config.js` | Tailwind dark mode, content paths, fonts, shadows, and animation tokens |
| `postcss.config.js` | Connects Tailwind and Autoprefixer to the CSS build pipeline |
| `eslint.config.js` | Defines code quality rules |
| `src/main.jsx` | Mounts React into the page |
| `src/App.jsx` | Main application composition and state management |
| `src/components/Header.jsx` | Sticky navbar, brand, docs link, theme toggle, shortcut button |
| `src/components/HeroPanel.jsx` | Premium first viewport and product preview |
| `src/components/CodeInputPanel.jsx` | Textarea, language selector, file browse, drag-and-drop upload |
| `src/components/OutputPanel.jsx` | HTML output, preview tab, security tab, copy/download actions |
| `src/components/HistoryPanel.jsx` | Recent conversions saved in localStorage |
| `src/components/FeatureGrid.jsx` | Professional feature cards |
| `src/components/ShortcutModal.jsx` | Keyboard shortcuts popup |
| `src/components/ToastStack.jsx` | Animated toast notification system |
| `src/components/SkeletonLoader.jsx` | Loading shimmer UI |
| `src/components/EmptyState.jsx` | Empty output placeholder |
| `src/components/Tooltip.jsx` | Hover labels for compact icon buttons |
| `src/components/Footer.jsx` | Security and deployment-ready footer |
| `src/data/features.js` | Feature-card content and icon mapping |
| `src/utils/converter.js` | Escaping, sanitization, beautification, Prism preview, CKE HTML generation |
| `src/utils/languageDetection.js` | File-extension and content-based language detection |
| `src/utils/history.js` | Local history load/save helpers |
| `src/styles/index.css` | Tailwind imports, design tokens, custom components, responsive styling, animations |
| `scripts/generate-docs-pdf.cjs` | Builds the professional HTML and PDF documentation |

# Frontend Explanation

The frontend is a React single-page application. The main state lives in `App.jsx`.

Important state values:

| State | Purpose |
|---|---|
| `code` | Stores the user's pasted or uploaded source code |
| `selectedLanguage` | Stores manual language selection or `auto` |
| `detectedLanguage` | Computed from source code patterns |
| `language` | Final language used for conversion |
| `conversion` | Generated CKEditor-compatible HTML and security notes |
| `previewHtml` | Syntax-highlighted safe preview |
| `theme` | Dark/light mode preference |
| `history` | Recent conversions stored locally |
| `toasts` | Notification messages |
| `isConverting` | Controls loading animation |
| `isShortcutOpen` | Controls keyboard shortcut modal |

The UI is split into reusable components so the code is maintainable. The editor input, output preview, history, modal, toast system, header, footer, and features are separate files.

# Backend Explanation

This project does not require a traditional backend server. All conversion work happens in the browser.

Why no backend is used:

| Reason | Explanation |
|---|---|
| Privacy | User code does not need to leave the browser |
| Speed | Conversion happens instantly without API latency |
| Deployment simplicity | Static hosting is enough |
| Lower cost | No server, database, or API billing required |
| Security | Fewer network surfaces reduce risk |

The Vite development server is only used during development. It is not an application backend. In production, the app builds into static files inside `dist`.

Future backend possibilities:

- User accounts
- Cloud history sync
- Team workspaces
- API-based conversion endpoint
- Admin dashboard
- Analytics
- Saved presets

# Conversion Logic Explanation

The conversion pipeline is:

1. Receive code from paste, textarea input, file upload, or drag-and-drop.
2. Detect language using file extension and code patterns.
3. Beautify code when the user clicks `Beautify`.
4. Normalize line endings.
5. Escape HTML-sensitive characters such as `<`, `>`, `&`, `"`, and `'`.
6. Wrap escaped code inside CKEditor-friendly `<figure>`, `<figcaption>`, `<pre>`, and `<code>` tags.
7. Add `data-cke-preserve-whitespace="true"` to help preserve code formatting.
8. Sanitize the generated HTML with DOMPurify.
9. Show the generated HTML and safe highlighted preview.
10. Allow copy or download.

Example final output:

```html
<figure class="code-block cke-code-card" data-language="JavaScript">
  <figcaption class="code-block__caption">JavaScript code</figcaption>
  <pre data-cke-preserve-whitespace="true"><code class="language-javascript">const value = 10;</code></pre>
</figure>
```

# Language Support

| Language | Detection Method |
|---|---|
| HTML | `.html`, `.htm`, HTML tags |
| CSS | `.css`, selector and declaration patterns |
| JavaScript | `.js`, `.mjs`, `.cjs`, JS keywords |
| Bootstrap | HTML with Bootstrap classes such as `container`, `row`, `btn`, `navbar` |
| Tailwind | HTML with Tailwind utilities such as `flex`, `grid`, `px-6`, `text-*`, `sm:*` |
| React JSX | `.jsx`, `.tsx`, React imports, JSX component tags |
| Markdown | `.md`, headings, links, fenced code blocks |
| JSON | `.json`, valid JSON parsing |
| XML | `.xml`, XML declaration, XML-like markup |
| PHP | `.php`, `<?php`, PHP variables |
| Generic code block | Fallback for unknown snippets |

# UI/UX Explanation

The interface is built like a premium SaaS tool:

- Sticky translucent header for persistent navigation.
- Strong brand mark and compact product identity.
- Hero section with a direct product promise and live product-style preview.
- Editor workspace visible immediately after the hero.
- Two-panel editor for source and output.
- Right-side control panel for conversion actions and history.
- Glass-style cards with restrained shadows.
- Clear language chips and sanitized status labels.
- Segmented output tabs for HTML, preview, and security.
- Toast notifications for user feedback.
- Modal for keyboard shortcuts.
- Responsive layout that changes from multi-column desktop to stacked mobile panels.

The interface avoids oversized marketing-only content. The main product experience is available immediately.

# Styling Explanation

Styling is handled by Tailwind CSS plus a custom `src/styles/index.css` design system.

Important styling choices:

| Styling Area | Implementation |
|---|---|
| Theme tokens | CSS variables define background, surface, border, text, muted text, teal, coral, amber, indigo, and shadow colors |
| Dark mode | `.dark` class changes CSS variables and works with Tailwind dark mode |
| Cards | Premium glass panels with 8px radius, subtle borders, and soft shadows |
| Buttons | Primary gradient, secondary soft-accent, ghost utility, and icon buttons |
| Inputs | Stable textarea and select dimensions with clear focus rings |
| Code preview | Dark syntax panel with Prism token colors |
| Animations | Framer Motion for page, card, modal, and toast transitions; CSS shimmer for skeleton loaders |
| Responsiveness | CSS media queries and Tailwind grid classes |

# Responsive Explanation

The app supports desktop, laptop, tablet, and mobile.

| Screen Type | Layout Behavior |
|---|---|
| Desktop | Hero uses two columns; workspace uses editor/output plus control sidebar |
| Laptop | Panels remain spacious but grid adapts to available width |
| Tablet | Editor and output stack into readable columns or rows depending width |
| Mobile | Panels stack vertically, buttons stretch full width, segmented tabs stack, textarea height reduces |

Responsive techniques used:

- Mobile-first CSS.
- Tailwind breakpoint classes such as `sm`, `md`, `lg`, and `xl`.
- CSS grid with `minmax(0, 1fr)` to avoid overflow.
- Stable minimum panel heights.
- Buttons and upload areas become stacked on small screens.
- Text uses fixed responsive sizes through breakpoints rather than viewport-width scaling.

# Animation Explanation

Animations are intentionally smooth and useful:

| Animation | Purpose |
|---|---|
| Hero fade-up | Gives the first viewport a polished entrance |
| Workspace fade-up | Helps the app feel responsive after load |
| Feature reveal | Adds polish when scrolling |
| Button hover lift | Shows interactivity |
| Toast entrance/exit | Makes feedback visible without being harsh |
| Modal fade/scale | Makes the shortcut popup feel natural |
| Skeleton shimmer | Shows loading state during conversion |

Accessibility is respected with `prefers-reduced-motion`, which reduces motion for users who request less animation.

# Security Explanation

Security is central because the application handles user-provided code.

## XSS Protection

XSS means cross-site scripting. It happens when unsafe user input is rendered as executable HTML or JavaScript. This project reduces XSS risk with two layers.

Layer 1: Escape user code.

Characters such as `<`, `>`, `&`, `"`, and `'` are converted into HTML entities. This means pasted code is displayed as text, not executed as HTML.

Layer 2: Sanitize generated HTML.

DOMPurify removes unsafe markup and attributes from the generated output. The converter allows only safe code-display tags and attributes.

Allowed tags:

```text
figure, figcaption, pre, code, span, div, br
```

Allowed attributes:

```text
class, data-language, data-cke-preserve-whitespace
```

## Safe Preview

The preview uses sanitized HTML. Raw source code is never directly inserted into `dangerouslySetInnerHTML`.

## Local-Only Data

The app does not send source code to a backend. History is stored in `localStorage` on the user's own browser.

## File Upload Safety

Files are read as text with the browser FileReader API. The app also blocks files larger than 1 MB to reduce memory and performance problems.

# Optimization Explanation

Optimization choices:

- Vite provides fast development and optimized builds.
- Components are split by responsibility to keep React rendering predictable.
- `useMemo` prevents unnecessary conversion and preview work.
- Local history is limited to 8 items.
- File size is limited to 1 MB.
- Prism language imports are limited to the languages this app supports.
- The app uses static deployment, so production hosting can be cached by CDN.
- CSS variables avoid repeating color values across the stylesheet.

# Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl / Cmd + Enter` | Convert current code |
| `Ctrl / Cmd + B` | Beautify source code |
| `Ctrl / Cmd + Shift + C` | Copy output |
| `?` | Open keyboard shortcut modal |

# Screenshots Section

The documentation package includes a screenshots folder. After verification, generated screenshots are stored here:

![Desktop application screenshot](screenshots/desktop-preview.png)

![Mobile application screenshot](screenshots/mobile-preview.png)

# How to Use the Application

## Paste Code

1. Open the app in your browser.
2. Find the `Paste or upload code` panel.
3. Click inside the code textarea.
4. Paste your code.
5. Keep language mode as `Auto detect` or choose a language manually.
6. Click `Convert to CKE HTML`.

## Upload a File

1. Click `Browse`.
2. Choose a supported code file.
3. The app reads the file as text.
4. The app detects the language using filename and content.
5. Click `Convert to CKE HTML`.

## Drag and Drop a File

1. Open the folder containing your code file.
2. Drag the file onto the drop zone.
3. Release the mouse.
4. The code appears in the editor.

## Beautify Code

1. Paste or upload code.
2. Click `Beautify`.
3. The app formats the code with clean indentation.
4. Review the result.
5. Convert again if needed.

## Copy Output

1. Generate output.
2. Click `Copy output` or `Copy`.
3. Paste it into CKEditor source mode or wherever your workflow needs HTML.

## Download Output

1. Generate output.
2. Click `Download`.
3. A `.html` file downloads to your computer.

# Deployment Guide: Vercel

## Option 1: Deploy Using Vercel Website

1. Push your project to GitHub.
2. Open [https://vercel.com](https://vercel.com).
3. Sign in.
4. Click `Add New`.
5. Click `Project`.
6. Import your GitHub repository.
7. Vercel usually detects Vite automatically.
8. Confirm these settings:

```text
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

9. Click `Deploy`.

## Option 2: Deploy Using Vercel CLI

Install the CLI:

```bash
npm install -g vercel
```

Deploy:

```bash
vercel
```

Production deploy:

```bash
vercel --prod
```

# Deployment Guide: Netlify

## Option 1: Deploy Using Netlify Website

1. Push the project to GitHub.
2. Open [https://www.netlify.com](https://www.netlify.com).
3. Sign in.
4. Click `Add new site`.
5. Choose `Import an existing project`.
6. Connect GitHub.
7. Select the repository.
8. Use:

```text
Build command: npm run build
Publish directory: dist
```

9. Click `Deploy`.

## Option 2: Deploy Using Netlify CLI

Install CLI:

```bash
npm install -g netlify-cli
```

Build:

```bash
npm run build
```

Deploy preview:

```bash
netlify deploy
```

Deploy production:

```bash
netlify deploy --prod
```

# Deployment Guide: GitHub Pages

GitHub Pages can host the Vite `dist` folder.

## Step 1: Install gh-pages

```bash
npm install -D gh-pages
```

## Step 2: Add Scripts

Add these scripts to `package.json`:

```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

## Step 3: Configure Vite Base

If your repository is named `code-to-cke-editor-converter`, update `vite.config.js`:

```js
export default defineConfig({
  base: "/code-to-cke-editor-converter/",
  plugins: [react()]
});
```

## Step 4: Deploy

```bash
npm run deploy
```

Then open your repository settings, go to `Pages`, and confirm the deployed branch.

# Troubleshooting Guide

| Problem | Cause | Fix |
|---|---|---|
| `npm` is not recognized | Node.js is not installed or terminal was not restarted | Install Node.js, close terminal, open a new terminal |
| `npm install` fails | Internet issue, proxy issue, or package registry problem | Check internet, try again, or set npm proxy if required |
| Port 5173 is busy | Another dev server is using the port | Vite will suggest another port, or stop the old server |
| Blank page | Install failed, build error, or browser console error | Run `npm install`, then `npm run dev`, then check terminal |
| Icons missing | `lucide-react` not installed | Run `npm install` |
| Tailwind styles missing | Tailwind or PostCSS config issue | Confirm `tailwind.config.js`, `postcss.config.js`, and `src/styles/index.css` exist |
| Clipboard copy fails | Browser permission or insecure context | Use localhost or HTTPS, then try again |
| File upload does not work | Unsupported file or too large | Use supported text files under 1 MB |
| PDF generation fails | No browser engine available | Install Chrome or Edge, then run `npm run docs:pdf` again |
| Deployment shows 404 on GitHub Pages | Wrong Vite base path | Set `base` in `vite.config.js` to your repository name |

# FAQs

## Is this a CKEditor plugin?

No. It is a standalone converter tool that produces CKEditor-compatible HTML code blocks. You can paste the output into CKEditor workflows that accept HTML.

## Does the app upload my code?

No. The app is client-side. Pasted and uploaded code stays in the browser.

## Can it convert Bootstrap and Tailwind code?

Yes. Bootstrap and Tailwind are detected as HTML frameworks. The converter preserves code as safe text inside a code block.

## Does the preview execute JavaScript?

No. Code is escaped and shown as highlighted text. It is not executed.

## Can I add more languages?

Yes. Add a language entry in `src/utils/languageDetection.js`, import the matching Prism language in `src/utils/converter.js`, and update beautification rules if needed.

## Can I connect this to a backend later?

Yes. A backend can be added for accounts, cloud history, team sharing, analytics, presets, or API access.

# Future Upgrade Suggestions

Professional upgrades:

- Add CKEditor plugin packaging.
- Add Monaco Editor for advanced editing.
- Add side-by-side diff before and after beautification.
- Add custom output templates.
- Add team accounts and cloud sync.
- Add project folders and tags.
- Add conversion presets.
- Add batch file conversion.
- Add zipped export.
- Add more languages through Prism components.
- Add import from GitHub Gist.
- Add PWA offline installation.
- Add unit tests with Vitest.
- Add end-to-end tests with Playwright.
- Add analytics for feature usage without collecting code content.

# Final Notes

This project is production-oriented, beginner-friendly, and professional. It demonstrates modern frontend architecture, safe HTML processing, responsive UI design, reusable components, polished animation, clean styling, deployment readiness, and complete documentation.
