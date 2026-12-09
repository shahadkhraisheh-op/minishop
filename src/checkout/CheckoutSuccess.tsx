import "./Checkout.css";
interface CheckoutSuccessProps {
  customerName: string;
  orderId: number;
  onContinue: () => void;
}

export default function CheckoutSuccess({
  customerName,
  orderId,
  onContinue,
}: CheckoutSuccessProps) {
  const firstName = customerName.trim().split(/\s+/)[0];

  return (
    <div className="checkout-success" role="status">
      <div className="success-icon">✓</div>

      <h2>Thanks, {firstName}!</h2>

      <p>Order #{orderId} is confirmed. Your cart has been cleared.</p>

      <button
        type="button"
        className="continue-shopping-button"
        onClick={onContinue}
      >
        Continue shopping
      </button>
    </div>
  );
}
