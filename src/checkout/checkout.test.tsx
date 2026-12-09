import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CheckoutModal from "../checkout/Checkout";
beforeEach(() => {
  const dialog = HTMLDialogElement.prototype;

  if (!dialog.showModal) {
    dialog.showModal = function () {
      this.setAttribute("open", "");
    };
  }

  if (!dialog.close) {
    dialog.close = function () {
      this.removeAttribute("open");
    };
  }
});

describe("CheckoutModal", () => {
  it("should display checkout content", () => {
    render(
      <CheckoutModal onClose={vi.fn()}>
        <h2>Checkout</h2>
      </CheckoutModal>,
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: "Checkout",
      }),
    ).toBeInTheDocument();
  });

  it("should close when clicking X", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <CheckoutModal onClose={onClose}>
        <h2>Checkout</h2>
      </CheckoutModal>,
    );

    await user.click(
      screen.getByRole("button", {
        name: "Close checkout",
      }),
    );

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("should handle the dialog cancel event", () => {
    const onClose = vi.fn();

    render(
      <CheckoutModal onClose={onClose}>
        <h2>Checkout</h2>
      </CheckoutModal>,
    );

    fireEvent(
      screen.getByRole("dialog"),
      new Event("cancel", {
        cancelable: true,
      }),
    );

    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
