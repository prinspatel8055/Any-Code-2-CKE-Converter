import { Clock3, History, RotateCcw } from "lucide-react";
import { getLanguageMeta } from "../utils/languageDetection.js";

function HistoryPanel({ history, onRestore }) {
  return (
    <section className="panel-card p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="panel-kicker">Recent work</p>
          <h2 className="panel-title">History</h2>
        </div>
        <span className="icon-badge">
          <History size={18} />
        </span>
      </div>

      {history.length === 0 ? (
        <div className="empty-history">
          <Clock3 size={22} />
          <p>No saved conversions yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {history.map((entry) => {
            const meta = getLanguageMeta(entry.language);
            return (
              <button className="history-item" type="button" key={entry.id} onClick={() => onRestore(entry)}>
                <span className="flex min-w-0 flex-1 flex-col text-left">
                  <span className="truncate text-sm font-bold text-slate-900 dark:text-white">{entry.title}</span>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {meta.label} · {entry.characters.toLocaleString()} chars
                  </span>
                </span>
                <RotateCcw size={16} />
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default HistoryPanel;
