import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { PersonDetailCard } from "./PersonDetailCard";

describe("PersonDetailCard", () => {
  const person = {
    id: 1,
    identity_number: "ID0001",
    name: "Albert",
    surname: "Smith",
    birth_date: "1920-01-15",
    father_id: null,
    mother_id: null,
  };

  it("renders person name and identity number", () => {
    render(<PersonDetailCard person={person} />);
    expect(screen.getByText("Albert Smith")).toBeInTheDocument();
    expect(screen.getByText("ID0001")).toBeInTheDocument();
  });

  it("renders default title Root ascendant", () => {
    render(<PersonDetailCard person={person} />);
    expect(screen.getByRole("heading", { name: /root ascendant/i })).toBeInTheDocument();
  });

  it("renders custom title when provided", () => {
    render(<PersonDetailCard person={person} title="Ancestor" />);
    expect(screen.getByRole("heading", { name: /ancestor/i })).toBeInTheDocument();
  });

  it("renders birth date label", () => {
    render(<PersonDetailCard person={person} />);
    expect(screen.getByText(/birth date/i)).toBeInTheDocument();
  });
});
