import { useGetSingleUserQuery, useClaimCheckInRewardMutation } from "@/store/api/user/userApi";
import { Check, Gem, Lock, CalendarCheck } from "lucide-react";
import { toast } from "sonner";

// Define reward structure with required amount (numeric) and day number
const rewards = [
  { day: "Day 1", amount: "৳500", numericAmount: 300, dayNum: 1 },
  { day: "Day 2", amount: "৳700", numericAmount: 500, dayNum: 2 },
  { day: "Day 3", amount: "৳1,200", numericAmount: 700, dayNum: 3 },
  { day: "Day 4", amount: "৳1,800", numericAmount: 900, dayNum: 4 },
  { day: "Day 5", amount: "৳2,500", numericAmount: 1100, dayNum: 5 },
  { day: "Day 6", amount: "৳4,000", numericAmount: 1300, dayNum: 6 },
  { day: "Day 7", amount: "৳2,000", numericAmount: 2000, dayNum: 7 },
];

export default function CheckIn() {
  const id = localStorage.getItem("userId");
  const userId = id ? parseInt(id) : 0;

  const { data: userData, isLoading } = useGetSingleUserQuery(userId, {
    skip: !userId,
    refetchOnMountOrArgChange: true,
  });

  const [claimReward, { isLoading: isClaiming }] = useClaimCheckInRewardMutation();

  const orderCount = userData?.data?.orderCountForCheckIn ?? 0;
  const totalCheckIns = userData?.data?.dailyCheckInReward?.totalCheckIns ?? 0;

  // Check if user has completed 41 orders to unlock the check-in feature
  const hasCompletedRequiredOrders = orderCount >= 41;
  const progressPct = Math.min(100, Math.round((totalCheckIns / 7) * 100));

  const handleClaim = async (dayNum: number, amount: number) => {
    if (isClaiming) return;

    try {
      const response = await claimReward({
        userId,
        checkInAmount: amount,
      }).unwrap();

      toast.success(response?.message || "Daily Boost reward added successfully");
      console.log(`Claimed day ${dayNum} → ৳${amount}`);
    } catch (err: any) {
      console.error("Claim failed:", err);
      const errorMessage = err?.data?.message || "Failed to claim reward";
      toast.error(errorMessage);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-[500px] mx-auto bg-white min-h-[75vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-7 h-7 border border-luxury-border border-t-luxury-ink rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-[10.5px] tracking-[0.22em] uppercase text-luxury-muted">
            Loading Daily Boost
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[500px] mx-auto min-h-screen bg-white text-luxury-ink pb-14">
      {/* Editorial Header */}
      <section className="px-6 pt-10 pb-8 text-center bg-white border-b border-luxury-border">
        <p className="text-[10px] tracking-[0.26em] uppercase text-luxury-muted mb-2.5">
          Member Privilege
        </p>
        <h1
          className="text-[28px] leading-[1.15] tracking-[0.06em] font-normal uppercase text-luxury-ink"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Daily Boost
        </h1>
        <p className="text-[12.5px] text-luxury-muted mt-3 max-w-[280px] mx-auto leading-relaxed">
          Claim your curated reward each day and complete the seven-day streak.
        </p>
      </section>

      {/* Progress Strip */}
      <section className="px-5 py-5 bg-[#FAFAFA] border-b border-luxury-border">
        <div className="flex items-end justify-between mb-2.5">
          <div>
            <span className="text-[9.5px] tracking-[0.2em] uppercase text-luxury-muted block">
              Streak Progress
            </span>
            <span className="text-[20px] font-light tracking-[0.04em] text-luxury-ink">
              {totalCheckIns}{" "}
              <span className="text-[13px] text-luxury-muted">/ 7 Days</span>
            </span>
          </div>

          <div className="flex items-center gap-2 text-luxury-ink">
            <CalendarCheck className="w-4 h-4 text-luxury-muted" strokeWidth={1.3} />
            <span className="text-[10px] tracking-[0.16em] uppercase text-luxury-muted">
              {hasCompletedRequiredOrders ? "Unlocked" : `${orderCount}/41 Orders`}
            </span>
          </div>
        </div>

        <div className="w-full h-[2px] bg-luxury-border overflow-hidden">
          <div
            className="h-full bg-luxury-ink transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </section>

      {/* Rewards Section */}
      <section className="px-5 pt-7">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[13px] tracking-[0.12em] uppercase font-normal text-luxury-ink">
            Daily Rewards
          </h2>
          <span className="text-[10px] tracking-[0.16em] uppercase text-luxury-muted">
            7 Days
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {rewards.map((item) => {
            const isClaimed = item.dayNum <= totalCheckIns;
            const isUnlocked =
              hasCompletedRequiredOrders && item.dayNum === totalCheckIns + 1;
            const isLocked = item.dayNum > totalCheckIns + 1;
            const isFinalDay = item.dayNum === 7;

            return (
              <div key={item.dayNum} className={isFinalDay ? "col-span-2" : ""}>
                <RewardItem
                  {...item}
                  isClaimed={isClaimed}
                  isUnlocked={isUnlocked}
                  isLocked={isLocked}
                  hasCompletedRequiredOrders={hasCompletedRequiredOrders}
                  onClaim={() => handleClaim(item.dayNum, item.numericAmount)}
                  isClaiming={isClaiming}
                />
              </div>
            );
          })}
        </div>

        {/* Unlock Requirement Notice */}
        {!hasCompletedRequiredOrders && (
          <div className="mt-6 px-5 py-4 bg-[#FAFAFA] border border-luxury-border text-center">
            <p className="text-[10px] tracking-[0.18em] uppercase text-luxury-muted mb-1">
              Requirement
            </p>
            <p className="text-[12px] text-luxury-ink leading-relaxed">
              Complete <span className="font-medium">41 orders</span> to unlock the
              full Daily Boost streak. Current progress:{" "}
              <span className="font-medium">{orderCount}/41</span>.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

interface RewardItemProps {
  day: string;
  amount: string;
  numericAmount: number;
  dayNum: number;
  isClaimed?: boolean;
  isUnlocked?: boolean;
  isLocked?: boolean;
  hasCompletedRequiredOrders?: boolean;
  isClaiming?: boolean;
  onClaim: () => void;
}

function RewardItem({
  day,
  amount,
  isClaimed = false,
  isUnlocked = false,
  isLocked = false,
  hasCompletedRequiredOrders = false,
  isClaiming = false,
  onClaim,
}: RewardItemProps) {
  const handleClick = () => {
    if (isClaimed || isClaiming) return;

    if (!isUnlocked) {
      if (!hasCompletedRequiredOrders) {
        toast.info("Complete 41 orders to unlock check-in rewards");
      } else if (isLocked) {
        toast.info("Complete previous days first");
      }
      return;
    }

    onClaim();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isClaimed || isClaiming || !isUnlocked}
      className={`group relative w-full h-full flex flex-col items-center justify-center px-4 py-6 border text-center transition-all duration-200 ${
        isClaimed
          ? "bg-[#FAFAFA] border-luxury-ink/30 cursor-default"
          : isUnlocked
            ? "bg-white border-luxury-ink hover:bg-luxury-ink hover:text-white cursor-pointer"
            : "bg-[#F7F7F7] border-luxury-border/80 cursor-not-allowed"
      }`}
    >
      {/* Top Status Icon */}
      <div
        className={`w-10 h-10 rounded-full border flex items-center justify-center mb-3 transition-colors ${
          isClaimed
            ? "border-luxury-ink/30 bg-white text-luxury-ink"
            : isUnlocked
              ? "border-luxury-ink text-luxury-ink group-hover:border-white group-hover:text-white"
              : "border-luxury-border bg-white text-luxury-muted/70"
        }`}
      >
        {isClaimed ? (
          <Check className="w-4 h-4" strokeWidth={1.6} />
        ) : isUnlocked ? (
          <Gem className="w-4 h-4" strokeWidth={1.3} />
        ) : (
          <Lock className="w-3.5 h-3.5" strokeWidth={1.3} />
        )}
      </div>

      {/* Day Label */}
      <span
        className={`text-[10px] tracking-[0.2em] uppercase transition-colors ${
          isClaimed
            ? "text-luxury-muted"
            : isUnlocked
              ? "text-luxury-muted group-hover:text-white/75"
              : "text-luxury-muted/70"
        }`}
      >
        {day}
      </span>

      {/* Reward Amount */}
      <span
        className={`mt-1 text-[20px] font-normal tracking-[0.03em] transition-colors ${
          isClaimed
            ? "text-luxury-ink"
            : isUnlocked
              ? "text-luxury-ink group-hover:text-white"
              : "text-luxury-muted/70"
        }`}
        style={{ fontFamily: "var(--font-serif)" }}
      >
        {amount}
      </span>

      {/* Status Caption */}
      <span
        className={`mt-2 text-[9px] tracking-[0.2em] uppercase font-medium transition-colors ${
          isClaimed
            ? "text-[#1F5E3B]"
            : isUnlocked
              ? "text-luxury-ink group-hover:text-white border-b border-luxury-ink group-hover:border-white pb-0.5"
              : "text-luxury-muted/65"
        }`}
      >
        {isClaimed
          ? "Claimed"
          : isUnlocked
            ? isClaiming
              ? "Claiming..."
              : "Claim Reward"
            : "Locked"}
      </span>
    </button>
  );
}
