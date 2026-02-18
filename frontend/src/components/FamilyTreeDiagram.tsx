import type { FamilyTreeDiagramProps } from "../types";
import { TreeBranch } from "./TreeBranch";

export function FamilyTreeDiagram({ tree }: FamilyTreeDiagramProps) {
  return (
    <div className="scrollbar-theme min-h-70 max-h-[80vh] w-full max-w-full overflow-auto rounded-card border border-border bg-surface p-4 sm:p-6 py-6 shadow-card flex justify-center items-start">
      <div className="inline-flex flex-col items-center shrink-0">
        <TreeBranch node={tree} depth={0} />
      </div>
    </div>
  );
}
