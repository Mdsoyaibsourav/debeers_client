import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface MiningOrderModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const MiningOrderModal: React.FC<MiningOrderModalProps> = ({ open, setOpen }) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => {
        navigate("/product");
        setOpen(false);
      }, 2800);

      return () => clearTimeout(timer);
    }
  }, [open, navigate, setOpen]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
      role="status"
      aria-live="polite"
    >
      <div className="bg-white border border-luxury-border shadow-[0_24px_70px_rgba(0,0,0,0.2)] w-full max-w-[300px] px-8 py-10 text-center">
        {/* Minimal Hairline Spinner */}
        <div className="w-8 h-8 border border-luxury-border border-t-luxury-ink rounded-full animate-spin mx-auto mb-6" />

        {/* Wordmark / Minimal Label */}
        <p
          className="text-[18px] tracking-[0.22em] uppercase text-luxury-ink mb-2"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          De Beers
        </p>

        <p className="text-[10.5px] tracking-[0.22em] uppercase text-luxury-muted">
          Preparing Order
        </p>
      </div>
    </div>
  );
};

export default MiningOrderModal;
