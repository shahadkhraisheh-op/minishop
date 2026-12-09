import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";

import Logo from "../shared/logo";
import Loading from "../shared/Loading";
import ErrorMessage from "../shared/ErrorMessage";

import type { Product } from "../types/Product";

import "./ProductDetails.css";

export default function ProductDetails() {

    const { id } = useParams();

    const [product, setProduct] = useState<Product | null>(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        const controller = new AbortController();

        async function fetchProduct() {

            try {

                setLoading(true);
                setError("");
                setProduct(null);

                const response = await fetch(
                    `https://dummyjson.com/products/${id}`,
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error("Product not found");
                }

                const data: Product = await response.json();

                if (!controller.signal.aborted) {
                    setProduct(data);
                }

            } catch (err) {

                if (!controller.signal.aborted) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Failed to load product"
                    );
                }

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }

            }

        }

        fetchProduct();

        return () => controller.abort();

    }, [id]);


    useEffect(() => {

        if (product) {
            document.title = `${product.title} · MiniShop`;
        }

        return () => {
            document.title = "MiniShop";
        };

    }, [product]);


    return (
        <div className="details-page">

            <Logo />

            <div className="details-navigation">

                <Link to="/" className="back-button">
                    ← Back
                </Link>

            </div>

            {loading ? (

                <Loading message="Loading product..." />

            ) : error ? (

                <ErrorMessage message={error} />

            ) : product && String(product.id) === id ? (

                <div className="details-container">

                    <div className="details-image-container">

                        <img
                            src={product.thumbnail}
                            alt={product.title}
                            className="details-image"
                        />

                    </div>

                    <div className="details-info">

                        <p className="details-category">
                            {product.category}
                        </p>

                        <h1>{product.title}</h1>

                        <div className="details-price-row">

                            <strong className="details-product-price">
                                ${product.price.toFixed(2)}
                            </strong>

                            <span className="details-rating">
                                ★ {product.rating.toFixed(1)}
                            </span>

                        </div>

                        <p className="details-description">
                            {product.description}
                        </p>

                        <div className="details-specifications">

                            <div className="specification-box">

                                <span>Brand</span>

                                <strong>
                                    {product.brand ?? "Unknown"}
                                </strong>

                            </div>

                            <div className="specification-box">

                                <span>In Stock</span>

                                <strong>{product.stock}</strong>

                            </div>

                            <div className="specification-box">

                                <span>Category</span>

                                <strong>{product.category}</strong>

                            </div>

                        </div>

                    </div>

                </div>

            ) : (

                <Loading message="Loading product..." />

            )}

        </div>
    );
}