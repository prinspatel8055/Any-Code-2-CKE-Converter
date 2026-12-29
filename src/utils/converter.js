import DOMPurify from "dompurify";
import Prism from "prismjs";

import "prismjs/components/prism-markup";
import "prismjs/components/prism-css";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-json";
import "prismjs/components/prism-markdown";
import "prismjs/components/prism-markup-templating";
import "prismjs/components/prism-php";

import {
  css as beautifyCss,
  html as beautifyHtml,
  js as beautifyJs
} from "js-beautify";

import {
  detectLanguage,
  getLanguageMeta
} from "./languageDetection.js";

const beautifyOptions = {
  indent_size: 2,
  preserve_newlines: true,
  max_preserve_newlines: 2,
  wrap_line_length: 120
};





/* ======================================================
   CKEDITOR HTML OUTPUT
====================================================== */

export function buildCkeHtml(code = "", language = "code") {
  const normalized = normalizeCode(code);

  const meta = getLanguageMeta(language);

  const escapedCode = escapeHtml(normalized);

  const languageClass = `language-${meta.prism}`;

  const output = normalized
    ? `
<figure
  class="code-block cke-code-card"
  data-language="${escapeAttribute(meta.label)}"
>
  <figcaption class="code-block__caption">
    ${escapeHtml(meta.label)} code
  </figcaption>

  <pre data-cke-preserve-whitespace="true">
    <code class="${languageClass}">
${escapedCode}
    </code>
  </pre>
</figure>
`
    : "";

  const cleanHtml = sanitizeOutput(output);

  return {
    html: cleanHtml,

    securityReport: [
      "Raw source code is escaped before insertion.",
      "DOMPurify sanitizes generated HTML output.",
      "Unsafe tags and attributes are removed.",
      "Preview rendering uses safe sanitized HTML.",
      "Source code remains local in browser."
    ]
  };
}





/* ======================================================
   LIVE PREVIEW HTML
====================================================== */

export function buildPreviewHtml(
  code = "",
  language = "code"
) {
  const normalized = normalizeCode(code);

  const meta = getLanguageMeta(language);

  if (!normalized) {
    return "";
  }

  /* =========================================
     JSX DETECTION
  ========================================= */

  const isJSX =
    language === "jsx" ||
    normalized.includes("className") ||
    normalized.includes("{") ||
    normalized.includes("export default") ||
    normalized.includes("=>");

  /* =========================================
     JSX PREVIEW BLOCK
  ========================================= */

  if (isJSX) {
    return sanitizeOutput(`
      <div class="jsx-warning">
        <h3>JSX Preview Unavailable</h3>

        <p>
          React JSX components cannot be directly
          rendered inside browser preview because
          JSX requires React compilation.
        </p>
      </div>
    `);
  }

  /* =========================================
     HTML PREVIEW
  ========================================= */

  if (
    language === "html" ||
    language === "bootstrap" ||
    language === "tailwind" ||
    language === "xml"
  ) {
    return sanitizeOutput(normalized);
  }

  /* =========================================
     SYNTAX HIGHLIGHT PREVIEW
  ========================================= */

  const grammar =
    Prism.languages[meta.prism] ||
    Prism.languages.markup;

  const highlighted = Prism.highlight(
    normalized,
    grammar,
    meta.prism
  );

  return sanitizeOutput(`
    <figure
      class="preview-code-card"
      data-language="${escapeAttribute(meta.label)}"
    >
      <figcaption>
        ${escapeHtml(meta.label)} preview
      </figcaption>

      <pre>
        <code class="language-${meta.prism}">
${highlighted}
        </code>
      </pre>
    </figure>
  `);
}
export function buildRenderedHtml(code = "") {
  const normalized = normalizeCode(code);

  if (!normalized.trim()) {
    return "";
  }

  return normalized;
}





/* ======================================================
   BEAUTIFY SOURCE CODE
====================================================== */

export function beautifySource(
  code = "",
  selectedLanguage = "auto"
) {
  const language =
    selectedLanguage === "auto"
      ? detectLanguage(code)
      : selectedLanguage;

  const original = code;

  let nextCode = code;

  try {
    if (
      ["html", "bootstrap", "tailwind", "xml"]
        .includes(language)
    ) {
      nextCode = beautifyHtml(
        code,
        beautifyOptions
      );
    }

    else if (language === "css") {
      nextCode = beautifyCss(
        code,
        beautifyOptions
      );
    }

    else if (
      ["javascript", "jsx"]
        .includes(language)
    ) {
      nextCode = beautifyJs(
        code,
        beautifyOptions
      );
    }

    else if (language === "json") {
      nextCode = JSON.stringify(
        JSON.parse(code),
        null,
        2
      );
    }

    else if (language === "php") {
      nextCode = code
        .replace(/\s*{\s*/g, " {\n  ")
        .replace(/;\s*/g, ";\n")
        .replace(/\s*}\s*/g, "\n}\n")
        .trim();
    }

    else if (language === "markdown") {
      nextCode = code
        .replace(/\n{3,}/g, "\n\n")
        .trim();
    }

  } catch {
    nextCode = code;
  }

  return {
    code: nextCode,
    language,
    changed: nextCode !== original
  };
}





/* ======================================================
   HTML ESCAPE
====================================================== */

export function escapeHtml(value = "") {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}





/* ======================================================
   ATTRIBUTE ESCAPE
====================================================== */

function escapeAttribute(value = "") {
  return escapeHtml(value)
    .replace(/`/g, "&#096;");
}





/* ======================================================
   NORMALIZE SOURCE
====================================================== */

function normalizeCode(code = "") {
  return code
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .trimEnd();
}





/* ======================================================
   SANITIZE OUTPUT
====================================================== */

function sanitizeOutput(html = "") {
  return DOMPurify.sanitize(html, {
    ADD_TAGS: ["html", "body"],
    ALLOWED_TAGS: [
      "figure",
      "figcaption",
      "pre",
      "code",
      "span",
      "div",
      "br",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "p",
      "b",
      "strong",
      "i",
      "em",
      "u",
      "ul",
      "ol",
      "li",
      "table",
      "thead",
      "tbody",
      "tr",
      "td",
      "th",
      "section",
      "article",
      "main",
      "header",
      "footer",
      "button",
      "img"
    ],

    ALLOWED_ATTR: [
      "class",
      "src",
      "href",
      "alt",
      "title",
      "style",
      "data-language",
      "data-cke-preserve-whitespace"
    ],

    KEEP_CONTENT: true
  });
}