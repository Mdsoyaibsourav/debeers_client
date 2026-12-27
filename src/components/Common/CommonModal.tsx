import React from "react";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const CommonModal = ({ isOpen, onClose, title, children }: ModalProps) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/45 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white border border-luxury-border shadow-[0_24px_70px_rgba(0,0,0,0.22)] w-full max-w-[440px] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-luxury-border">
          <h3 className="text-[14px] tracking-[0.14em] uppercase font-normal text-luxury-ink">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 text-luxury-muted hover:text-luxury-ink transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.3} />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-6 max-h-[65vh] overflow-y-auto text-[13px] text-luxury-muted leading-relaxed">
          {children}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-luxury-border flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-7 py-2.5 bg-luxury-ink text-white text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#222222] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommonModal;
