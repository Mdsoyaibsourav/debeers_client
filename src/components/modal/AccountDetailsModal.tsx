import React from "react";
import { X } from "lucide-react";

interface AccountDetails {
  name: string;
  userId: number;
  quantityOfOrders: number;
  userBalance: number;
  memberTotalRecharge: number;
  userType: string;
  dailyProfit: number;
  outOfBalance: number;
  completedOrdersCount: number;
  trialRoundBalance: number;
  level: number;
}

interface AccountDetailsModalProps {
  open: boolean;
  onClose: () => void;
  data: AccountDetails;
}

const AccountDetailsModal: React.FC<AccountDetailsModalProps> = ({
  open,
  onClose,
  data,
}) => {
  if (!open) return null;

  const formatMoney = (amount: number) =>
    Number(amount || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const hasInsufficient = data?.outOfBalance > 0 || data?.outOfBalance < 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-details-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/45 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-[400px] bg-white border border-luxury-border shadow-[0_24px_70px_rgba(0,0,0,0.22)]">
        {/* Header */}
        <div className="relative px-6 pt-7 pb-5 text-center border-b border-luxury-border">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account details"
            className="absolute top-4 right-4 p-1.5 text-luxury-muted hover:text-luxury-ink transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.3} />
          </button>

          <p className="text-[10px] tracking-[0.24em] uppercase text-luxury-muted mb-1">
            Member Summary
          </p>
          <h2
            id="account-details-title"
            className="text-[22px] font-light tracking-[0.06em] uppercase text-luxury-ink"
          >
            Account Details
          </h2>
        </div>

        {/* Tier Row */}
        <div className="px-6 py-4 bg-[#FAFAFA] border-b border-luxury-border flex items-center justify-between">
          <span className="text-[10px] tracking-[0.2em] uppercase text-luxury-muted">
            Membership Tier
          </span>
          <span
            className="text-[20px] font-normal tracking-[0.04em] text-luxury-ink"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Level {data.level}
          </span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 border-b border-luxury-border">
          <div className="p-5 border-r border-b border-luxury-border">
            <p className="text-[9.5px] tracking-[0.16em] uppercase text-luxury-muted mb-1.5">
              Available Balance
            </p>
            <p className="text-[15px] font-normal tracking-[0.02em] text-luxury-ink">
              ৳{formatMoney(data.userBalance)}
            </p>
          </div>

          <div className="p-5 border-b border-luxury-border">
            <p className="text-[9.5px] tracking-[0.16em] uppercase text-luxury-muted mb-1.5">
              Daily Profit
            </p>
            <p className="text-[15px] font-normal tracking-[0.02em] text-[#1F5E3B]">
              ৳{formatMoney(data?.dailyProfit)}
            </p>
          </div>

          <div className="p-5 border-r border-b border-luxury-border">
            <p className="text-[9.5px] tracking-[0.16em] uppercase text-luxury-muted mb-1.5">
              Insufficient Balance
            </p>
            <p
              className={`text-[15px] font-normal tracking-[0.02em] ${
                hasInsufficient ? "text-[#7A1F2B]" : "text-luxury-ink"
              }`}
            >
              ৳{Number(data?.outOfBalance || 0).toFixed(2)}
            </p>
          </div>

          <div className="p-5 border-b border-luxury-border">
            <p className="text-[9.5px] tracking-[0.16em] uppercase text-luxury-muted mb-1.5">
              Current Order
            </p>
            <p className="text-[15px] font-normal tracking-[0.02em] text-luxury-ink">
              {data?.completedOrdersCount || 0} / 25
            </p>
          </div>

          <div className="col-span-2 p-5 flex items-center justify-between">
            <p className="text-[9.5px] tracking-[0.16em] uppercase text-luxury-muted">
              Trial Amount
            </p>
            <p className="text-[15px] font-normal tracking-[0.02em] text-luxury-ink">
              ৳{formatMoney(data?.trialRoundBalance)}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-3.5 bg-luxury-ink text-white text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-[#222222] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountDetailsModal;
