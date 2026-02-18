import { useCallback, useLayoutEffect, useRef, useState } from "react";
import type { TreeBranchProps } from "../types";
import { generationLabel } from "../constants";
import { NodeSlot } from "./NodeSlot";

export function TreeBranch({ node, depth }: TreeBranchProps) {
  const children = node.children ?? [];
  const hasChildren = children.length > 0;
  const rowRef = useRef<HTMLDivElement>(null);
  const firstColRef = useRef<HTMLDivElement>(null);
  const lastColRef = useRef<HTMLDivElement>(null);
  const [lineStyle, setLineStyle] = useState<{
    left: number;
    width: number;
  } | null>(null);

  const updateLine = useCallback(() => {
    const row = rowRef.current;
    const first = firstColRef.current;
    const last = lastColRef.current;
    if (!row || !first || !last || children.length < 2) {
      setLineStyle(null);
      return;
    }
    const rowRect = row.getBoundingClientRect();
    const firstRect = first.getBoundingClientRect();
    const lastRect = last.getBoundingClientRect();
    const firstCenterX = firstRect.left - rowRect.left + firstRect.width / 2;
    const lastCenterX = lastRect.left - rowRect.left + lastRect.width / 2;
    const left = Math.min(firstCenterX, lastCenterX);
    const width = Math.abs(lastCenterX - firstCenterX);
    setLineStyle({ left, width });
  }, [children.length]);

  useLayoutEffect(() => {
    updateLine();
    const row = rowRef.current;
    if (!row) return;
    const ro = new ResizeObserver(updateLine);
    ro.observe(row);
    return () => ro.disconnect();
  }, [children, updateLine]);

  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-col items-center">
        <NodeSlot node={node} />
        <span className="text-[10px] text-ink-muted mt-0.5">
          {generationLabel(depth)}
        </span>
      </div>
      {hasChildren && (
        <>
          <div className="w-0.5 h-6 shrink-0 bg-border my-1" aria-hidden />
          <div
            ref={rowRef}
            className="flex flex-wrap justify-center gap-4 items-start relative w-max max-w-full"
            role="list"
            aria-label={`Children of ${node.name} ${node.surname}`}
          >
            {children.length >= 2 && lineStyle && (
              <div
                className="absolute top-0 h-0.5 bg-border"
                style={{ left: lineStyle.left, width: lineStyle.width }}
                aria-hidden
              />
            )}
            {children.map((child, index) => (
              <div
                key={child.id}
                ref={
                  index === 0
                    ? firstColRef
                    : index === children.length - 1
                      ? lastColRef
                      : undefined
                }
                className="flex flex-col items-center"
              >
                <div className="w-0.5 h-6 shrink-0 bg-border" aria-hidden />
                <TreeBranch node={child} depth={depth + 1} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
