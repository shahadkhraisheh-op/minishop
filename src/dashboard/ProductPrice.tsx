import {
    getDiscountedPrice,
    formatPrice
} from "../utils/discountedPrice";

interface ProductPriceProps {
    price: number;
    discountPercentage: number;
}

export default function ProductPrice({
    price,
    discountPercentage
}: ProductPriceProps) {

    const finalPrice = getDiscountedPrice(
        price,
        discountPercentage
    );

    const hasDiscount = discountPercentage > 0;

    return (
        <div className="product-price">

            <strong className="final-price">
                {formatPrice(finalPrice)}
            </strong>

            {hasDiscount && (

                <span className="original-price">
                    {formatPrice(price)}
                </span>

            )}

        </div>
    );
}