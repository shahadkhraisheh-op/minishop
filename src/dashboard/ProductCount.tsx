interface ProductCountProps {
    count: number;
    total: number;
}

export default function ProductCount({
    count,
    total
}: ProductCountProps) {

    return (
        <p className="product-count">

            Showing {count} of {total} products

        </p>
    );
}