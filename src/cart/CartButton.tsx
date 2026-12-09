interface CartButtonProps {
    count: number;
    onClick: () => void;
}

export default function CartButton({
    count,
    onClick
}: CartButtonProps) {

    return (
        <button
            type="button"
            className="cart-button"
            onClick={onClick}
            aria-haspopup="dialog"
        >
            Cart

            <span className="cart-count">
                {count}
            </span>
        </button>
    );
}