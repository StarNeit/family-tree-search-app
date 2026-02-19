import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SearchBox } from "./SearchBox";

describe("SearchBox", () => {
  it("renders label and placeholder", () => {
    const onChange = vi.fn();
    const onSearch = vi.fn();
    render(
      <SearchBox value="" onChange={onChange} onSearch={onSearch} />
    );
    expect(screen.getByLabelText(/identity number/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/e\.g\. ID0001/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /search/i })).toBeInTheDocument();
  });

  it("calls onChange when user types", () => {
    const onChange = vi.fn();
    const onSearch = vi.fn();
    render(
      <SearchBox value="" onChange={onChange} onSearch={onSearch} />
    );
    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "ID0001" } });
    expect(onChange).toHaveBeenCalled();
  });

  it("calls onSearch when form is submitted", () => {
    const onChange = vi.fn();
    const onSearch = vi.fn();
    render(
      <SearchBox value="ID0001" onChange={onChange} onSearch={onSearch} />
    );
    fireEvent.click(screen.getByRole("button", { name: /search/i }));
    expect(onSearch).toHaveBeenCalledTimes(1);
  });

  it("disables submit button when value is empty", () => {
    const onChange = vi.fn();
    const onSearch = vi.fn();
    render(
      <SearchBox value="" onChange={onChange} onSearch={onSearch} />
    );
    expect(screen.getByRole("button", { name: /search/i })).toBeDisabled();
  });

  it("shows Searching when loading", () => {
    const onChange = vi.fn();
    const onSearch = vi.fn();
    render(
      <SearchBox value="ID0001" onChange={onChange} onSearch={onSearch} loading />
    );
    expect(screen.getByRole("button", { name: /searching/i })).toBeInTheDocument();
  });
});
