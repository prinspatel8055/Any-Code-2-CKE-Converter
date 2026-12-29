import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const shortcuts = [
  { keys: "Ctrl / Cmd + Enter", action: "Convert current code" },
  { keys: "Ctrl / Cmd + B", action: "Beautify source code" },
  { keys: "Ctrl / Cmd + Shift + C", action: "Copy generated output" },
  { keys: "?", action: "Open shortcut modal" }
];

function ShortcutModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={onClose}
        >
          <motion.div
            className="modal-card"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onMouseDown={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="shortcut-title"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="panel-kicker">Workflow speed</p>
                <h2 id="shortcut-title" className="panel-title">
                  Keyboard shortcuts
                </h2>
              </div>
              <button className="icon-button" type="button" onClick={onClose} aria-label="Close shortcuts">
                <X size={18} />
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {shortcuts.map((shortcut) => (
                <div className="shortcut-row" key={shortcut.keys}>
                  <kbd>{shortcut.keys}</kbd>
                  <span>{shortcut.action}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default ShortcutModal;
