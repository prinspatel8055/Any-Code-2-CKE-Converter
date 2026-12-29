const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const root = path.resolve(__dirname, "..");
const docsDir = path.join(root, "docs");
const publicDocsDir = path.join(root, "public", "docs");
const sourcePath = path.join(docsDir, "PROJECT_DOCUMENTATION.md");
const htmlPath = path.join(docsDir, "documentation.html");
const pdfPath = path.join(docsDir, "CodeCraft-CKE-Converter-Documentation.pdf");

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inlineMarkdown(value) {
  return escapeHtml(value)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<figure class="doc-image"><img src="$2" alt="$1" /><figcaption>$1</figcaption></figure>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
}

function renderMarkdown(markdown) {
  const lines = markdown.split(/\r?\n/);
  const html = [];
  let inCode = false;
  let codeBuffer = [];
  let inList = false;
  let inOrderedList = false;
  let inTable = false;
  let tableRows = [];

  const closeLists = () => {
    if (inList) {
      html.push("</ul>");
      inList = false;
    }
    if (inOrderedList) {
      html.push("</ol>");
      inOrderedList = false;
    }
  };

  const flushTable = () => {
    if (!inTable) return;
    const [head, , ...body] = tableRows;
    html.push("<table>");
    html.push("<thead><tr>");
    splitTableRow(head).forEach((cell) => html.push(`<th>${inlineMarkdown(cell)}</th>`));
    html.push("</tr></thead>");
    html.push("<tbody>");
    body.forEach((row) => {
      html.push("<tr>");
      splitTableRow(row).forEach((cell) => html.push(`<td>${inlineMarkdown(cell)}</td>`));
      html.push("</tr>");
    });
    html.push("</tbody></table>");
    tableRows = [];
    inTable = false;
  };

  for (const line of lines) {
    if (line.startsWith("```")) {
      flushTable();
      closeLists();
      if (inCode) {
        html.push(`<pre class="doc-code"><code>${escapeHtml(codeBuffer.join("\n"))}</code></pre>`);
        codeBuffer = [];
        inCode = false;
      } else {
        inCode = true;
      }
      continue;
    }

    if (inCode) {
      codeBuffer.push(line);
      continue;
    }

    if (/^\|.+\|$/.test(line.trim())) {
      closeLists();
      inTable = true;
      tableRows.push(line.trim());
      continue;
    }

    flushTable();

    if (!line.trim()) {
      closeLists();
      continue;
    }

    if (line.trim().startsWith("<")) {
      closeLists();
      html.push(line);
      continue;
    }

    if (line.startsWith("# ")) {
      closeLists();
      html.push(`<h1>${inlineMarkdown(line.slice(2))}</h1>`);
      continue;
    }

    if (line.startsWith("## ")) {
      closeLists();
      html.push(`<h2>${inlineMarkdown(line.slice(3))}</h2>`);
      continue;
    }

    if (line.startsWith("### ")) {
      closeLists();
      html.push(`<h3>${inlineMarkdown(line.slice(4))}</h3>`);
      continue;
    }

    if (line.startsWith("> ")) {
      closeLists();
      html.push(`<aside class="callout">${inlineMarkdown(line.slice(2))}</aside>`);
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      if (!inOrderedList) {
        closeLists();
        inOrderedList = true;
        html.push("<ol>");
      }
      html.push(`<li>${inlineMarkdown(line.replace(/^\d+\.\s+/, ""))}</li>`);
      continue;
    }

    if (line.startsWith("- ")) {
      if (!inList) {
        closeLists();
        inList = true;
        html.push("<ul>");
      }
      html.push(`<li>${inlineMarkdown(line.slice(2))}</li>`);
      continue;
    }

    closeLists();
    html.push(`<p>${inlineMarkdown(line)}</p>`);
  }

  flushTable();
  closeLists();

  return html.join("\n");
}

function splitTableRow(row) {
  return row
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim())
    .filter((cell) => !/^:?-{3,}:?$/.test(cell));
}

