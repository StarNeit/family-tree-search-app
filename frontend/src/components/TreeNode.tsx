import type { TreeNodeProps } from "../types";
import { formatDate } from "../utils/formatDate";

export function TreeNode({ node, depth = 0 }: TreeNodeProps) {
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div
      className={`pl-4 border-l-2 border-border my-1 ${depth > 0 ? "ml-2" : ""}`}
    >
      <div className="py-2 px-3 rounded-input bg-surface-muted border border-border shadow-card">
        <div className="font-medium text-ink">
          {node.name} {node.surname}
        </div>
        <div className="text-sm text-ink-muted">
          {node.identity_number} · Born {formatDate(node.birth_date)}
        </div>
      </div>
      {hasChildren && (
        <div className="mt-1 space-y-0">
          {node.children.map((child) => (
            <TreeNode key={child.id} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
