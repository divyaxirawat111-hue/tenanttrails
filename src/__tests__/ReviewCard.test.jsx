import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ReviewCard from "../components/ReviewCard";

describe("ReviewCard", () => {
  it("renders the review body text", () => {
    render(
      <ReviewCard
        rating={4}
        body="Great building overall."
        date="2026-04-02"
        author="James"
      />
    );
    expect(screen.getByText("Great building overall.")).toBeInTheDocument();
  });

  it("renders the correct number of filled stars", () => {
    render(
      <ReviewCard rating={3} body="Decent place." date="2026-01-01" author="Sara" />
    );
    const filledStars = screen.getAllByText("★");
    expect(filledStars.length).toBe(3);
  });

  it("renders the author name", () => {
    render(
      <ReviewCard rating={5} body="Amazing!" date="2026-03-01" author="Alex" />
    );
    expect(screen.getByText("Alex")).toBeInTheDocument();
  });

  it("renders the review date", () => {
    render(
      <ReviewCard rating={2} body="Not great." date="2026-02-15" author="Bob" />
    );
    expect(screen.getByText("2026-02-15")).toBeInTheDocument();
  });

  it("does not render edit or delete buttons when handlers not provided", () => {
    render(
      <ReviewCard rating={4} body="Fine place." date="2026-01-01" author="User" />
    );
    expect(screen.queryByText("Edit")).not.toBeInTheDocument();
    expect(screen.queryByText("Delete")).not.toBeInTheDocument();
  });
});
