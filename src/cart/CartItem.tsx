import QuantityControl from "./QuantityControl";

import type { CartItem as CartItemType } from "../types/CartItem";

import {
    getDiscountedPrice,
    formatPrice
} from "../utils/priceUtils";

interface CartItemProps {
    item: CartItemType;

    onIncrease: (id: number) => void;

    onDecrease: (id: number) => void;

    onRemove: (id: number) => void;
}

export default function CartItem({
    item,
    onIncrease,
    onDecrease,
    onRemove
}: CartItemProps) {

    const { product, quantity } = item;

    const finalPrice = getDiscountedPrice(
        product.price,
        product.discountPercentage
    );

    const itemTotal = finalPrice * quantity;

    return (
        <div className="cart-item">

            <img
                src={product.thumbnail}
                alt={product.title}
                className="cart-item-image"
            />

            <div className="cart-item-info">

                <h3>{product.title}</h3>

                <div className="cart-item-price">

                    <strong>
                        {formatPrice(finalPrice)}
                    </strong>

                    {product.discountPercentage > 0 && (

                        <span className="cart-original-price">
                            {formatPrice(product.price)}
                        </span>

                    )}

                    <span>each</span>

                </div>

                <div className="cart-item-actions">

                    <QuantityControl
                        quantity={quantity}
                        stock={product.stock}

                        onIncrease={() =>
                            onIncrease(product.id)
                        }

                        onDecrease={() =>
                            onDecrease(product.id)
                        }
                    />

                    <button
                        type="button"
                        className="remove-button"

                        onClick={() =>
                            onRemove(product.id)
                        }
                    >
                        Remove
                    </button>

                </div>

            </div>

            <strong className="cart-item-total">
                {formatPrice(itemTotal)}
            </strong>

        </div>
    );
}