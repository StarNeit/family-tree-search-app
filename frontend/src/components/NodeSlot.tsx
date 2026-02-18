import type { NodeSlotProps } from "../types";

export function NodeSlot({ node }: NodeSlotProps) {
  const label = `${node.name} ${node.surname}`.trim() || "—";
  return (
    <div className="flex w-22 flex-col items-center shrink-0">
      <div
        className="h-12 w-12 rounded-full bg-surface-muted border-2 border-border flex items-center justify-center overflow-hidden"
        aria-hidden
      >
        <svg
          className="w-6 h-6 text-ink-muted"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden
        >
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
        </svg>
      </div>
      <div className="mt-1.5 w-full min-w-0 px-1.5 py-1 rounded bg-surface border border-border shadow-sm">
        <p
          className="text-xs font-medium text-ink text-center truncate"
          title={label}
        >
          {label}
        </p>
        <p
          className="text-[10px] text-ink-muted text-center truncate mt-0.5"
          title={node.identity_number}
        >
          {node.identity_number}
        </p>
      </div>
    </div>
  );
}
