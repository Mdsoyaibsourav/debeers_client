import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, AlertCircle } from "lucide-react";
import {
  useConfirmPurchaseOrderMutation,
  useGetPurchaseOrderQuery,
} from "@/store/api/user/userApi";
import { toast } from "sonner";
import SubmitOrderModal from "@/components/modal/SubmitOrderModal";

const Product: React.FC = () => {
  const navigate = useNavigate();
  const [userId, setUserId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleModalOpen = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  // Get userId from localStorage
  useEffect(() => {
    const storedUserId = localStorage.getItem("userId");
    if (storedUserId) {
      setUserId(Number(storedUserId));
    } else {
      navigate("/");
    }
  }, [navigate]);

  const {
    data: purchaseData,
    isLoading,
    isFetching,
    error,
  } = useGetPurchaseOrderQuery(userId!, {
    skip: !userId,
    refetchOnMountOrArgChange: true,
    refetchOnFocus: false,
    refetchOnReconnect: false,
  });

  const [confirmPurchase, { isLoading: isConfirming }] =
    useConfirmPurchaseOrderMutation();

  const product = purchaseData?.data?.product;
  const orderNumber = purchaseData?.data?.orderNumber;

  const handleBack = () => {
    navigate("/task");
  };

  const handleSubmit = async () => {
    handleModalOpen();
    if (!userId || !product?.productId) return;

    try {
      const response = await confirmPurchase({
        userId,
        productId: product.productId,
      }).unwrap();
      if (response?.success === true) {
        if (response?.data?.success === false) {
          toast.error(response?.data?.message || "Operation failed", {
            description: "",
            duration: 5500,
          });
          return;
        }

        toast.success(response?.message || "Order confirmed successfully");
        navigate("/task");
      } else {
        toast.error(response?.message || "Failed to confirm order");
      }
    } catch (err) {
      console.error("Failed to confirm purchase:", err);
    }
  };

  const formatCurrency = (amount: number) => {
    return `৳${amount?.toLocaleString()}`;
  };

  const getOrderLabel = () => {
    if (!purchaseData?.data?.isAdminAssigned) {
      return "(Nova Order)";
    }

    if (
      purchaseData?.data?.mysteryboxMethod === "12x" &&
      purchaseData?.data?.mysteryboxAmount === "12x"
    ) {
      return "(Smart Felcon Order)";
    }

    if (
      purchaseData?.data?.outOfBalance > 0 &&
      purchaseData?.data?.mysteryboxMethod == "3x"
    ) {
      return "(Supreme Order)";
    }

    return "";
  };

  if (isLoading || isFetching) {
    return (
      <div className="max-w-[500px] mx-auto bg-white min-h-[80vh] flex items-center justify-center px-6">
        <div className="text-center">
          <div className="w-8 h-8 border border-luxury-border border-t-luxury-ink rounded-full animate-spin mx-auto" />
          <h3 className="mt-5 text-[12px] tracking-[0.22em] uppercase text-luxury-ink font-medium">
            Loading Creation
          </h3>
          <p className="text-[12px] text-luxury-muted mt-1.5">
            Preparing your curated selection...
          </p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-[500px] mx-auto bg-white min-h-[80vh] flex items-center justify-center px-6">
        <div className="text-center max-w-[300px]">
          <AlertCircle
            className="w-6 h-6 text-[#7A1F2B] mx-auto mb-3"
            strokeWidth={1.3}
          />
          <p className="text-[13px] text-luxury-ink mb-6 leading-relaxed">
            {purchaseData?.data?.message ||
              (error as any)?.data?.message ||
              "Unable to load product details."}
          </p>
          <button
            type="button"
            onClick={handleBack}
            className="px-8 py-3 bg-luxury-ink text-white text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-[#222222] transition-colors cursor-pointer"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const mysteryMethod = purchaseData?.data?.mysteryboxMethod;
  const mysteryBadge =
    mysteryMethod === "12x"
      ? "Flipbox"
      : mysteryMethod === "3x"
        ? "Smart Falcon"
        : "";

  const displayCommission =
    purchaseData?.data?.isAdminAssigned === true
      ? purchaseData?.data?.commission
      : purchaseData?.data?.product?.commission;

  const displaySalePrice =
    mysteryMethod === "12x" || mysteryMethod === "3x"
      ? purchaseData?.data?.commission + purchaseData?.data?.product?.price
      : purchaseData?.data?.product?.salePrice;

  return (
    <div className="max-w-[500px] mx-auto bg-white text-luxury-ink pb-28">
      {/* Sticky Sub-Header */}
      <div className="bg-white/95 backdrop-blur-md border-b border-luxury-border px-5 py-3.5 sticky top-16 z-20 flex items-center justify-between">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-2 text-luxury-ink hover:opacity-60 transition-opacity cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.4} />
          <span className="text-[10.5px] tracking-[0.18em] uppercase">
            Back
          </span>
        </button>

        {orderNumber ? (
          <span className="text-[10px] tracking-[0.18em] uppercase text-luxury-muted">
            Order #{orderNumber}
          </span>
        ) : (
          <span className="text-[10px] tracking-[0.18em] uppercase text-luxury-muted">
            Piece Details
          </span>
        )}
      </div>

      {/* Studio Product Image Frame */}
      <div className="w-full aspect-square bg-[#F7F7F7] flex items-center justify-center p-8 overflow-hidden">
        <img
          src={product.poster}
          alt={product.name}
          className="w-full h-full object-contain mix-blend-multiply"
          onError={(e) => {
            e.currentTarget.src =
              "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%23f7f7f7' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23999999' font-size='14'%3ENo Image%3C/text%3E%3C/svg%3E";
          }}
        />
      </div>

      {/* Product Information */}
      <div className="px-5 pt-6 pb-4 space-y-6">
        {/* Title & Status */}
        <div className="space-y-2.5 border-b border-luxury-border pb-5">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`px-2.5 py-0.5 text-[9.5px] tracking-[0.18em] uppercase border ${
                product.status === "Active"
                  ? "border-luxury-ink text-luxury-ink"
                  : "border-[#7A1F2B] text-[#7A1F2B]"
              }`}
            >
              {product.status}
            </span>
            {mysteryBadge && (
              <span className="px-2.5 py-0.5 text-[9.5px] tracking-[0.18em] uppercase bg-[#0B162C] text-white">
                {mysteryBadge}
              </span>
            )}
          </div>

          <h1
            className="text-[24px] leading-[1.25] font-normal text-luxury-ink"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {product.name}{" "}
            <span className="text-[13px] text-luxury-muted font-sans">
              {getOrderLabel()}
            </span>
          </h1>
        </div>

        {/* Pricing Table */}
        <div className="bg-[#FAFAFA] border border-luxury-border p-4 space-y-3">
          <div className="flex justify-between items-center text-[12.5px]">
            <span className="text-luxury-muted uppercase tracking-[0.12em] text-[10.5px]">
              Price
            </span>
            <span className="text-luxury-ink font-normal tracking-[0.02em]">
              {formatCurrency(product.price)}
            </span>
          </div>

          <div className="flex justify-between items-center text-[12.5px]">
            <span className="text-luxury-muted uppercase tracking-[0.12em] text-[10.5px]">
              Commission
            </span>
            <span className="text-[#1F5E3B] font-medium tracking-[0.02em]">
              +{formatCurrency(displayCommission)}
            </span>
          </div>

          <div className="border-t border-luxury-border pt-3 flex justify-between items-center">
            <span className="text-luxury-ink uppercase tracking-[0.16em] text-[11px] font-medium">
              Sale Price
            </span>
            <span className="text-[20px] font-normal tracking-[0.02em] text-luxury-ink">
              {formatCurrency(displaySalePrice)}
            </span>
          </div>
        </div>

        {/* Description */}
        {product.introduction && (
          <div className="space-y-2 pt-1">
            <h2 className="text-[10.5px] tracking-[0.2em] uppercase text-luxury-ink font-medium">
              Description
            </h2>
            <p className="text-[13px] text-luxury-muted leading-[1.7]">
              {product.introduction}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Sticky Action Bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[500px] bg-white/95 backdrop-blur-md border-t border-luxury-border px-4 py-3 z-30">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#F7F7F7] border border-luxury-border px-3 py-2 flex flex-col items-center justify-center text-center">
            <span className="text-[9px] tracking-[0.18em] uppercase text-luxury-muted">
              {mysteryMethod === "12x"
                ? "Profit · 12x"
                : mysteryMethod === "cash"
                  ? "Profit · Cash"
                  : mysteryMethod === "3x"
                    ? "Profit · 3x"
                    : "Earn Profit"}
            </span>
            <span className="text-[14px] font-medium text-[#1F5E3B] tracking-[0.02em]">
              {formatCurrency(purchaseData?.data?.commission)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleModalOpen}
            disabled={isConfirming}
            className={`py-3 px-4 text-[11px] tracking-[0.2em] uppercase font-medium transition-colors ${
              isConfirming
                ? "bg-luxury-border text-luxury-muted cursor-not-allowed"
                : "bg-luxury-ink text-white hover:bg-[#222222] cursor-pointer"
            }`}
          >
            {isConfirming ? "Submitting..." : "Submit Order"}
          </button>
        </div>
      </div>

      <SubmitOrderModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSubmit={handleSubmit}
        isConfirming={isConfirming}
      />
    </div>
  );
};

export default Product;
