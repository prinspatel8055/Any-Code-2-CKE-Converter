import {
  ClipboardCheck,
  Code2,
  Download,
  FileCode2,
  History,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles
} from "lucide-react";

export const features = [
  {
    title: "Auto language detection",
    description: "Recognizes extensions and code patterns for HTML, CSS, JS, JSX, JSON, XML, PHP, Markdown, Bootstrap, Tailwind, and generic snippets.",
    icon: Code2
  },
  {
    title: "Safe CKE HTML",
    description: "Escapes unsafe characters, creates CKEditor-friendly code blocks, and sanitizes final output before previewing it.",
    icon: ShieldCheck
  },
  {
    title: "Beautify workflow",
    description: "Formats HTML, CSS, JavaScript, JSX, JSON, XML, Markdown, and PHP snippets with sensible indentation.",
    icon: Sparkles
  },
  {
    title: "Drag and drop uploads",
    description: "Accepts common code files with file-size validation, instant import feedback, and automatic language selection.",
    icon: FileCode2
  },
  {
    title: "Live preview",
    description: "Displays sanitized, highlighted output while keeping generated HTML available for copying or downloading.",
    icon: ClipboardCheck
  },
  {
    title: "Download output",
    description: "Exports the final HTML as a standalone file that can be pasted into CKEditor-enabled workflows.",
    icon: Download
  },
  {
    title: "Responsive interface",
    description: "Uses adaptive panels, stable controls, and mobile-first spacing so the editor works on phones, tablets, laptops, and desktops.",
    icon: MonitorSmartphone
  },
  {
    title: "Conversion history",
    description: "Stores recent work locally so users can restore previous code and output without sending anything to a server.",
    icon: History
  }
];
