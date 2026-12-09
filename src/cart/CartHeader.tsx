interface CartHeaderProps {
    count: number;
    onClose: () => void;
}

export default function CartHeader({
    count,
    onClose
}: CartHeaderProps) {

    return (
        <div className="cart-header">

            <h2 id="cart-title">
                Your cart ({count})
            </h2>

            <button
                type="button"
                className="cart-close-button"
                onClick={onClose}
                aria-label="Close shopping cart"
            >
                <span>Esc</span>
                <strong>×</strong>
            </button>

        </div>
    );
}