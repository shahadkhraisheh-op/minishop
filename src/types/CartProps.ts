import type { CartItem } from "./CartItem";

export interface CartProps {
    cartItems: CartItem[];
    isOpen: boolean;

    onClose: () => void;

    onIncrease: (id: number) => void;

    onDecrease: (id: number) => void;

    onRemove: (id: number) => void;

    onCheckout: () => void;
}