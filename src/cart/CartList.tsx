import CartItem from "./CartItem";

import type { CartItem as CartItemType } from "../types/CartItem";

interface CartListProps {
    cartItems: CartItemType[];

    onIncrease: (id: number) => void;

    onDecrease: (id: number) => void;

    onRemove: (id: number) => void;
}

export default function CartList({
    cartItems,
    onIncrease,
    onDecrease,
    onRemove
}: CartListProps) {

    return (
        <div className="cart-list">

            {cartItems.map(item => (

                <CartItem
                    key={item.product.id}
                    item={item}
                    onIncrease={onIncrease}
                    onDecrease={onDecrease}
                    onRemove={onRemove}
                />

            ))}

        </div>
    );
}