import { useState } from "react";
import DOMPurify from "dompurify";
import {
  CheckCircle2,
  CodeXml,
  Copy,
  Download,
  Eye,
  ShieldCheck
} from "lucide-react";

import EmptyState from "./EmptyState.jsx";
import SkeletonLoader from "./SkeletonLoader.jsx";

const tabs = [
  { id: "html", label: "HTML", icon: CodeXml },
  { id: "preview", label: "Preview", icon: Eye },
  { id: "security", label: "Safety", icon: ShieldCheck }
];

function OutputPanel({
  html,
  previewHtml,
  languageMeta,
  securityReport,
  isLoading,
  onCopy,
  onDownload
}) {
  const [activeTab, setActiveTab] = useState("html");

  const hasOutput = html.trim().length > 0;

  // Detect JSX / React code
  const isJSX =
    previewHtml.includes("className") ||
    previewHtml.includes("{") ||
    previewHtml.includes("=>") ||
    previewHtml.includes("export default") ||
    previewHtml.includes("<>") ||
    previewHtml.includes("</>");

  return (
    <section className="panel-card flex min-h-[650px] flex-col">
      {/* Header */}
      <div className="panel-heading">
        <div>
          <p className="panel-kicker">Output preview</p>
          <h2 className="panel-title">CKEditor-ready HTML</h2>
        </div>

        <span className="language-chip">
          {languageMeta.label}
        </span>
      </div>

      {/* Tabs */}
      <div
        className="segmented mt-4"
        role="tablist"
        aria-label="Output views"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              className={`segmented-button ${
                activeTab === tab.id
                  ? "segmented-button-active"
                  : ""
              }`}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              role="tab"
              aria-selected={activeTab === tab.id}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="mt-4 flex gap-3">
        <button
          className="btn-secondary flex-1 justify-center"
          type="button"
          onClick={onCopy}
        >
          <Copy size={17} />
          Copy output
        </button>

        <button
          className="btn-ghost flex-1 justify-center"
          type="button"
          onClick={onDownload}
        >
          <Download size={17} />
          Download
        </button>
      </div>

      {/* Main Output Area */}
      <div className="output-shell mt-4 flex-1">
        {/* Loading */}
        {isLoading ? <SkeletonLoader compact /> : null}

        {/* Empty State */}
        {!hasOutput && !isLoading ? <EmptyState /> : null}

        {/* HTML CODE TAB */}
        {hasOutput && activeTab === "html" ? (
          <pre className="output-code">
            <code>{html}</code>
          </pre>
        ) : null}

        {/* PREVIEW TAB */}
        {hasOutput && activeTab === "preview" ? (
          isJSX ? (
            <div className="jsx-warning">
              <h3>JSX Preview Unavailable</h3>

              <p>
                React JSX components cannot be directly
                rendered in browser preview because JSX
                requires React compilation.
              </p>
            </div>
          ) : (
            <div
              className="render-preview"
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(previewHtml)
              }}
            />
          )
        ) : null}

        {/* SECURITY TAB */}
        {hasOutput && activeTab === "security" ? (
          <div className="security-list">
            {securityReport.map((item) => (
              <div
                className="security-row"
                key={item}
              >
                <CheckCircle2 size={17} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default OutputPanel;