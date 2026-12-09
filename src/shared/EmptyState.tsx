import type { ReactNode } from "react";
import Button from "./Button";

interface EmptyStateProps {
    title?: string;
    message?: string;
    icon?: ReactNode;
    actionLabel?: string;
    onAction?: () => void;
}

export default function EmptyState({
    title = "No products found",
    message = "Try a different search or category.",
    icon = "🔍",
    actionLabel = "Clear filters",
    onAction
}: EmptyStateProps) {

    return (
        <div className="state-container">

            <div className="empty-icon">
                {icon}
            </div>

            <h2>{title}</h2>

            <p>{message}</p>

            {onAction && (

                <Button
                    variant="secondary"
                    onClick={onAction}
                >
                    {actionLabel}
                </Button>

            )}

        </div>
    );
}