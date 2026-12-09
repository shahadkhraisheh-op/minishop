import { Link } from "react-router";

import ProductImage from "./ProductImage";
import ProductPrice from "./ProductPrice";
import ProductRating from "./ProductRating";
import AddToCartButton from "./AddToCartButton";

import type { Product } from "../types/Product";

interface ProductCardProps {
    product: Product;
    quantity: number;
    onAddToCart: (product: Product) => void;
}

export default function ProductCard({
    product,
    quantity,
    onAddToCart
}: ProductCardProps) {

    return (
        <article className="product-card">

            <ProductImage
                id={product.id}
                image={product.thumbnail}
                title={product.title}
                discountPercentage={
                    product.discountPercentage
                }
            />

            <div className="product-content">

                <p className="product-category">
                    {product.category}
                </p>

                <Link to={`/products/${product.id}`}>

                    <h3>{product.title}</h3>

                </Link>

                <div className="price-row">

                    <ProductPrice
                        price={product.price}
                        discountPercentage={
                            product.discountPercentage
                        }
                    />

                    <ProductRating
                        rating={product.rating}
                    />

                </div>

                <AddToCartButton
                    quantity={quantity}
                    stock={product.stock}
                    onAddToCart={() =>
                        onAddToCart(product)
                    }
                />

            </div>

        </article>
    );
}