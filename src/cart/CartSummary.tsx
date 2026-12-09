import type { CartItem } from "../types/CartItem";
import { getCartTotals, formatPrice } from "../utils/priceUtils";

interface CartSummaryProps {
  cartItems: CartItem[];
  onCheckout: () => void;
}

export default function CartSummary({
  cartItems,
  onCheckout,
}: CartSummaryProps) {
  const { subtotal, discount, total } = getCartTotals(cartItems);

  return (
    <div className="cart-summary">
      <div className="summary-row">
        <span>Subtotal</span>

        <strong>{formatPrice(subtotal)}</strong>
      </div>

      <div className="summary-row discount-row">
        <span>Discounts</span>

        <strong>-{formatPrice(discount)}</strong>
      </div>

      <div className="summary-row total-row">
        <span>Total</span>

        <strong>{formatPrice(total)}</strong>
      </div>

      <button
        type="button"
        className="checkout-button"
        onClick={onCheckout}
        disabled={cartItems.length === 0}
      >
        Checkout
      </button>
    </div>
  );
}
