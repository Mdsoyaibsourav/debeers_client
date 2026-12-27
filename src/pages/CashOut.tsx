import { useState } from "react";
import {
  Wallet,
  CheckCircle2,
  Loader2,
  Building2,
  Smartphone,
  ChevronRight,
  AlertCircle,
} from "lucide-react";
import { useCreateWithdrawMutation } from "@/store/api/withdraw/withdrawApi";
import { useGetSingleUserQuery } from "@/store/api/user/userApi";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import ConfirmWithdrawPasswordModal from "@/components/modal/ConfirmWithdrawPasswordModal";
import bkashLogo from "@/assets/payment/bkash.png";
import nagadLogo from "@/assets/payment/nagad.png";
import rocketLogo from "@/assets/payment/rocket.png";
import upayLogo from "@/assets/payment/upay.png";

const CashOut = () => {
  const [amount, setAmount] = useState("");
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

  const navigate = useNavigate();

  const id = localStorage.getItem("userId");
  const currentUserId = id ? Number(id) : null;

  const {
    data: userData,
    isLoading: isLoadingUser,
    error: userError,
  } = useGetSingleUserQuery(currentUserId!, {
    skip: !currentUserId,
    refetchOnMountOrArgChange: true,
  });

  const [createWithdraw, { isLoading: isCreatingWithdraw }] =
    useCreateWithdrawMutation();

  const user = userData?.data;

  const handleConfirmWithPassword = async (password: string) => {
    if (!user) return;

    const withdrawAmount = Number(amount);

    try {
      const result = await createWithdraw({
        userId: user.userId,
        amount: withdrawAmount,
        withdrawPassword: password,
      }).unwrap();

      if (result.success) {
        toast.success(
          result.message || "Withdrawal request created successfully"
        );
        setAmount("");
        navigate("/index");
      } else {
        toast.error(result.message || "Failed to create withdrawal request");
      }
    } catch (error: any) {
      toast.error(
        error?.data?.message || "Failed to create withdrawal request"
      );
    }
  };

  if (isLoadingUser) {
    return (
      <div className="max-w-[500px] mx-auto bg-white min-h-[75vh] flex flex-col items-center justify-center gap-3">
        <Loader2
          className="h-6 w-6 animate-spin text-luxury-ink"
          strokeWidth={1.3}
        />
        <p className="text-[10px] tracking-[0.22em] uppercase text-luxury-muted">
          Loading Funds
        </p>
      </div>
    );
  }

  if (userError || !userData?.data) {
    return (
      <div className="max-w-[500px] mx-auto bg-white min-h-[75vh] flex items-center justify-center px-6">
        <div className="text-center max-w-[280px]">
          <AlertCircle
            className="w-6 h-6 text-[#7A1F2B] mx-auto mb-3"
            strokeWidth={1.3}
          />
          <p className="text-[13px] text-luxury-ink font-medium">
            Failed to load user data
          </p>
          <p className="text-[12px] text-luxury-muted mt-1.5">
            Please try again later.
          </p>
        </div>
      </div>
    );
  }

  const hasWithdrawalAddress =
    user.withdrawalAddressAndMethod !== null &&
    user.withdrawalAddressAndMethod !== undefined;

  const withdrawalMethod = user.withdrawalAddressAndMethod?.withdrawMethod;
  const isBankTransfer = withdrawalMethod === "BankTransfer";
  const isMobileBanking = withdrawalMethod === "MobileBanking";

  const displayName = isBankTransfer
    ? user.withdrawalAddressAndMethod?.bankName || ""
    : isMobileBanking
      ? user.withdrawalAddressAndMethod?.mobileBankingName || ""
      : "";

  const displayAccountNumber = isBankTransfer
    ? user.withdrawalAddressAndMethod?.bankAccountNumber?.toString() || ""
    : isMobileBanking
      ? user.withdrawalAddressAndMethod?.mobileBankingAccountNumber?.toString() ||
        ""
      : "";

  const maskAddress = (address: string) => {
    if (!address || address.length < 7) return address;
    const first = address.slice(0, 3);
    const last = address.slice(-4);
    const masked = "*".repeat(6);
    return `${first}${masked}${last}`;
  };

  const handleSellOutClick = () => {
    if (!hasWithdrawalAddress) {
      toast.error("Please set up your withdrawal address first");
      return;
    }

    const withdrawAmount = Number(amount);

    if (withdrawAmount > user.userBalance) {
      toast.error("Insufficient balance");
      return;
    }

    if (!user.withdrawPassword) {
      navigate("/withdraw-password");
      return;
    }

    setIsPasswordModalOpen(true);
  };

  const renderProviderIcon = () => {
    if (isMobileBanking) {
      const provider =
        user.withdrawalAddressAndMethod?.mobileBankingName?.toLowerCase();
      switch (provider) {
        case "bkash":
          return (
            <img
              src={bkashLogo}
              alt="bKash"
              className="h-8 w-8 object-contain"
            />
          );
        case "nagad":
          return (
            <img
              src={nagadLogo}
              alt="Nagad"
              className="h-8 w-8 object-contain"
            />
          );
        case "rocket":
          return (
            <img
              src={rocketLogo}
              alt="Rocket"
              className="h-8 w-8 object-contain"
            />
          );
        case "upay":
          return (
            <img
              src={upayLogo}
              alt="Upay"
              className="h-8 w-8 object-contain"
            />
          );
        default:
          return (
            <Smartphone
              className="w-5 h-5 text-luxury-ink"
              strokeWidth={1.3}
            />
          );
      }
    }
    return <Building2 className="w-5 h-5 text-luxury-ink" strokeWidth={1.3} />;
  };

  return (
    <div className="max-w-[500px] mx-auto min-h-[82vh] bg-white text-luxury-ink pb-14">
      {/* Editorial Balance Header */}
      <section className="px-6 pt-10 pb-8 bg-white border-b border-luxury-border text-center">
        <p className="text-[10px] tracking-[0.26em] uppercase text-luxury-muted mb-2">
          Available Funds
        </p>
        <p
          className="text-[36px] leading-none font-normal tracking-[0.04em] text-luxury-ink"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          ৳{Number(user.userBalance || 0).toLocaleString()}
        </p>
        <div className="inline-flex items-center gap-1.5 mt-4 text-[10px] tracking-[0.2em] uppercase text-luxury-muted">
          <Wallet className="w-3.5 h-3.5" strokeWidth={1.3} />
          Cash Out Request
        </div>
      </section>

      {/* Form Body */}
      <div className="px-6 pt-8 space-y-6">
        {/* Collection Address */}
        <div>
          <label className="block text-[10px] tracking-[0.18em] uppercase text-luxury-ink mb-2">
            Collection Address
          </label>
          <div
            onClick={() => !hasWithdrawalAddress && navigate("/bind-account")}
            role={!hasWithdrawalAddress ? "button" : undefined}
            tabIndex={!hasWithdrawalAddress ? 0 : undefined}
            className={`flex items-center justify-between p-4 border transition-colors ${
              hasWithdrawalAddress
                ? "bg-[#FAFAFA] border-luxury-ink/30"
                : "bg-white border-luxury-border hover:border-luxury-ink cursor-pointer"
            }`}
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 bg-white border border-luxury-border flex items-center justify-center shrink-0">
                {renderProviderIcon()}
              </div>
              <div className="min-w-0">
                <p className="text-[13px] tracking-[0.04em] font-medium text-luxury-ink truncate">
                  {hasWithdrawalAddress ? displayName : "Not Set"}
                </p>
                <p className="text-[11.5px] text-luxury-muted mt-0.5 truncate">
                  {hasWithdrawalAddress
                    ? maskAddress(displayAccountNumber)
                    : "Tap to bind your payout account"}
                </p>
              </div>
            </div>

            {hasWithdrawalAddress ? (
              <CheckCircle2
                className="w-5 h-5 text-[#1F5E3B] shrink-0"
                strokeWidth={1.4}
              />
            ) : (
              <ChevronRight
                className="w-4 h-4 text-luxury-muted shrink-0"
                strokeWidth={1.3}
              />
            )}
          </div>
        </div>

        {/* Cash Out Amount */}
        <div>
          <label
            htmlFor="amount"
            className="block text-[10px] tracking-[0.18em] uppercase text-luxury-ink mb-2"
          >
            Cash Out Amount
          </label>
          <div className="relative flex items-center bg-white border border-luxury-border focus-within:border-luxury-ink transition-colors">
            <span className="pl-4 pr-2 text-[15px] text-luxury-muted">৳</span>
            <input
              id="amount"
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              disabled={!hasWithdrawalAddress || isCreatingWithdraw}
              className="w-full bg-transparent pr-4 py-3.5 text-[16px] text-luxury-ink placeholder:text-luxury-muted/60 focus:outline-none disabled:opacity-50"
            />
          </div>
        </div>

        {/* Notes */}
        <div className="bg-[#FAFAFA] border border-luxury-border px-4 py-4 space-y-1.5">
          <p className="text-[10px] tracking-[0.18em] uppercase text-luxury-ink font-medium">
            Rules · Minimum Cash Out ৳500
          </p>
          <p className="text-[11.5px] text-luxury-muted leading-[1.65]">
            Please ensure your bound bank or wallet details are accurate. The
            platform is not responsible for transfers sent to incorrect account
            information.
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="button"
          onClick={handleSellOutClick}
          disabled={!hasWithdrawalAddress || isCreatingWithdraw}
          className="w-full py-3.5 bg-luxury-ink text-white text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-[#222222] transition-colors cursor-pointer disabled:bg-luxury-border disabled:text-luxury-muted disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isCreatingWithdraw ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
              Processing...
            </>
          ) : (
            "Cash Out"
          )}
        </button>
      </div>

      <ConfirmWithdrawPasswordModal
        isOpen={isPasswordModalOpen}
        onClose={() => setIsPasswordModalOpen(false)}
        onConfirm={handleConfirmWithPassword}
      />
    </div>
  );
};

export default CashOut;
