interface ProductRatingProps {
    rating: number;
}

export default function ProductRating({
    rating
}: ProductRatingProps) {

    return (
        <div
            className="product-rating"
            aria-label={`Rating ${rating} out of 5`}
        >

            <span>★</span>

            <span>{rating.toFixed(1)}</span>

        </div>
    );
}