import { Github, ShieldCheck } from "lucide-react";

function Footer() {
  return (
    <footer id="security" className="mx-auto max-w-[1500px] px-4 pb-8 sm:px-6 lg:px-8">
      <div className="footer-shell">
        <div>
          <h2 className="text-lg font-black">CodeCraft CKE Converter</h2>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300">
            Client-side conversion keeps source code inside the browser. Sanitized HTML output is produced with DOMPurify before preview or copy.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <span className="status-dot">
            <ShieldCheck size={15} />
            Safe preview
          </span>
          <span className="status-dot">
            <Github size={15} />
            Deployment ready
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
