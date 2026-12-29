import { Code2 } from "lucide-react";

function EmptyState() {
  return (
    <div className="empty-state">
      <span className="empty-icon">
        <Code2 size={28} />
      </span>
      <h3>Output will appear here</h3>
      <p>Paste or upload code, then convert it into safe CKEditor HTML.</p>
    </div>
  );
}

export default EmptyState;
