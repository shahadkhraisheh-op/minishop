import Button from "./Button";

interface ErrorMessageProps {
    title?: string;
    message: string;
    onRetry?: () => void;
}

export default function ErrorMessage({
    title = "Something went wrong",
    message,
    onRetry
}: ErrorMessageProps) {

    return (
        <div className="state-container">

            <div className="error-icon">
                !
            </div>

            <div role="alert">

                <h2 className="error-title">
                    {title}
                </h2>

                <p>{message}</p>

            </div>

            {onRetry && (

                <Button onClick={onRetry}>
                    ↻ Try again
                </Button>

            )}

        </div>
    );
}