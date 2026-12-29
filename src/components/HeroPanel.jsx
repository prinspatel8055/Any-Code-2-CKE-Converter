import { motion } from "framer-motion";
import { Braces, Layers3, ShieldCheck, Zap } from "lucide-react";

const heroStats = [
  { label: "Languages", value: "10+" },
  { label: "Safe output", value: "XSS" },
  { label: "Workflow", value: "Live" }
];

function HeroPanel() {
  return (
    <section className="hero-shell overflow-hidden">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="space-y-6"
        >
          <h1 className="max-w-4xl text-4xl font-black leading-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
            Convert code into clean CKEditor HTML with confidence.
          </h1>
          <p className="max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
            Paste, upload, detect, beautify, sanitize, preview, copy, and download production-ready code blocks from one polished workspace.
          </p>

          <div className="flex flex-wrap gap-3">
            <a className="btn-primary w-full justify-center sm:w-auto" href="#workspace">
              Open live editor
              <Zap size={18} />
            </a>
            <a className="btn-secondary w-full justify-center sm:w-auto" href="#features">
              Explore features
              <Layers3 size={18} />
            </a>
          </div>

          <div className="grid max-w-xl grid-cols-3 gap-3">
            {heroStats.map((item) => (
              <div className="metric-card" key={item.label}>
                <span className="block text-2xl font-black">{item.value}</span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="product-preview"
        >
          <div className="preview-toolbar">
            <span className="window-dot bg-rose-400" />
            <span className="window-dot bg-amber-400" />
            <span className="window-dot bg-emerald-400" />
            <span className="ml-auto flex items-center gap-2 text-xs font-bold text-teal-600 dark:text-teal-300">
              <ShieldCheck size={15} />
              DOMPurify protected
            </span>
          </div>

          <div className="grid gap-4 p-4 sm:grid-cols-[0.95fr_1.05fr]">
            <div className="mini-editor">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Input</span>
                <Braces size={16} className="text-coral" />
              </div>
              <pre>{`const publish = () => {
  return <CodeBlock clean safe />;
};`}</pre>
            </div>

            <div className="mini-editor accent">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">CKE HTML</span>
                <ShieldCheck size={16} className="text-teal-500" />
              </div>
              <pre>{`<pre data-cke-preserve-whitespace>
  <code class="language-js">...</code>
</pre>`}</pre>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroPanel;
