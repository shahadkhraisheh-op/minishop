import type { CartItem } from "../types/CartItem";

import {
    getDiscountedPrice,
    formatPrice
} from "../utils/priceUtils";

interface CartSummaryProps {
    cartItems: CartItem[];

    onCheckout: () => void;
}

export default function CartSummary({
    cartItems,
    onCheckout
}: CartSummaryProps) {

    const subtotalCents = cartItems.reduce(
        (sum, item) =>
            sum +
            Math.round(item.product.price * 100)
            * item.quantity,
        0
    );

    const totalCents = cartItems.reduce(
        (sum, item) => {

            const finalPrice = getDiscountedPrice(
                item.product.price,
                item.product.discountPercentage
            );

            return sum +
                Math.round(finalPrice * 100)
                * item.quantity;

        },
        0
    );

    const subtotal = subtotalCents / 100;

    const total = totalCents / 100;

    const discount = (subtotalCents - totalCents) / 100;

    return (
        <div className="cart-summary">

            <div className="summary-row">
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
            </div>

            <div className="summary-row discount-row">
                <span>Discount</span>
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