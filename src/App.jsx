import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Download,
  RotateCcw,
  Sparkles,
  Wand2
} from "lucide-react";

import Header from "./components/Header.jsx";
import HeroPanel from "./components/HeroPanel.jsx";
import FeatureGrid from "./components/FeatureGrid.jsx";
import CodeInputPanel from "./components/CodeInputPanel.jsx";
import OutputPanel from "./components/OutputPanel.jsx";
import HistoryPanel from "./components/HistoryPanel.jsx";
import ShortcutModal from "./components/ShortcutModal.jsx";
import ToastStack from "./components/ToastStack.jsx";
import Footer from "./components/Footer.jsx";
import SkeletonLoader from "./components/SkeletonLoader.jsx";


import {
  buildCkeHtml,
  beautifySource,
  buildPreviewHtml,
  buildRenderedHtml
} from "./utils/converter.js";

import {
  detectLanguage,
  getLanguageMeta,
  SUPPORTED_LANGUAGES
} from "./utils/languageDetection.js";

import {
  loadHistory,
  saveHistory
} from "./utils/history.js";

import { features } from "./data/features.js";





/* ======================================================
   STARTER CODE
====================================================== */

const starterCode = `
<section class="container mx-auto px-6 py-12">
  <div class="row align-items-center">
    <div class="col-lg-7">

      <h1 class="text-4xl font-bold">
        Premium CKE Code Blocks
      </h1>

      <p class="lead">
        Paste code, clean it, sanitize it,
        and publish it safely.
      </p>

      <button class="btn btn-primary">
        Convert now
      </button>

    </div>
  </div>
</section>
`;





/* ======================================================
   MAIN APP
====================================================== */

