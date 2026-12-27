import {
  useGetHistoryQuery,
  useGetSingleWithdrawHistoryQuery,
} from "@/store/api/withdraw/withdrawApi";
import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Check, Inbox } from "lucide-react";

type HistoryType = "withdraw" | "other";

interface HistoryItem {
  _id: string;
  userId: string;
  historyType: "checkIn" | "withdraw" | "recharge";
  amount: number;
  notes?: string;
  time: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

const History = () => {
  const [activeTab, setActiveTab] = useState<HistoryType>("withdraw");
  const [subTab, setSubTab] = useState<"checkIn" | "recharge">("checkIn");

  const id = localStorage.getItem("mongodbId");
  const userId = id ? id : "";

  const singleWithdrawId = localStorage.getItem("userId");
  const singleWithdrawUserId = singleWithdrawId
    ? parseInt(singleWithdrawId, 10)
    : 0;

  const {
    data: withdrawData,
    isLoading: withdrawLoading,
    error: withdrawError,
  } = useGetSingleWithdrawHistoryQuery(
    { userId: singleWithdrawUserId },
    { skip: activeTab !== "withdraw" || !singleWithdrawUserId }
  );

  const {
    data: otherData,
    isLoading: otherLoading,
    error: otherError,
  } = useGetHistoryQuery(
    { userId, historyType: subTab },
    { skip: activeTab !== "other" }
  );

  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return "N/A";
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return "Invalid Date";
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "Invalid Date";
    }
  };

  const formatAmount = (amount: number | undefined) => {
    if (amount === undefined || amount === null || isNaN(amount))
      return "৳0.00";

    return amount.toLocaleString("en-US", {
      style: "currency",
      currency: "BDT",
      currencyDisplay: "symbol",
    });
  };

  const tabs: { label: string; value: HistoryType }[] = [
    { label: "Cash Out", value: "withdraw" },
    { label: "Boost & Cash In", value: "other" },
  ];

  const subTabs: { label: string; value: "checkIn" | "recharge" }[] = [
    { label: "Daily Boost", value: "checkIn" },
    { label: "Cash In", value: "recharge" },
  ];

  const isLoading = activeTab === "withdraw" ? withdrawLoading : otherLoading;
  const error = activeTab === "withdraw" ? withdrawError : otherError;
  const hasData =
    activeTab === "withdraw"
      ? withdrawData?.data && withdrawData.data.length > 0
      : otherData?.data && otherData.data.length > 0;

  return (
    <div className="max-w-[500px] mx-auto min-h-[82vh] bg-white text-luxury-ink pb-14">
      {/* Editorial Header */}
      <section className="px-6 pt-9 pb-6 text-center border-b border-luxury-border">
        <p className="text-[10px] tracking-[0.24em] uppercase text-luxury-muted mb-2">
          Account Ledger
        </p>
        <h1 className="text-[24px] leading-[1.2] tracking-[0.08em] font-light uppercase text-luxury-ink">
          Transaction History
        </h1>
      </section>

      {/* Main Hairline Tabs */}
      <div className="flex bg-white border-b border-luxury-border sticky top-16 z-20">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => setActiveTab(tab.value)}
              className={`flex-1 py-4 text-center text-[11px] tracking-[0.18em] uppercase transition-colors relative cursor-pointer ${
                isActive
                  ? "text-luxury-ink font-medium"
                  : "text-luxury-muted hover:text-luxury-ink"
              }`}
            >
              {tab.label}
              {isActive && (
                <div className="absolute bottom-0 left-0 w-full h-[1.5px] bg-luxury-ink" />
              )}
            </button>
          );
        })}
      </div>

      {/* Sub Tabs for Daily Boost & Cash In */}
      {activeTab === "other" && (
        <div className="flex gap-2 px-5 pt-5">
          {subTabs.map((tab) => {
            const isActive = subTab === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setSubTab(tab.value)}
                className={`flex-1 py-2.5 text-[10px] tracking-[0.18em] uppercase border transition-colors cursor-pointer ${
                  isActive
                    ? "bg-luxury-ink text-white border-luxury-ink"
                    : "bg-white text-luxury-muted border-luxury-border hover:border-luxury-ink hover:text-luxury-ink"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Content */}
      <div className="px-5 pt-6">
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <div className="w-7 h-7 border border-luxury-border border-t-luxury-ink rounded-full animate-spin" />
            <p className="text-[10px] tracking-[0.2em] uppercase text-luxury-muted">
              Loading Ledger
            </p>
          </div>
        )}

        {!isLoading && !error && !hasData && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-14 h-14 border border-luxury-border bg-[#FAFAFA] flex items-center justify-center mb-4">
              <Inbox className="w-6 h-6 text-luxury-muted" strokeWidth={1.2} />
            </div>
            <p className="text-[12px] tracking-[0.16em] uppercase text-luxury-ink font-medium">
              No Transactions Found
            </p>
            <p className="text-[12px] text-luxury-muted max-w-[240px] mt-1.5 leading-relaxed">
              You haven&apos;t made any{" "}
              {activeTab === "withdraw"
                ? "cash out"
                : subTab === "checkIn"
                  ? "daily boost"
                  : "cash in"}{" "}
              transactions yet.
            </p>
          </div>
        )}

        {/* Withdraw History */}
        {!isLoading &&
          !error &&
          activeTab === "withdraw" &&
          withdrawData?.data &&
          withdrawData.data.length > 0 && (
            <div className="space-y-4">
              {withdrawData.data.map((item) => {
                const status = (item.transactionStatus || "Unknown").toUpperCase();
                const isApproved =
                  status === "APPROVED" || status === "COMPLETED";
                const isPending = status === "PENDING";

                return (
                  <article
                    key={item._id}
                    className="border border-luxury-border bg-white p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#F7F7F7] border border-luxury-border flex items-center justify-center shrink-0">
                          <ArrowUpRight
                            className="w-4 h-4 text-[#7A1F2B]"
                            strokeWidth={1.4}
                          />
                        </div>
                        <div>
                          <p className="text-[12px] tracking-[0.12em] uppercase text-luxury-ink font-medium">
                            Withdraw
                          </p>
                          <p className="text-[11px] text-luxury-muted mt-0.5">
                            {formatDate(item.applicationTime)}
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <p className="text-[14px] font-normal tracking-[0.02em] text-[#7A1F2B]">
                          -{formatAmount(item.withdrawalAmount || item.amount)}
                        </p>
                        <span
                          className={`inline-block mt-1 px-2 py-0.5 text-[9px] tracking-[0.16em] uppercase border ${
                            isApproved
                              ? "border-[#1F5E3B]/40 text-[#1F5E3B]"
                              : isPending
                                ? "border-luxury-ink/30 text-luxury-ink"
                                : "border-luxury-border text-luxury-muted"
                          }`}
                        >
                          {item.transactionStatus || "Unknown"}
                        </span>
                      </div>
                    </div>

                    {(item.bankName || item.processingTime || item.reviewRemark) && (
                      <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-luxury-border/70 text-[11.5px]">
                        {item.bankName && (
                          <div>
                            <p className="text-[9.5px] tracking-[0.14em] uppercase text-luxury-muted">
                              Bank Name
                            </p>
                            <p className="text-luxury-ink mt-0.5">
                              {item.bankName}
                            </p>
                          </div>
                        )}
                        {item.processingTime && (
                          <div>
                            <p className="text-[9.5px] tracking-[0.14em] uppercase text-luxury-muted">
                              Processed
                            </p>
                            <p className="text-luxury-ink mt-0.5">
                              {formatDate(item.processingTime)}
                            </p>
                          </div>
                        )}
                        {item.reviewRemark && (
                          <div className="col-span-2">
                            <p className="text-[9.5px] tracking-[0.14em] uppercase text-luxury-muted">
                              Review Remark
                            </p>
                            <p className="text-luxury-ink mt-0.5">
                              {item.reviewRemark}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

        {/* Check In & Recharge History */}
        {!isLoading &&
          !error &&
          activeTab === "other" &&
          otherData?.data &&
          otherData.data.length > 0 && (
            <div className="divide-y divide-luxury-border border-y border-luxury-border">
              {otherData.data.map((item: HistoryItem) => {
                const isCheckIn = item.historyType === "checkIn";

                return (
                  <div
                    key={item._id}
                    className="py-4 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 bg-[#F7F7F7] border border-luxury-border flex items-center justify-center shrink-0">
                        {isCheckIn ? (
                          <Check
                            className="w-4 h-4 text-luxury-ink"
                            strokeWidth={1.5}
                          />
                        ) : (
                          <ArrowDownLeft
                            className="w-4 h-4 text-[#1F5E3B]"
                            strokeWidth={1.5}
                          />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[12px] tracking-[0.06em] text-luxury-ink font-medium capitalize truncate">
                          {item?.notes ? item.notes : item.historyType}
                        </p>
                        <p className="text-[11px] text-luxury-muted mt-0.5">
                          {formatDate(item.time)}
                        </p>
                      </div>
                    </div>

                    <p
                      className={`text-[14px] font-normal tracking-[0.02em] shrink-0 ${
                        isCheckIn ? "text-luxury-ink" : "text-[#1F5E3B]"
                      }`}
                    >
                      +{formatAmount(item.amount)}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
      </div>
    </div>
  );
};

export default History;
