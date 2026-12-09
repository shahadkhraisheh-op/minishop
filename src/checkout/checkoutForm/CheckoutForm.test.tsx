import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CheckoutForm from "./CheckouForm";

describe("CheckoutForm user interactions", () => {
  it("should disable place order when fields are empty", () => {
    render(
      <CheckoutForm total={33.77} onPlaceOrder={vi.fn()} onBack={vi.fn()} />,
    );

    expect(
      screen.getByRole("button", {
        name: /place order/i,
      }),
    ).toBeDisabled();
  });

  it("should display an invalid email error", async () => {
    const user = userEvent.setup();

    render(
      <CheckoutForm total={33.77} onPlaceOrder={vi.fn()} onBack={vi.fn()} />,
    );

    await user.type(screen.getByLabelText("Email"), "sara@mail");

    expect(screen.getByText("Enter a valid email address")).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: /place order/i,
      }),
    ).toBeDisabled();
  });

  it("should remove error after correcting email", async () => {
    const user = userEvent.setup();

    render(
      <CheckoutForm total={33.77} onPlaceOrder={vi.fn()} onBack={vi.fn()} />,
    );

    const emailInput = screen.getByLabelText("Email");

    await user.type(emailInput, "sara@mail");

    expect(screen.getByText("Enter a valid email address")).toBeInTheDocument();

    await user.clear(emailInput);

    await user.type(emailInput, "sara@gmail.com");

    expect(
      screen.queryByText("Enter a valid email address"),
    ).not.toBeInTheDocument();
  });

  it("should place an order with valid information", async () => {
    const user = userEvent.setup();
    const onPlaceOrder = vi.fn();

    render(
      <CheckoutForm
        total={33.77}
        onPlaceOrder={onPlaceOrder}
        onBack={vi.fn()}
      />,
    );

    await user.type(screen.getByLabelText("Full name"), "Sara Ali");
    await user.type(screen.getByLabelText("Email"), "sara@gmail.com");
    await user.type(screen.getByLabelText("Address"), "Amman, Jordan");

    const placeOrderButton = screen.getByRole("button", {
      name: /place order/i,
    });

    expect(placeOrderButton).toBeEnabled();
    await user.click(placeOrderButton);
    expect(onPlaceOrder).toHaveBeenCalledWith("Sara Ali");
    expect(onPlaceOrder).toHaveBeenCalledTimes(1);
  });

  it("should navigate back to cart", async () => {
    const user = userEvent.setup();
    const onBack = vi.fn();

    render(
      <CheckoutForm total={33.77} onPlaceOrder={vi.fn()} onBack={onBack} />,
    );

    await user.click(
      screen.getByRole("button", {
        name: /back to cart/i,
      }),
    );

    expect(onBack).toHaveBeenCalledTimes(1);
  });
});
