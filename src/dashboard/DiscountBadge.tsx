interface DiscountBadgeProps {
    discountPercentage: number;
}

export default function DiscountBadge({
    discountPercentage
}: DiscountBadgeProps) {

    if (discountPercentage <= 0) {
        return null;
    }

    return (
        <span className="discount-badge">

            -{Math.round(discountPercentage)}%

        </span>
    );
}