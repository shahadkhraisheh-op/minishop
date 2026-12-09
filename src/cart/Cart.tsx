import { useState } from "react";
import CartHeader from "./CartHeader";
import CartList from "./CartList";
import CartSummary from "./CartSummary";
import CheckoutForm from "../checkout/checkoutForm/CheckouForm";
import CheckoutSuccess from "../checkout/CheckoutSuccess";
import Checkout from "../checkout/Checkout";
import EmptyState from "../shared/EmptyState";
import type { CartProps } from "../types/CartProps";
import { getCartTotals } from "../utils/priceUtils";
import "./Cart.css";

type CheckoutStep = "cart" | "checkout" | "success";

interface Order {
  id: number;
  customerName: string;
}

export default function Cart({
  cartItems,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
}: CartProps) {
  const [step, setStep] = useState<CheckoutStep>("cart");
  const [order, setOrder] = useState<Order | null>(null);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const { total } = getCartTotals(cartItems);

  function openCheckout(): void {
    if (cartItems.length === 0) {
      return;
    }

    setStep("checkout");
  }

  function closeCheckout(): void {
    setStep("cart");
    setOrder(null);
  }

  function placeOrder(fullName: string): void {
    if (cartItems.length === 0) {
      return;
    }

    const newOrder: Order = {
      id: Date.now(),
      customerName: fullName,
    };

    setOrder(newOrder);
    onCheckout();
    setStep("success");
  }

  return (
    <>
      <aside className="cart-sidebar" aria-labelledby="cart-title">
        <CartHeader count={cartCount} onClose={onClose} />

        {cartItems.length === 0 ? (
          <EmptyState
            title="Your cart is empty"
            message="Add some products to get started."
            icon="🛒"
          />
        ) : (
          <CartList
            cartItems={cartItems}
            onIncrease={onIncrease}
            onDecrease={onDecrease}
            onRemove={onRemove}
          />
        )}

        <CartSummary cartItems={cartItems} onCheckout={openCheckout} />
      </aside>

      {step !== "cart" && (
        <Checkout onClose={closeCheckout}>
          {step === "checkout" ? (
            <CheckoutForm
              total={total}
              onPlaceOrder={placeOrder}
              onBack={closeCheckout}
            />
          ) : order ? (
            <CheckoutSuccess
              customerName={order.customerName}
              orderId={order.id}
              onContinue={closeCheckout}
            />
          ) : null}
        </Checkout>
      )}
    </>
  );
}
