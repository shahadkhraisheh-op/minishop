import CartHeader from "./CartHeader";
import CartList from "./CartList";
import CartSummary from "./CartSummary";

import EmptyState from "../shared/EmptyState";

import type { CartProps } from "../types/CartProps";

import "./Cart.css";

export default function Cart({
    cartItems,
    onClose,
    onIncrease,
    onDecrease,
    onRemove,
    onCheckout
}: CartProps) {

    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <aside className="cart-sidebar">

            <CartHeader
                count={cartCount}
                onClose={onClose}
            />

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

            <CartSummary
                cartItems={cartItems}
                onCheckout={onCheckout}
            />

        </aside>
    );
}