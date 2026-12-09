interface LoadingProps {
    message?: string;
}

export default function Loading({
    message = "Loading products..."
}: LoadingProps) {

    return (
        <div
            className="state-container"
            role="status"
        >

            <div
                className="spinner"
                aria-hidden="true"
            />

            <h3>{message}</h3>

            <p>
                Please wait while we fetch the data.
            </p>

        </div>
    );
}