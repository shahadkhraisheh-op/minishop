interface AddToCartButtonProps {
    quantity: number;
    stock: number;
    onAddToCart: () => void;
}

export default function AddToCartButton({
    quantity,
    stock,
    onAddToCart
}: AddToCartButtonProps) {

    const isInCart = quantity > 0;

    const isOutOfStock = stock <= 0;

    const isStockLimitReached = quantity >= stock;

    return (
        <button
            type="button"

            className={
                isInCart
                    ? "add-to-cart in-cart"
                    : "add-to-cart"
            }

            disabled={
                isOutOfStock || isStockLimitReached
            }

            onClick={onAddToCart}
        >

            {isOutOfStock
                ? "Out of stock"
                : isInCart
                    ? `In cart · ${quantity}`
                    : "Add to cart"
            }

        </button>
    );
}