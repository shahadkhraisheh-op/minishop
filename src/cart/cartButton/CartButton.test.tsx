import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import CartButton from "./CartButton";

describe("CartButton", () => {
  it("should render the cart button", () => {
    render(<CartButton count={0} onClick={vi.fn()} />);

    expect(screen.getByRole("button", { name: /cart/i })).toBeInTheDocument();
  });

  it("should display zero when the cart is empty", () => {
    render(<CartButton count={0} onClick={vi.fn()} />);

    expect(screen.getByText("0")).toBeInTheDocument();
  });

  it("should display the correct cart count", () => {
    render(<CartButton count={5} onClick={vi.fn()} />);

    expect(screen.getByText("5")).toBeInTheDocument();
  });

  it("should call onClick when the button is clicked", async () => {
    // Arrange
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(<CartButton count={2} onClick={onClick} />);

    const button = screen.getByRole("button", {
      name: /cart/i,
    });

    // Act
    await user.click(button);

    // Assert
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("should call onClick twice when double clicked", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(<CartButton count={2} onClick={onClick} />);

    await user.dblClick(screen.getByRole("button", { name: /cart/i }));

    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it("should update count when props change", () => {
    const onClick = vi.fn();

    const { rerender } = render(<CartButton count={2} onClick={onClick} />);

    expect(screen.getByText("2")).toBeInTheDocument();

    rerender(<CartButton count={5} onClick={onClick} />);

    expect(screen.getByText("5")).toBeInTheDocument();

    expect(screen.queryByText("2")).not.toBeInTheDocument();
  });

  it("should support keyboard focus", async () => {
    const user = userEvent.setup();

    render(<CartButton count={0} onClick={vi.fn()} />);

    await user.tab();

    expect(screen.getByRole("button", { name: /cart/i })).toHaveFocus();
  });

  it("should call onClick when Enter is pressed", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(<CartButton count={3} onClick={onClick} />);

    await user.tab();
    await user.keyboard("{Enter}");

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("should have the correct button type", () => {
    render(<CartButton count={0} onClick={vi.fn()} />);

    expect(screen.getByRole("button")).toHaveAttribute("type", "button");
  });

  it("should have the correct accessibility attribute", () => {
    render(<CartButton count={0} onClick={vi.fn()} />);

    expect(screen.getByRole("button")).toHaveAttribute(
      "aria-haspopup",
      "dialog",
    );
  });
});
