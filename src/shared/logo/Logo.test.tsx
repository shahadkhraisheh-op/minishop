import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";

import Logo from "./logo";

describe("Logo Component", () => {
  beforeEach(() => {
    render(
      <MemoryRouter>
        <Logo />
      </MemoryRouter>,
    );
  });

  it("should display MiniShop", () => {
    expect(screen.getByRole("link", { name: "MiniShop" })).toBeInTheDocument();
  });

  it("should link to home page", () => {
    expect(screen.getByRole("link", { name: "MiniShop" })).toHaveAttribute(
      "href",
      "/",
    );
  });

  it("should have logo class", () => {
    expect(screen.getByRole("link", { name: "MiniShop" })).toHaveClass("logo");
  });
});
