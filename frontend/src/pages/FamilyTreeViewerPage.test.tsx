import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { FamilyTreeViewerPage } from "./FamilyTreeViewerPage";
import * as api from "../api/client";

vi.mock("../api/client", () => ({
  getFamilyTree: vi.fn(),
  DEFAULT_TREE_DEPTH: 10,
  DEPTH_INCREMENT: 10,
}));

vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

const mockGetFamilyTree = vi.mocked(api.getFamilyTree);

const mockTree = {
  id: 1,
  identity_number: "ID0001",
  name: "Albert",
  surname: "Smith",
  birth_date: "1920-01-01",
  father_id: null,
  mother_id: null,
  children: [],
};

describe("FamilyTreeViewerPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders page title and search box", () => {
    render(<FamilyTreeViewerPage />);
    expect(screen.getByRole("heading", { name: /family tree viewer/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/e\.g\. ID0001/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /search/i })).toBeInTheDocument();
  });

  it("shows descendants tree section after successful search", async () => {
    mockGetFamilyTree.mockResolvedValue({
      tree: mockTree,
      has_more_descendants: false,
    });
    render(<FamilyTreeViewerPage />);
    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "ID0001" } });
    fireEvent.click(screen.getByRole("button", { name: /search/i }));
    await screen.findByText(/descendants tree/i);
    expect(mockGetFamilyTree).toHaveBeenCalledWith("ID0001", 10);
  });

  it("shows Load More button when has_more_descendants is true", async () => {
    mockGetFamilyTree.mockResolvedValue({
      tree: mockTree,
      has_more_descendants: true,
    });
    render(<FamilyTreeViewerPage />);
    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "ID0001" } });
    fireEvent.click(screen.getByRole("button", { name: /search/i }));
    await screen.findByRole("button", { name: /load more/i });
  });
});
