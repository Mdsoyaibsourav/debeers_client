import React from "react";
import { X, CheckCircle2 } from "lucide-react";

interface SubmitOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: () => void;
  isConfirming: boolean;
}

const SubmitOrderModal: React.FC<SubmitOrderModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  isConfirming,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="submit-order-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/45 backdrop-blur-xs"
        onClick={() => !isConfirming && onClose()}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-[380px] bg-white border border-luxury-border shadow-[0_24px_70px_rgba(0,0,0,0.22)]">
        {/* Header */}
        <div className="relative px-6 pt-7 pb-5 text-center border-b border-luxury-border">
          <button
            type="button"
            onClick={onClose}
            disabled={isConfirming}
            aria-label="Close modal"
            className="absolute top-4 right-4 p-1.5 text-luxury-muted hover:text-luxury-ink transition-colors cursor-pointer disabled:opacity-40"
          >
            <X className="w-4 h-4" strokeWidth={1.3} />
          </button>

          <CheckCircle2
            className="w-5 h-5 text-luxury-ink mx-auto mb-2.5"
            strokeWidth={1.2}
          />
          <p className="text-[10px] tracking-[0.24em] uppercase text-luxury-muted mb-1">
            Order Confirmation
          </p>
          <h2
            id="submit-order-title"
            className="text-[22px] font-light tracking-[0.06em] uppercase text-luxury-ink"
          >
            Submit Order
          </h2>
        </div>

        {/* Body & Actions */}
        <div className="px-6 py-6 text-center">
          <p className="text-[13px] leading-relaxed text-luxury-muted mb-6">
            Please confirm that you would like to submit this curated selection
            for completion.
          </p>

          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={onSubmit}
              disabled={isConfirming}
              className="w-full py-3.5 bg-luxury-ink text-white text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-[#222222] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isConfirming ? "Confirming..." : "Confirm"}
            </button>

            <button
              type="button"
              onClick={onClose}
              disabled={isConfirming}
              className="w-full py-3.5 border border-luxury-border bg-white text-luxury-ink text-[11px] tracking-[0.22em] uppercase font-medium hover:border-luxury-ink transition-colors cursor-pointer disabled:opacity-40"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmitOrderModal;
