import type { ReactNode } from "react";
import { AlertCircle, X } from "lucide-react";

interface ErrorModalProps {
  isOpen: boolean;
  message: ReactNode;
  onClose: () => void;
}

const ErrorModalBlack = ({ isOpen, message, onClose }: ErrorModalProps) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/45 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white border border-luxury-border shadow-[0_24px_70px_rgba(0,0,0,0.22)] max-w-[380px] w-full">
        {/* Header */}
        <div className="relative px-6 pt-6 pb-4 text-center border-b border-luxury-border">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close notice"
            className="absolute top-4 right-4 p-1.5 text-luxury-muted hover:text-luxury-ink transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.3} />
          </button>

          <AlertCircle
            className="w-5 h-5 text-luxury-ink mx-auto mb-2"
            strokeWidth={1.25}
          />
          <h2 className="text-[11px] tracking-[0.24em] uppercase font-medium text-luxury-ink">
            Notice
          </h2>
        </div>

        {/* Message */}
        <div className="px-6 py-6 text-center">
          <p className="text-[13.5px] leading-relaxed text-luxury-ink">
            {message}
          </p>

          <button
            type="button"
            onClick={onClose}
            className="mt-6 w-full py-3 bg-luxury-ink text-white text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-[#222222] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorModalBlack;
