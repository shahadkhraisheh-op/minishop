export function getDiscountedPrice(
    price: number,
    discountPercentage: number
): number {

    const discount = price * discountPercentage / 100;

    return Math.round((price - discount) * 100) / 100;
}

export function getDiscountAmount(
    price: number,
    discountPercentage: number
): number {

    const finalPrice = getDiscountedPrice(
        price,
        discountPercentage
    );

    return Math.round((price - finalPrice) * 100) / 100;
}

export function formatPrice(price: number): string {
    return `$${price.toFixed(2)}`;
}