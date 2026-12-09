import { useState, useEffect } from "react";

import AppRoutes from "./routes/AppRoutes";
import Cart from "./cart/Cart";

import type { Product } from "./types/Product";
import type { CartItem } from "./types/CartItem";

import "./App.css";
export default function App() {

 
    const [cartItems, setCartItems] = useState<CartItem[]>(() => {

        try {

            const savedCart = localStorage.getItem("miniShopCart");

            if (!savedCart) {
                return [];
            }

            const parsed: unknown = JSON.parse(savedCart);

            if (!Array.isArray(parsed)) {
                return [];
            }

            return parsed.filter(
                (item): item is CartItem =>

                    item !== null &&
                    typeof item === "object" &&
                    item.product !== null &&
                    typeof item.product === "object" &&

                    typeof item.product.id === "number" &&
                    typeof item.product.title === "string" &&
                    typeof item.product.thumbnail === "string" &&
                    Number.isFinite(item.product.price) &&
                    Number.isFinite(item.product.discountPercentage) &&
                    Number.isInteger(item.product.stock) &&

                    Number.isInteger(item.quantity) &&
                    item.quantity > 0 &&
                    item.quantity <= item.product.stock
            );

        } catch {

            return [];

        }

    });


    const [isCartOpen, setIsCartOpen] = useState(false);


    useEffect(() => {

        try {

            localStorage.setItem(
                "miniShopCart",
                JSON.stringify(cartItems)
            );

        } catch (error) {

            console.error("Failed to save cart:", error);

        }

    }, [cartItems]);


    function openCart(): void {

        setIsCartOpen(true);

    }

    function closeCart(): void {

        setIsCartOpen(false);

    }


 

    function addToCart(product: Product): void {

        setCartItems(previousItems => {

            if (product.stock <= 0) {
                return previousItems;
            }

            const existingItem = previousItems.find(
                item => item.product.id === product.id
            );

            if (existingItem) {

                if (existingItem.quantity >= product.stock) {
                    return previousItems;
                }

                return previousItems.map(item =>

                    item.product.id === product.id

                        ? {
                            ...item,
                            product,
                            quantity: item.quantity + 1
                        }

                        : item

                );
            }

            return [
                ...previousItems,
                {
                    product,
                    quantity: 1
                }
            ];

        });

    }

    function increaseQuantity(id: number): void {

        setCartItems(previousItems =>

            previousItems.map(item => {

                if (
                    item.product.id === id &&
                    item.quantity < item.product.stock
                ) {

                    return {
                        ...item,
                        quantity: item.quantity + 1
                    };

                }

                return item;

            })

        );

    }


    function decreaseQuantity(id: number): void {

        setCartItems(previousItems =>

            previousItems.map(item => {

                if (
                    item.product.id === id &&
                    item.quantity > 1
                ) {

                    return {
                        ...item,
                        quantity: item.quantity - 1
                    };

                }

                return item;

            })

        );

    }

    function removeFromCart(id: number): void {

        setCartItems(previousItems =>

            previousItems.filter(
                item => item.product.id !== id
            )

        );

    }


    function handleCheckout(): void {

        if (cartItems.length === 0) {
            return;
        }

        alert("Demo checkout completed successfully!");

        setCartItems([]);

        closeCart();

    }

    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );


    
    return (
     
        <div className="app">

        <AppRoutes
            cartItems={cartItems}
            cartCount={cartCount}
            isCartOpen={isCartOpen}

            onAddToCart={addToCart}
            onOpenCart={openCart}
            onCloseCart={closeCart}

            onIncrease={increaseQuantity}
            onDecrease={decreaseQuantity}
            onRemove={removeFromCart}

            onCheckout={handleCheckout}
        />

    </div>
);
    
}