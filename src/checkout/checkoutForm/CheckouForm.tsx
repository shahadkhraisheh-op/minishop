import { useState } from "react";
import type { FormEvent } from "react";
import { formatPrice } from "../../utils/priceUtils";
import "../Checkout.css";

interface CheckoutFormProps {
  total: number;
  onPlaceOrder: (fullName: string) => void;
  onBack: () => void;
}

export default function CheckoutForm({
  total,
  onPlaceOrder,
  onBack,
}: CheckoutFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const isNameValid = fullName.trim().length > 0;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isAddressValid = address.trim().length > 0;
  const isFormValid = isNameValid && isEmailValid && isAddressValid;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isFormValid) {
      return;
    }

    onPlaceOrder(fullName.trim());
  }

  return (
    <div className="checkout-container">
      <h2 className="checkout-title">Checkout</h2>

      <form className="checkout-form" onSubmit={handleSubmit} noValidate>
        <div className="checkout-field">
          <label htmlFor="fullName">Full name</label>

          <input
            id="fullName"
            type="text"
            placeholder="Full name"
            autoComplete="name"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            required
          />
        </div>

        <div className="checkout-field">
          <label htmlFor="email">Email</label>

          <input
            id="email"
            type="email"
            placeholder="example@gmail.com"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={email.length > 0 && !isEmailValid ? "invalid-input" : ""}
            aria-invalid={email.length > 0 && !isEmailValid}
            required
          />

          {email.length > 0 && !isEmailValid && (
            <span className="checkout-error">Enter a valid email address</span>
          )}
        </div>

        <div className="checkout-field">
          <label htmlFor="address">Address</label>

          <input
            id="address"
            type="text"
            placeholder="Street, city"
            autoComplete="street-address"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="place-order-button"
          disabled={!isFormValid}
        >
          Place order · {formatPrice(total)}
        </button>

        {!isFormValid && (
          <p className="checkout-note">Disabled until every field is valid.</p>
        )}

        <button type="button" className="checkout-back-button" onClick={onBack}>
          ← Back to cart
        </button>
      </form>
    </div>
  );
}
