interface QuantityControlProps {
    quantity: number;
    stock: number;
    onIncrease: () => void;
    onDecrease: () => void;
}

export default function QuantityControl({
    quantity,
    stock,
    onIncrease,
    onDecrease
}: QuantityControlProps) {

    return (
        <div className="quantity-control">

            <button
                type="button"
                onClick={onDecrease}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
            >
                −
            </button>

            <span>{quantity}</span>

            <button
                type="button"
                onClick={onIncrease}
                disabled={quantity >= stock}
                aria-label="Increase quantity"
            >
                +
            </button>

        </div>
    );
}