import type { ReactNode } from "react";

interface ButtonProps {
    children: ReactNode;
    onClick?: () => void;
    variant?: "primary" | "secondary" | "danger";
    disabled?: boolean;
    type?: "button" | "submit";
}

export default function Button({
    children,
    onClick,
    variant = "primary",
    disabled = false,
    type = "button"
}: ButtonProps) {

    return (
        <button
            type={type}
            className={`shared-button button-${variant}`}
            disabled={disabled}
            onClick={onClick}
        >
            {children}
        </button>
    );
}