import "./loading.css";

interface LoadingProps {
  message?: string;
}

export default function Loading({
  message = "Loading products...",
}: LoadingProps) {
  return (
    <div className="loading-container" role="status">
      <div className="loading-spinner"></div>
      <h3>{message}</h3>
      <p>Please wait while we load your data.</p>
    </div>
  );
}
