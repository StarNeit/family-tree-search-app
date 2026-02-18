export interface Person {
  id: number;
  identity_number: string;
  name: string;
  surname: string;
  birth_date: string | null;
  father_id: number | null;
  mother_id: number | null;
}

export interface TreeNode extends Person {
  children: TreeNode[];
}

export interface FamilyTreeResponse {
  tree: TreeNode;
  has_more_descendants: boolean;
}

export interface NodeSlotProps {
  node: TreeNode;
}

export interface TreeBranchProps {
  node: TreeNode;
  depth: number;
}

export interface FamilyTreeDiagramProps {
  tree: TreeNode;
}

export interface TreeNodeProps {
  node: TreeNode;
  depth?: number;
}

export interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
  loading?: boolean;
  placeholder?: string;
  label?: string;
}

export interface PersonDetailCardProps {
  person: Person;
  title?: string;
}

export interface DescendantsTreeSectionProps {
  tree: TreeNode;
  depth: number;
  hasMoreDescendants: boolean;
  loading: boolean;
  onLoadMore: () => void;
}
