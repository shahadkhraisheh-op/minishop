import ProductCard from "./ProductCard";

import type { Product } from "../types/Product";
import type { CartItem } from "../types/CartItem";

interface ProductGridProps {
    products: Product[];
    cartItems: CartItem[];
    onAddToCart: (product: Product) => void;
}

export default function ProductGrid({
    products,
    cartItems,
    onAddToCart
}: ProductGridProps) {

    return (
        <div className="product-grid">

            {products.map(product => {

                const cartItem = cartItems.find(
                    item => item.product.id === product.id
                );

                const quantity = cartItem?.quantity ?? 0;

                return (
                    <ProductCard
                        key={product.id}
                        product={product}
                        quantity={quantity}
                        onAddToCart={onAddToCart}
                    />
                );

            })}

        </div>
    );
}