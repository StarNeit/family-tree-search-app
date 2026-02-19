import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { RootAscendantPage } from "./RootAscendantPage";
import * as api from "../api/client";

vi.mock("../api/client", () => ({
  getRootAscendant: vi.fn(),
}));

vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

const mockGetRootAscendant = vi.mocked(api.getRootAscendant);

const mockPerson = {
  id: 1,
  identity_number: "ID0001",
  name: "Albert",
  surname: "Smith",
  birth_date: "1920-01-01",
  father_id: null,
  mother_id: null,
};

describe("RootAscendantPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders page title and search box", () => {
    render(<RootAscendantPage />);
    expect(screen.getByRole("heading", { name: /root ascendant/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/e\.g\. ID0001/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /search/i })).toBeInTheDocument();
  });

  it("shows person detail card after successful search", async () => {
    mockGetRootAscendant.mockResolvedValue(mockPerson);
    render(<RootAscendantPage />);
    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "ID0001" } });
    fireEvent.click(screen.getByRole("button", { name: /search/i }));
    await screen.findByText("Albert Smith");
    expect(screen.getByText("ID0001")).toBeInTheDocument();
    expect(mockGetRootAscendant).toHaveBeenCalledWith("ID0001");
  });
});
