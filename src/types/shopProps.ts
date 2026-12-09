import type { Product } from "./Product";
import type { CartItem } from "./CartItem";

export interface ShopProps {
    cartItems: CartItem[];
    cartCount: number;
    isCartOpen: boolean;

    onAddToCart: (product: Product) => void;
    onOpenCart: () => void;
    onCloseCart: () => void;

    onIncrease: (id: number) => void;
    onDecrease: (id: number) => void;
    onRemove: (id: number) => void;

    onCheckout: () => void;
}