function App() {

  /* =========================================
     STATES
  ========================================= */

  const [code, setCode] = useState(starterCode);

  const [selectedLanguage, setSelectedLanguage] =
    useState("tailwind");

  const [theme, setTheme] = useState(
    () => localStorage.getItem("cke-theme") || "dark"
  );

  const [history, setHistory] = useState(
    () => loadHistory()
  );

  const [toasts, setToasts] = useState([]);

  const [isConverting, setIsConverting] =
    useState(false);

  const [isShortcutOpen, setIsShortcutOpen] =
    useState(false);





  /* =========================================
     LANGUAGE DETECTION
  ========================================= */

  const detectedLanguage = useMemo(
    () => detectLanguage(code),
    [code]
  );

  const language =
    selectedLanguage === "auto"
      ? detectedLanguage
      : selectedLanguage;

  const languageMeta =
    getLanguageMeta(language);





  /* =========================================
     CKEDITOR OUTPUT
  ========================================= */

  const conversion = useMemo(
    () => buildCkeHtml(code, language),
    [code, language]
  );





  /* =========================================
     LIVE PREVIEW
  ========================================= */

  const renderedHtml = useMemo(
  () => buildRenderedHtml(code),
  [code]
);

console.log(renderedHtml);





  /* =========================================
     THEME
  ========================================= */

  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );

    localStorage.setItem(
      "cke-theme",
      theme
    );
  }, [theme]);





  /* =========================================
     SAVE HISTORY
  ========================================= */

  useEffect(() => {
    saveHistory(history);
  }, [history]);





  /* =========================================
     TOAST NOTIFICATIONS
  ========================================= */

  const notify = useCallback(
    (message, type = "success") => {

      const id = crypto.randomUUID();

      setToasts((items) => [
        ...items,
        {
          id,
          message,
          type
        }
      ]);

      window.setTimeout(() => {
        setToasts((items) =>
          items.filter(
            (toast) => toast.id !== id
          )
        );
      }, 3200);

    },
    []
  );





  /* =========================================
     SAVE HISTORY ENTRY
  ========================================= */

  const pushHistory = useCallback(
    (actionLabel) => {

      if (!code.trim()) {
        notify(
          "Add code before saving a conversion.",
          "warning"
        );

        return;
      }

      const entry = {
        id: crypto.randomUUID(),

        title:
          `${languageMeta.label} ${actionLabel}`,

        language,

        characters: code.length,

        outputCharacters:
          conversion.html.length,

        createdAt:
          new Date().toISOString(),

        code,

        html: conversion.html
      };

      setHistory((items) =>
        [entry, ...items].slice(0, 8)
      );

    },
    [
      code,
      conversion.html,
      language,
      languageMeta.label,
      notify
    ]
  );





  /* =========================================
     RUN CONVERSION
  ========================================= */

  const runConversion = useCallback(() => {

    setIsConverting(true);

    window.setTimeout(() => {

      setIsConverting(false);

      pushHistory("conversion");

      notify(
        "CKEditor HTML generated successfully."
      );

    }, 420);

  }, [notify, pushHistory]);





  /* =========================================
     BEAUTIFY CODE
  ========================================= */

  const beautifyCode = useCallback(() => {

    const result =
      beautifySource(code, language);

    setCode(result.code);

    setSelectedLanguage(result.language);

    pushHistory("beautify");

    notify(
      result.changed
        ? "Code cleaned and formatted."
        : "Code already looks clean.",
      "success"
    );

  }, [
    code,
    language,
    notify,
    pushHistory
  ]);





  /* =========================================
     RESET WORKSPACE
  ========================================= */

  const resetWorkspace = useCallback(() => {

    setCode("");

    setSelectedLanguage("auto");

    notify(
      "Workspace reset. Fresh canvas ready.",
      "info"
    );

  }, [notify]);





  /* =========================================
     COPY OUTPUT
  ========================================= */

  const copyOutput = useCallback(async () => {

    if (!conversion.html.trim()) {

      notify(
        "There is no output to copy yet.",
        "warning"
      );

      return;
    }

    await navigator.clipboard.writeText(
      conversion.html
    );

    notify(
      "Output copied to clipboard."
    );

  }, [conversion.html, notify]);





  /* =========================================
     DOWNLOAD OUTPUT
  ========================================= */

  const downloadOutput = useCallback(() => {

    if (!conversion.html.trim()) {

      notify(
        "There is no output to download yet.",
        "warning"
      );

      return;
    }

    const finalHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Rendered Output</title>
</head>
<body>
${renderedHtml}
</body>
</html>
`;

const finalHtml = code.trim();
const blob = new Blob(
  [finalHtml],
  {
    type: "text/html"
  }
);

    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;

    link.download =
      `cke-code-block-${languageMeta.extension}.html`;

    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);

    notify("HTML file downloaded.");

  },
[
  code,
  languageMeta.extension,
  notify
]
);





  /* =========================================
     FILE IMPORT
  ========================================= */

  const handleFileLoaded = useCallback(
    ({
      content,
      language: fileLanguage,
      fileName
    }) => {

      setCode(content);

      setSelectedLanguage(fileLanguage);

      notify(
        `${fileName} imported successfully.`
      );

    },
    [notify]
  );





  /* =========================================
     RESTORE HISTORY
  ========================================= */

  const restoreHistory = useCallback(
    (entry) => {

      setCode(entry.code);

      setSelectedLanguage(entry.language);

      notify("History item restored.");

    },
    [notify]
  );





  /* =========================================
     KEYBOARD SHORTCUTS
  ========================================= */

  useEffect(() => {

    const handleKeyDown = (event) => {

      const isCommand =
        event.ctrlKey || event.metaKey;

      if (
        isCommand &&
        event.key === "Enter"
      ) {
        event.preventDefault();
        runConversion();
      }

      if (
        isCommand &&
        event.key.toLowerCase() === "b"
      ) {
        event.preventDefault();
        beautifyCode();
      }

      if (
        isCommand &&
        event.shiftKey &&
        event.key.toLowerCase() === "c"
      ) {
        event.preventDefault();
        copyOutput();
      }

      if (
        event.key === "?" &&
        !event.ctrlKey &&
        !event.metaKey
      ) {
        setIsShortcutOpen(true);
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () =>
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

  }, [
    beautifyCode,
    copyOutput,
    runConversion
  ]);





  /* =========================================
     RENDER
  ========================================= */

  return (
    <div className="min-h-screen bg-app text-slate-950 transition-colors duration-300 dark:text-white">

      {/* HEADER */}
      <Header
        theme={theme}
        onToggleTheme={() =>
          setTheme((current) =>
            current === "dark"
              ? "light"
              : "dark"
          )
        }
        onOpenShortcuts={() =>
          setIsShortcutOpen(true)
        }
      />





      {/* MAIN */}
      <main className="mx-auto flex w-full max-w-[1500px] flex-col gap-8 px-4 pb-8 pt-5 sm:px-6 lg:px-8">

        <HeroPanel />





        {/* WORKSPACE */}
        <motion.section
          id="workspace"
          className="grid gap-5 xl:grid-cols-[minmax(0,1.08fr)_minmax(360px,0.52fr)]"
          initial={{
            opacity: 0,
            y: 18
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.55,
            delay: 0.1
          }}
        >

          {/* LEFT SIDE */}
          <div className="grid gap-5 lg:grid-cols-2">

            <CodeInputPanel
              code={code}
              selectedLanguage={selectedLanguage}
              detectedLanguage={detectedLanguage}
              languages={SUPPORTED_LANGUAGES}
              onCodeChange={setCode}
              onLanguageChange={setSelectedLanguage}
              onFileLoaded={handleFileLoaded}
              onNotify={notify}
            />





            {/* OUTPUT PANEL */}
            <OutputPanel
              html={conversion.html}
              previewHtml={previewHtml}
              languageMeta={languageMeta}
              securityReport={conversion.securityReport}
              isLoading={isConverting}
              onCopy={copyOutput}
              onDownload={downloadOutput}
            />

          </div>





          {/* RIGHT SIDE */}
          <aside className="grid gap-5">

            <div className="panel-card p-4">

              <div className="mb-4 flex items-center justify-between gap-3">

                <div>
                  <p className="text-xs font-semibold uppercase text-teal-600 dark:text-teal-300">
                    Conversion controls
                  </p>

                  <h2 className="mt-1 text-xl font-bold">
                    Ship-ready output
                  </h2>
                </div>

                <span className="status-dot">
                  <CheckCircle2 size={15} />
                  Sanitized
                </span>

              </div>





              {/* BUTTONS */}
              <div className="grid gap-3">

                <button
                  className="btn-primary"
                  type="button"
                  onClick={runConversion}
                >
                  <Sparkles size={18} />

                  Convert to CKE HTML

                  <ArrowUpRight size={17} />
                </button>





                <div className="grid grid-cols-2 gap-3">

                  <button
                    className="btn-secondary"
                    type="button"
                    onClick={beautifyCode}
                  >
                    <Wand2 size={17} />
                    Beautify
                  </button>

                  <button
                    className="btn-secondary"
                    type="button"
                    onClick={resetWorkspace}
                  >
                    <RotateCcw size={17} />
                    Reset
                  </button>

                </div>





                <div className="grid grid-cols-2 gap-3">

                  <button
                    className="btn-ghost"
                    type="button"
                    onClick={copyOutput}
                  >
                    <Copy size={17} />
                    Copy
                  </button>

                  <button
                    className="btn-ghost"
                    type="button"
                    onClick={downloadOutput}
                  >
                    <Download size={17} />
                    Download
                  </button>

                </div>

              </div>





              {isConverting
                ? <SkeletonLoader />
                : null}

            </div>





            <HistoryPanel
              history={history}
              onRestore={restoreHistory}
            />

          </aside>

        </motion.section>





        <FeatureGrid
          features={features}
        />

      </main>





      {/* FOOTER */}
      <Footer />





      {/* SHORTCUTS */}
      <ShortcutModal
        isOpen={isShortcutOpen}
        onClose={() =>
          setIsShortcutOpen(false)
        }
      />





      {/* TOASTS */}
      <ToastStack
        toasts={toasts}
      />

    </div>
  );
}

export default App;