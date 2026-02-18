import { useState } from "react";
import { toast } from "sonner";
import {
  getFamilyTree,
  DEFAULT_TREE_DEPTH,
  DEPTH_INCREMENT,
} from "../api/client";
import type { TreeNode } from "../types";
import { SearchBox } from "../components/SearchBox";
import { DescendantsTreeSection } from "../components/DescendantsTreeSection";

export function FamilyTreeViewerPage() {
  const [identityNumber, setIdentityNumber] = useState("");
  const [tree, setTree] = useState<TreeNode | null>(null);
  const [loading, setLoading] = useState(false);
  const [depth, setDepth] = useState(DEFAULT_TREE_DEPTH);
  const [hasMoreDescendants, setHasMoreDescendants] = useState(false);

  async function loadTree(maxDepth: number) {
    if (!identityNumber.trim()) return;
    setLoading(true);
    try {
      const { tree: nextTree, has_more_descendants } = await getFamilyTree(
        identityNumber.trim(),
        maxDepth,
      );
      setTree(nextTree);
      setDepth(maxDepth);
      setHasMoreDescendants(has_more_descendants);
      toast.success("Family tree loaded.");
    } catch (e) {
      setTree(null);
      setHasMoreDescendants(false);
      toast.error(e instanceof Error ? e.message : "Search failed");
    } finally {
      setLoading(false);
    }
  }

  function handleSearch() {
    setDepth(DEFAULT_TREE_DEPTH);
    loadTree(DEFAULT_TREE_DEPTH);
  }

  function handleMore() {
    loadTree(depth + DEPTH_INCREMENT);
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold text-ink mb-2">
        Family Tree Viewer
      </h2>
      <p className="text-ink-muted mb-6">
        Enter an identity number to see all descendants in a tree.
      </p>

      <SearchBox
        value={identityNumber}
        onChange={setIdentityNumber}
        onSearch={handleSearch}
        loading={loading}
        placeholder="e.g. ID0001"
      />

      {tree && (
        <DescendantsTreeSection
          tree={tree}
          depth={depth}
          hasMoreDescendants={hasMoreDescendants}
          loading={loading}
          onLoadMore={handleMore}
        />
      )}
    </div>
  );
}
