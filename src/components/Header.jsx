import { BookOpen, Code2, Keyboard, Moon, Sun } from "lucide-react";
import Tooltip from "./Tooltip.jsx";

function Header({ theme, onToggleTheme, onOpenShortcuts }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-white/72 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-slate-950/70">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a className="flex items-center gap-3" href="#workspace" aria-label="CodeCraft CKE Converter home">
          <span className="brand-mark">
            <Code2 size={21} />
          </span>
          <span>
            <span className="block text-base font-black leading-tight">CodeCraft</span>
            <span className="hidden text-xs font-semibold text-slate-500 dark:text-slate-400 sm:block">
              CKE Editor Converter
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 dark:text-slate-300 md:flex">
          <a className="nav-link" href="#workspace">
            Editor
          </a>
          <a className="nav-link" href="#features">
            Features
          </a>
          <a className="nav-link" href="#security">
            Security
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <Tooltip label="Keyboard shortcuts">
            <button className="icon-button" type="button" onClick={onOpenShortcuts} aria-label="Open shortcuts">
              <Keyboard size={18} />
            </button>
          </Tooltip>
          <Tooltip label="Open documentation">
            <a className="icon-button" href="/docs/documentation.html" target="_blank" rel="noreferrer" aria-label="Open documentation">
              <BookOpen size={18} />
            </a>
          </Tooltip>
          <Tooltip label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
            <button className="icon-button" type="button" onClick={onToggleTheme} aria-label="Toggle theme">
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </Tooltip>
        </div>
      </div>
    </header>
  );
}

export default Header;
