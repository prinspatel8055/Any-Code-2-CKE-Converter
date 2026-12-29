export const SUPPORTED_LANGUAGES = [
  { id: "html", label: "HTML", prism: "markup", extension: "html", extensions: ["html", "htm"] },
  { id: "css", label: "CSS", prism: "css", extension: "css", extensions: ["css"] },
  { id: "javascript", label: "JavaScript", prism: "javascript", extension: "js", extensions: ["js", "mjs", "cjs"] },
  { id: "bootstrap", label: "Bootstrap", prism: "markup", extension: "html", extensions: ["html", "htm"] },
  { id: "tailwind", label: "Tailwind", prism: "markup", extension: "html", extensions: ["html", "htm"] },
  { id: "jsx", label: "React JSX", prism: "jsx", extension: "jsx", extensions: ["jsx", "tsx"] },
  { id: "markdown", label: "Markdown", prism: "markdown", extension: "md", extensions: ["md", "markdown"] },
  { id: "json", label: "JSON", prism: "json", extension: "json", extensions: ["json"] },
  { id: "xml", label: "XML", prism: "markup", extension: "xml", extensions: ["xml", "svg"] },
  { id: "php", label: "PHP", prism: "php", extension: "php", extensions: ["php"] },
  { id: "code", label: "Code Block", prism: "markup", extension: "txt", extensions: ["txt"] }
];

const languageMap = new Map(SUPPORTED_LANGUAGES.map((language) => [language.id, language]));

export function getLanguageMeta(languageId) {
  return languageMap.get(languageId) || languageMap.get("code");
}

export function detectLanguageFromFileName(fileName = "", content = "") {
  const extension = fileName.split(".").pop()?.toLowerCase();

  if (extension) {
    const match = SUPPORTED_LANGUAGES.find((language) => language.extensions.includes(extension));
    if (match) return refineHtmlFramework(match.id, content);
  }

  return detectLanguage(content);
}

export function detectLanguage(code = "") {
  const sample = code.trim();

  if (!sample) return "code";
  if (/^<\?(php|=)/i.test(sample) || /\$[a-z_][\w]*\s*=/.test(sample)) return "php";
  if (isJson(sample)) return "json";
  if (/^#{1,6}\s|\n#{1,6}\s|```[\s\S]*```|\[[^\]]+\]\([^)]+\)/.test(sample)) return "markdown";
  if (/\bimport\s+React\b|\bfrom\s+["']react["']|<[A-Z][A-Za-z0-9]*(\s|>)/.test(sample)) return "jsx";
  if (/^\s*<\?xml/i.test(sample)) return "xml";
  if (/<\/?[a-z][\s\S]*>/i.test(sample)) return refineHtmlFramework("html", sample);
  if (/(@media|@keyframes|#[\w-]+\s*\{|[.\w-]+\s*\{[\s\S]*:\s*[^}]+;)/.test(sample)) return "css";
  if (/\b(function|const|let|var|export|import|async|await|return)\b/.test(sample)) return "javascript";

  return "code";
}

function refineHtmlFramework(languageId, content) {
  if (languageId !== "html") return languageId;

  if (/\b(container|row|col-(sm|md|lg|xl)?-?\d*|btn\s+btn-|navbar|card|alert\s+alert-)\b/.test(content)) {
    return "bootstrap";
  }

  if (/\b(sm:|md:|lg:|xl:|2xl:|flex|grid|text-[\w/-]+|bg-[\w/-]+|rounded-[\w/-]+|shadow-[\w/-]+|mx-auto|px-\d|py-\d)\b/.test(content)) {
    return "tailwind";
  }

  return languageId;
}

function isJson(value) {
  if (!value.startsWith("{") && !value.startsWith("[")) return false;

  try {
    JSON.parse(value);
    return true;
  } catch {
    return false;
  }
}