function buildHtml(content) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>CodeCraft CKE Converter Documentation</title>
  <style>
    @page {
      size: A4;
      margin: 18mm 15mm 18mm 15mm;
      @bottom-center {
        content: "CodeCraft CKE Converter  |  Page " counter(page) " of " counter(pages);
        color: #64748b;
        font-size: 9px;
      }
    }

    * { box-sizing: border-box; }
    body {
      margin: 0;
      color: #102033;
      background: #f5f7fb;
      font-family: Inter, Segoe UI, Arial, sans-serif;
      line-height: 1.62;
    }
    main {
      max-width: 980px;
      margin: 0 auto;
      background: #ffffff;
      padding: 0 42px 48px;
      box-shadow: 0 30px 90px rgba(15, 23, 42, 0.10);
    }
    .cover {
      min-height: 960px;
      margin: 0 -42px 42px;
      padding: 110px 58px 58px;
      color: #ffffff;
      background:
        linear-gradient(135deg, rgba(20, 184, 166, 0.88), rgba(79, 70, 229, 0.90)),
        linear-gradient(45deg, #07111f, #0f172a);
      page-break-after: always;
    }
    .doc-label {
      display: inline-block;
      border: 1px solid rgba(255,255,255,0.34);
      border-radius: 8px;
      padding: 8px 12px;
      font-size: 12px;
      font-weight: 800;
      text-transform: uppercase;
    }
    .cover h1 {
      margin: 34px 0 18px;
      color: #ffffff;
      font-size: 58px;
      line-height: 1.05;
      letter-spacing: 0;
      border: 0;
    }
    .subtitle {
      max-width: 760px;
      color: rgba(255,255,255,0.86);
      font-size: 20px;
      line-height: 1.65;
    }
    .cover-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 14px;
      margin-top: 70px;
    }
    .cover-grid span {
      border: 1px solid rgba(255,255,255,0.26);
      border-radius: 8px;
      padding: 16px;
      background: rgba(255,255,255,0.10);
      font-weight: 750;
    }
    h1 {
      margin: 46px 0 18px;
      padding-bottom: 12px;
      border-bottom: 2px solid #e2e8f0;
      color: #0f172a;
      font-size: 34px;
      line-height: 1.15;
      page-break-after: avoid;
    }
    h2 {
      margin: 34px 0 12px;
      color: #0f766e;
      font-size: 24px;
      line-height: 1.2;
      page-break-after: avoid;
    }
    h3 {
      margin: 24px 0 8px;
      color: #334155;
      font-size: 18px;
      page-break-after: avoid;
    }
    p { margin: 10px 0 14px; color: #334155; }
    a { color: #0f766e; font-weight: 700; text-decoration: none; }
    table {
      width: 100%;
      margin: 16px 0 24px;
      border-collapse: collapse;
      border: 1px solid #dbe5ee;
      border-radius: 8px;
      overflow: hidden;
      page-break-inside: avoid;
    }
    th {
      background: #102033;
      color: #ffffff;
      text-align: left;
      font-size: 12px;
      text-transform: uppercase;
    }
    th, td {
      border: 1px solid #dbe5ee;
      padding: 10px 12px;
      vertical-align: top;
    }
    td { color: #334155; font-size: 13px; }
    ul, ol {
      margin: 10px 0 18px 22px;
      padding: 0;
      color: #334155;
    }
    li { margin: 6px 0; }
    code {
      border: 1px solid #dbe5ee;
      border-radius: 6px;
      padding: 2px 5px;
      background: #f8fafc;
      color: #be123c;
      font-family: Consolas, Menlo, monospace;
      font-size: 0.92em;
    }
    .doc-code {
      margin: 14px 0 22px;
      border-radius: 8px;
      padding: 16px;
      overflow: auto;
      background: #07111f;
      color: #e2e8f0;
      page-break-inside: avoid;
    }
    .doc-code code {
      border: 0;
      padding: 0;
      background: transparent;
      color: inherit;
      font-size: 12px;
      line-height: 1.65;
    }
    .callout {
      margin: 18px 0 22px;
      border-left: 5px solid #0f766e;
      border-radius: 8px;
      padding: 16px 18px;
      background: #ecfdf5;
      color: #134e4a;
      font-weight: 700;
      page-break-inside: avoid;
    }
    .doc-image {
      margin: 18px 0 26px;
      border: 1px solid #dbe5ee;
      border-radius: 8px;
      padding: 10px;
      background: #f8fafc;
      page-break-inside: avoid;
    }
    .doc-image img {
      width: 100%;
      max-height: 560px;
      object-fit: contain;
      border-radius: 6px;
      background: #e2e8f0;
    }
    .doc-image figcaption {
      margin-top: 8px;
      color: #64748b;
      font-size: 12px;
      font-weight: 700;
      text-align: center;
    }
    @media print {
      body { background: #ffffff; }
      main { box-shadow: none; }
      h1, h2, h3, table, .doc-code, .callout, .doc-image { break-inside: avoid; }
    }
  </style>
</head>
<body>
  <main>
    ${content}
  </main>
</body>
</html>`;
}

function requireFromKnownPaths(packageName) {
  const attempts = [
    () => require(packageName),
    () => require(path.join(root, "node_modules", packageName)),
    () => require(path.join(process.env.USERPROFILE || "", ".cache", "codex-runtimes", "codex-primary-runtime", "dependencies", "node", "node_modules", packageName))
  ];

  for (const attempt of attempts) {
    try {
      return attempt();
    } catch {
      continue;
    }
  }

  return null;
}

async function createPdfWithPlaywright() {
  const playwright = requireFromKnownPaths("playwright");
  if (!playwright) return false;

  const browser = await playwright.chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto(`file:///${htmlPath.replace(/\\/g, "/")}`, { waitUntil: "networkidle" });
  await page.pdf({
    path: pdfPath,
    format: "A4",
    printBackground: true,
    margin: { top: "0", right: "0", bottom: "0", left: "0" }
  });
  await browser.close();
  return true;
}

function createPdfWithBrowserCli() {
  const candidates = [
    process.env.CHROME_PATH,
    process.env.EDGE_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "google-chrome",
    "chromium",
    "msedge"
  ].filter(Boolean);

  for (const browserPath of candidates) {
    const result = spawnSync(browserPath, [
      "--headless",
      "--disable-gpu",
      `--print-to-pdf=${pdfPath}`,
      `file:///${htmlPath.replace(/\\/g, "/")}`
    ], { stdio: "ignore" });

    if (result.status === 0 && fs.existsSync(pdfPath)) return true;
  }

  return false;
}

function copyPublicFiles() {
  fs.mkdirSync(publicDocsDir, { recursive: true });
  fs.copyFileSync(htmlPath, path.join(publicDocsDir, "documentation.html"));
  if (fs.existsSync(pdfPath)) {
    fs.copyFileSync(pdfPath, path.join(publicDocsDir, "CodeCraft-CKE-Converter-Documentation.pdf"));
  }

  const screenshotsSource = path.join(docsDir, "screenshots");
  const screenshotsTarget = path.join(publicDocsDir, "screenshots");
  if (fs.existsSync(screenshotsSource)) {
    fs.mkdirSync(screenshotsTarget, { recursive: true });
    for (const file of fs.readdirSync(screenshotsSource)) {
      fs.copyFileSync(path.join(screenshotsSource, file), path.join(screenshotsTarget, file));
    }
  }
}

async function main() {
  const markdown = fs.readFileSync(sourcePath, "utf8");
  const rendered = renderMarkdown(markdown);
  fs.writeFileSync(htmlPath, buildHtml(rendered), "utf8");

  let created = false;
  try {
    created = await createPdfWithPlaywright();
  } catch (error) {
    console.warn(`Playwright PDF generation failed: ${error.message}`);
  }

  if (!created) {
    created = createPdfWithBrowserCli();
  }

  copyPublicFiles();

  if (!created) {
    throw new Error("Could not create PDF. Install Chrome, Edge, or Playwright, then run npm run docs:pdf again.");
  }

  console.log(`Documentation HTML: ${htmlPath}`);
  console.log(`Documentation PDF: ${pdfPath}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
