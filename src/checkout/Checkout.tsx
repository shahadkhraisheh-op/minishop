import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import "./Checkout.css";

interface CheckoutProps {
  children: ReactNode;
  onClose: () => void;
}

export default function Checkout({
  children,
  onClose,
}: CheckoutProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="checkout-modal"
      aria-label="Checkout"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="checkout-modal-content">
        <button
          type="button"
          className="checkout-close-button"
          onClick={onClose}
          aria-label="Close checkout"
        >
          ×
        </button>

        {children}
      </div>
    </dialog>
  );
}
