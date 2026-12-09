import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

import Loading from "./Loading";

describe("Loading Component", () => {
  it("should display loading message", () => {
    // Arrange & Act
    render(<Loading />);

    // Assert
    expect(screen.getByText("Loading products...")).toBeInTheDocument();
  });
});
