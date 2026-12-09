interface CategoryButtonProps {
    label: string;
    isActive: boolean;
    onClick: () => void;
}

export default function CategoryButton({
    label,
    isActive,
    onClick
}: CategoryButtonProps) {

    return (
        <button
            type="button"
            className={
                isActive
                    ? "category-button active"
                    : "category-button"
            }
            onClick={onClick}
            aria-pressed={isActive}
        >
            {label}
        </button>
    );
}