import type { CartItem } from "../types/CartItem";

export function getDiscountedPrice(
  price: number,
  discountPercentage: number,
): number {
  const discount = (price * discountPercentage) / 100;

  return Math.round((price - discount) * 100) / 100;
}

export function getDiscountAmount(
  price: number,
  discountPercentage: number,
): number {
  return (
    Math.round((price - getDiscountedPrice(price, discountPercentage)) * 100) /
    100
  );
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function getCartTotals(cartItems: CartItem[]) {
  const subtotalCents = cartItems.reduce(
    (sum, item) => sum + Math.round(item.product.price * 100) * item.quantity,
    0,
  );

  const totalCents = cartItems.reduce((sum, item) => {
    const finalPrice = getDiscountedPrice(
      item.product.price,
      item.product.discountPercentage,
    );

    return sum + Math.round(finalPrice * 100) * item.quantity;
  }, 0);

  return {
    subtotal: subtotalCents / 100,
    discount: (subtotalCents - totalCents) / 100,
    total: totalCents / 100,
  };
}
