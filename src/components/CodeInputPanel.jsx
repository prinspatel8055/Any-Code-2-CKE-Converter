import { useMemo, useRef, useState } from "react";
import { FileCode2, UploadCloud } from "lucide-react";
import { detectLanguageFromFileName, getLanguageMeta } from "../utils/languageDetection.js";

const maxFileSize = 1024 * 1024;

function CodeInputPanel({
  code,
  selectedLanguage,
  detectedLanguage,
  languages,
  onCodeChange,
  onLanguageChange,
  onFileLoaded,
  onNotify
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const detectedMeta = useMemo(() => getLanguageMeta(detectedLanguage), [detectedLanguage]);

  const readFile = (file) => {
    if (!file) return;

    if (file.size > maxFileSize) {
      onNotify("File is larger than 1 MB. Use a smaller snippet for browser performance.", "warning");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result || "");
      const language = detectLanguageFromFileName(file.name, content);
      onFileLoaded({ content, language, fileName: file.name });
    };
    reader.onerror = () => onNotify("File could not be read. Try another code file.", "error");
    reader.readAsText(file);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    readFile(event.dataTransfer.files?.[0]);
  };

  return (
    <section className="panel-card flex min-h-[650px] flex-col">
      <div className="panel-heading">
        <div>
          <p className="panel-kicker">Input workspace</p>
          <h2 className="panel-title">Paste or upload code</h2>
        </div>
        <span className="language-chip">{detectedMeta.label}</span>
      </div>

      <div
        className={`drop-zone ${isDragging ? "drop-zone-active" : ""}`}
        onDragEnter={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <div className="flex items-center gap-3">
          <span className="upload-icon">
            <UploadCloud size={20} />
          </span>
          <div>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-100">Drop a code file here</p>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">HTML, CSS, JS, JSX, Markdown, JSON, XML, PHP, and snippets</p>
          </div>
        </div>
        <button className="btn-ghost shrink-0" type="button" onClick={() => inputRef.current?.click()}>
          <FileCode2 size={17} />
          Browse
        </button>
        <input
          ref={inputRef}
          className="hidden"
          type="file"
          accept=".html,.htm,.css,.js,.mjs,.cjs,.jsx,.tsx,.json,.xml,.php,.md,.markdown,.txt"
          onChange={(event) => readFile(event.target.files?.[0])}
        />
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
        <label className="field-label" htmlFor="language-select">
          Language mode
        </label>
        <select
          id="language-select"
          className="select-input"
          value={selectedLanguage}
          onChange={(event) => onLanguageChange(event.target.value)}
        >
          <option value="auto">Auto detect</option>
          {languages.map((language) => (
            <option key={language.id} value={language.id}>
              {language.label}
            </option>
          ))}
        </select>
      </div>

      <textarea
        className="code-textarea mt-4"
        value={code}
        onChange={(event) => onCodeChange(event.target.value)}
        spellCheck="false"
        placeholder="Paste code here..."
      />
    </section>
  );
}

export default CodeInputPanel;
