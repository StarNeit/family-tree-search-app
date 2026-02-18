import type { DescendantsTreeSectionProps } from "../types";
import { FamilyTreeDiagram } from "./FamilyTreeDiagram";

export function DescendantsTreeSection({
  tree,
  depth,
  hasMoreDescendants,
  loading,
  onLoadMore,
}: DescendantsTreeSectionProps) {
  return (
    <div className="mt-6 w-full max-w-full">
      <div className="flex flex-wrap items-center gap-4 mb-4">
        <h3 className="text-lg font-medium text-ink">Descendants tree</h3>
        <span className="text-sm text-ink-muted">(showing {depth} levels)</span>
      </div>
      <div className="flex justify-center w-full">
        <FamilyTreeDiagram tree={tree} />
      </div>
      {hasMoreDescendants && (
        <div className="mt-4 w-full">
          <button
            type="button"
            onClick={onLoadMore}
            disabled={loading}
            className="w-full px-4 py-3 rounded-input font-medium text-white bg-primary hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed shadow-card transition-colors"
          >
            Load More…
          </button>
        </div>
      )}
    </div>
  );
}
