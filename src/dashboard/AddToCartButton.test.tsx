import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AddToCartButton from "./AddToCartButton";

describe("AddToCartButton", () => {
  it("should display Add to cart initially", () => {
    render(<AddToCartButton quantity={0} stock={10} onAddToCart={vi.fn()} />);

    expect(
      screen.getByRole("button", {
        name: "Add to cart",
      }),
    ).toBeInTheDocument();
  });

  it("should display existing cart quantity", () => {
    render(<AddToCartButton quantity={2} stock={10} onAddToCart={vi.fn()} />);

    expect(
      screen.getByRole("button", {
        name: "In cart · 2",
      }),
    ).toBeInTheDocument();
  });

  it("should call addToCart when clicked", async () => {
    const user = userEvent.setup();

    const onAddToCart = vi.fn();

    render(
      <AddToCartButton quantity={0} stock={10} onAddToCart={onAddToCart} />,
    );

    await user.click(
      screen.getByRole("button", {
        name: "Add to cart",
      }),
    );

    expect(onAddToCart).toHaveBeenCalledTimes(1);
  });

  it("should disable button when product is out of stock", () => {
    render(<AddToCartButton quantity={0} stock={0} onAddToCart={vi.fn()} />);

    expect(
      screen.getByRole("button", {
        name: "Out of stock",
      }),
    ).toBeDisabled();
  });

  it("should disable button at maximum stock", () => {
    render(<AddToCartButton quantity={10} stock={10} onAddToCart={vi.fn()} />);

    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("should not call callback when disabled", async () => {
    const user = userEvent.setup();

    const onAddToCart = vi.fn();

    render(
      <AddToCartButton quantity={0} stock={0} onAddToCart={onAddToCart} />,
    );

    await user.click(screen.getByRole("button"));

    expect(onAddToCart).not.toHaveBeenCalled();
  });
});
