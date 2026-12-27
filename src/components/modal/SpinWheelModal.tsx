import React, { useState, useEffect, useRef, useCallback } from "react";
import { X } from "lucide-react";
import {
  useGetSpinStatusQuery,
  usePerformSpinMutation,
} from "@/store/api/user/userApi";
import { toast } from "sonner";

interface SpinWheelModalProps {
  open: boolean;
  onClose: () => void;
  userId: number;
}

const prizes = [
  { type: "product", value: "TV", bg: "#111111", text: "#FFFFFF" },
  { type: "money", value: 10, bg: "#F4F1EA", text: "#111111" },
  { type: "product", value: "AC", bg: "#262626", text: "#FFFFFF" },
  { type: "money", value: 20, bg: "#C9B795", text: "#111111" },
  { type: "product", value: "Fridge", bg: "#111111", text: "#FFFFFF" },
  { type: "money", value: 30, bg: "#F4F1EA", text: "#111111" },
  { type: "product", value: "Mobile", bg: "#262626", text: "#FFFFFF" },
  { type: "money", value: 40, bg: "#C9B795", text: "#111111" },
  { type: "money", value: 50, bg: "#111111", text: "#FFFFFF" },
  { type: "money", value: 60, bg: "#F4F1EA", text: "#111111" },
];

const WHEEL_SIZE = 280;
const CX = WHEEL_SIZE / 2;
const CY = WHEEL_SIZE / 2;
const RADIUS = 136;
const SEG_ANGLE = (2 * Math.PI) / prizes.length;

