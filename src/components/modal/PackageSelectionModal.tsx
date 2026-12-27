import React, { useState } from "react";
import { Check, X } from "lucide-react";

interface PackageSelectionModalProps {
  open: boolean;
  onClose: () => void;
  availableSlots: number[]; // Slots user can select
  onSelectPackage: (amount: number) => void;
  isLoading?: boolean;
}

// All possible package slots
const ALL_SLOTS = [8500, 30000, 50000, 100000, 200000, 300000, 500000, 1000000];

const PackageSelectionModal: React.FC<PackageSelectionModalProps> = ({
  open,
  onClose,
  availableSlots,
  onSelectPackage,
  isLoading = false,
}) => {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);

  if (!open) return null;

  const handleConfirm = () => {
    if (selectedAmount !== null) {
      onSelectPackage(selectedAmount);
    }
  };

  const formatAmount = (amount: number) => {
    return amount.toLocaleString();
  };

  const isSlotAvailable = (amount: number) => {
    return availableSlots.includes(amount);
  };

  return (
    <div
      className="fixed inset-0 bg-black/45 backdrop-blur-xs flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="select-package-title"
    >
      <div className="bg-white border border-luxury-border w-full max-w-[420px] shadow-[0_24px_70px_rgba(0,0,0,0.22)]">
        {/* Editorial Header */}
        <div className="relative px-6 pt-7 pb-5 text-center border-b border-luxury-border">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            disabled={isLoading}
            className="absolute top-5 right-5 p-1.5 text-luxury-muted hover:text-luxury-ink transition-colors cursor-pointer disabled:opacity-40"
          >
            <X className="w-4 h-4" strokeWidth={1.3} />
          </button>

          <p className="text-[10px] tracking-[0.24em] uppercase text-luxury-muted mb-1.5">
            Atelier Tier
          </p>
          <h2
            id="select-package-title"
            className="text-[22px] font-light tracking-[0.06em] uppercase text-luxury-ink"
          >
            Select Package
          </h2>
          <p className="text-[12px] text-luxury-muted mt-1.5">
            Choose an available allocation to begin your curation
          </p>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Package Grid */}
          <div className="grid grid-cols-2 gap-2.5 mb-6">
            {ALL_SLOTS.map((amount) => {
              const isAvailable = isSlotAvailable(amount);
              const isSelected = selectedAmount === amount;

              return (
                <button
                  key={amount}
                  type="button"
                  onClick={() => isAvailable && setSelectedAmount(amount)}
                  disabled={!isAvailable}
                  className={`relative py-4 px-3 border text-center transition-all duration-200 ${
                    isSelected
                      ? "bg-luxury-ink text-white border-luxury-ink cursor-pointer"
                      : isAvailable
                        ? "bg-white text-luxury-ink border-luxury-border hover:border-luxury-ink hover:bg-[#FAFAFA] cursor-pointer"
                        : "bg-[#F7F7F7] text-luxury-muted/55 border-luxury-border/70 cursor-not-allowed"
                  }`}
                >
                  {isSelected && (
                    <span className="absolute top-2 right-2 text-white">
                      <Check className="w-3.5 h-3.5" strokeWidth={1.8} />
                    </span>
                  )}

                  <div className="text-[16px] font-normal tracking-[0.03em]">
                    ৳{formatAmount(amount)}
                  </div>

                  <div
                    className={`text-[9px] tracking-[0.16em] uppercase mt-1 ${
                      isSelected
                        ? "text-white/75"
                        : isAvailable
                          ? "text-luxury-muted"
                          : "text-luxury-muted/55"
                    }`}
                  >
                    {isSelected
                      ? "Selected"
                      : isAvailable
                        ? "Available"
                        : "Unavailable"}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Summary */}
          <div className="flex items-center justify-between text-[11px] py-3 px-3.5 mb-5 bg-[#FAFAFA] border border-luxury-border">
            <span className="tracking-[0.14em] uppercase text-luxury-muted">
              Selected Tier
            </span>
            <span className="font-medium tracking-[0.03em] text-luxury-ink">
              {selectedAmount !== null ? `৳${formatAmount(selectedAmount)}` : "—"}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="py-3 px-4 border border-luxury-border bg-white text-luxury-ink text-[11px] tracking-[0.2em] uppercase font-medium hover:border-luxury-ink transition-colors cursor-pointer disabled:opacity-40"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={selectedAmount === null || isLoading}
              className={`py-3 px-4 text-[11px] tracking-[0.2em] uppercase font-medium transition-colors ${
                selectedAmount === null || isLoading
                  ? "bg-luxury-border text-luxury-muted cursor-not-allowed"
                  : "bg-luxury-ink text-white hover:bg-[#222222] cursor-pointer"
              }`}
            >
              {isLoading ? "Processing..." : "Confirm"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageSelectionModal;
