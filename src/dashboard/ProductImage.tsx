import { Link } from "react-router";
import DiscountBadge from "./DiscountBadge";

interface ProductImageProps {
    id: number;
    image: string;
    title: string;
    discountPercentage: number;
}

export default function ProductImage({
    id,
    image,
    title,
    discountPercentage
}: ProductImageProps) {

    return (
        <Link
            to={`/products/${id}`}
            className="product-image-container"
        >

            <DiscountBadge
                discountPercentage={discountPercentage}
            />

            <img
                src={image}
                alt={title}
                className="product-image"
                loading="lazy"
            />

        </Link>
    );
}