function easeOut(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

const SpinWheelModal: React.FC<SpinWheelModalProps> = ({
  open,
  onClose,
  userId,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotationRef = useRef<number>(-Math.PI / 2);
  const animFrameRef = useRef<number>(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<{ value: number } | null>(null);

  const { data: spinStatusData, refetch: refetchSpinStatus } =
    useGetSpinStatusQuery(userId, {
      skip: !open || !userId,
    });
  const [performSpin, { isLoading: isClaiming }] = usePerformSpinMutation();
  const canSpin = spinStatusData?.data?.canSpin ?? false;

  const drawWheel = useCallback((rot: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, WHEEL_SIZE, WHEEL_SIZE);

    prizes.forEach((prize, i) => {
      const start = rot + i * SEG_ANGLE;
      const end = start + SEG_ANGLE;

      // Segment fill
      ctx.beginPath();
      ctx.moveTo(CX, CY);
      ctx.arc(CX, CY, RADIUS, start, end);
      ctx.closePath();
      ctx.fillStyle = prize.bg;
      ctx.fill();

      // Hairline divider
      ctx.beginPath();
      ctx.moveTo(CX, CY);
      ctx.lineTo(
        CX + RADIUS * Math.cos(start),
        CY + RADIUS * Math.sin(start)
      );
      ctx.strokeStyle = "rgba(201,183,149,0.55)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Label
      ctx.save();
      ctx.translate(CX, CY);
      ctx.rotate(start + SEG_ANGLE / 2);
      ctx.font = "500 12px Jost, sans-serif";
      ctx.fillStyle = prize.text;
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      const label =
        prize.type === "money" ? `৳${prize.value}` : String(prize.value);
      ctx.fillText(label, RADIUS - 18, 0);
      ctx.restore();
    });

    // Outer hairline ring
    ctx.beginPath();
    ctx.arc(CX, CY, RADIUS - 1, 0, Math.PI * 2);
    ctx.strokeStyle = "#C9B795";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Inner decorative ring
    ctx.beginPath();
    ctx.arc(CX, CY, 34, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(201,183,149,0.45)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Center hub
    ctx.beginPath();
    ctx.arc(CX, CY, 26, 0, Math.PI * 2);
    ctx.fillStyle = "#111111";
    ctx.fill();
    ctx.strokeStyle = "#C9B795";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Minimal diamond emblem
    ctx.font = "14px Georgia, serif";
    ctx.fillStyle = "#C9B795";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("◆", CX, CY + 0.5);
  }, []);

  useEffect(() => {
    if (open) drawWheel(rotationRef.current);
  }, [open, drawWheel]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open && !isSpinning) onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [open, isSpinning, onClose]);

  const spinWheel = async () => {
    if (isSpinning || !canSpin || isClaiming) return;
    setIsSpinning(true);
    setResult(null);

    try {
      const moneyPrizes = prizes
        .map((p, i) => ({ ...p, i }))
        .filter((p) => p.type === "money");
      const won = moneyPrizes[Math.floor(Math.random() * moneyPrizes.length)];

      await performSpin({ userId, amount: won.value as number }).unwrap();

      const startRot = rotationRef.current;
      const extraSpins = (10 + Math.floor(Math.random() * 4)) * Math.PI * 2;
      const targetAngle = -Math.PI / 2 - (won.i * SEG_ANGLE + SEG_ANGLE / 2);
      const normalised =
        ((targetAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const currentNorm =
        ((startRot % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      let delta = normalised - currentNorm;
      if (delta < 0) delta += Math.PI * 2;
      const totalAngle = extraSpins + delta;

      const duration = 6500;
      const startTime = performance.now();

      const animate = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(elapsed / duration, 1);
        rotationRef.current = startRot + totalAngle * easeOut(t);
        drawWheel(rotationRef.current);

        if (t < 1) {
          animFrameRef.current = requestAnimationFrame(animate);
        } else {
          rotationRef.current = startRot + totalAngle;
          drawWheel(rotationRef.current);
          setIsSpinning(false);
          setResult({ value: won.value as number });
          toast.success(`৳${won.value} added to your balance`);
          refetchSpinStatus();
        }
      };
      animFrameRef.current = requestAnimationFrame(animate);
    } catch (err: any) {
      console.error(err);
      toast.error(err?.data?.message || "Failed to spin. Please try again.");
      setIsSpinning(false);
    }
  };

  useEffect(() => {
    return () => cancelAnimationFrame(animFrameRef.current);
  }, []);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lucky-spin-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/55 backdrop-blur-xs"
        onClick={() => !isSpinning && onClose()}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-[390px] bg-white border border-luxury-border shadow-[0_24px_70px_rgba(0,0,0,0.28)] overflow-hidden">
        {/* Header */}
        <div className="relative px-6 pt-7 pb-5 text-center bg-white border-b border-luxury-border text-luxury-ink">
          <button
            type="button"
            onClick={onClose}
            disabled={isSpinning}
            aria-label="Close lucky spin"
            className="absolute top-4 right-4 p-1.5 text-luxury-muted hover:text-luxury-ink transition-colors cursor-pointer disabled:opacity-40"
          >
            <X className="w-4 h-4" strokeWidth={1.3} />
          </button>

          <p className="text-[10px] tracking-[0.26em] uppercase text-luxury-muted mb-1">
            Daily Privilege
          </p>
          <h2
            id="lucky-spin-title"
            className="text-[24px] font-normal tracking-[0.06em] uppercase text-luxury-ink"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Lucky Spin
          </h2>
          <p className="text-[11.5px] text-luxury-muted mt-1">
            One complimentary spin every 24 hours
          </p>
        </div>

        {/* Body */}
        <div className="px-6 pt-7 pb-6">
          {/* Wheel Container */}
          <div
            className="relative mx-auto mb-6"
            style={{ width: WHEEL_SIZE, height: WHEEL_SIZE }}
          >
            {/* Pointer */}
            <div
              className="absolute z-20 left-1/2 -translate-x-1/2"
              style={{ top: -12 }}
            >
              <svg width="20" height="24" viewBox="0 0 20 24">
                <polygon
                  points="10,22 2,2 18,2"
                  fill="#111111"
                  stroke="#C9B795"
                  strokeWidth="1.2"
                />
              </svg>
            </div>

            <div className="w-full h-full rounded-full overflow-hidden shadow-[0_14px_34px_rgba(11,22,44,0.18)]">
              <canvas
                ref={canvasRef}
                width={WHEEL_SIZE}
                height={WHEEL_SIZE}
                className="w-full h-full"
              />
            </div>
          </div>

          {/* Result Banner */}
          {result && (
            <div className="mb-4 py-4 px-5 bg-[#FAFAFA] border border-[#C9B795] text-center">
              <p className="text-[9.5px] tracking-[0.22em] uppercase text-luxury-muted">
                Congratulations
              </p>
              <p
                className="text-[26px] text-luxury-ink mt-1"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                +৳{result.value}
              </p>
              <p className="text-[11px] text-luxury-muted mt-0.5">
                Added to your member balance
              </p>
            </div>
          )}

          {/* Cooldown Notice */}
          {!canSpin && !isSpinning && !result && (
            <div className="mb-4 py-3 px-4 bg-[#FAFAFA] border border-luxury-border text-center text-[11px] tracking-[0.06em] text-luxury-muted">
              Return in 24 hours for your next complimentary spin
            </div>
          )}

          {/* Actions */}
          <button
            type="button"
            onClick={spinWheel}
            disabled={!canSpin || isSpinning || isClaiming}
            className="w-full py-3.5 bg-luxury-ink text-white text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-[#222222] transition-colors cursor-pointer disabled:bg-luxury-border disabled:text-luxury-muted disabled:cursor-not-allowed"
          >
            {isSpinning
              ? "Spinning..."
              : result
                ? "Come Back Tomorrow"
                : "Spin Now"}
          </button>

          <button
            type="button"
            onClick={onClose}
            disabled={isSpinning}
            className="w-full py-3 mt-2 text-[10.5px] tracking-[0.2em] uppercase text-luxury-muted hover:text-luxury-ink transition-colors cursor-pointer disabled:opacity-40"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default SpinWheelModal;
