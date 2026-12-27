import React, { useState, useEffect, useRef, useCallback } from "react";
import { TbCurrencyTaka } from "react-icons/tb";
import { Clock, X } from "lucide-react";
import { useGetSpinStatusQuery, usePerformSpinMutation } from "@/store/api/user/userApi";

import ac from "@/assets/spinner/ac.jpg";
import fridge from "@/assets/spinner/fridge.jpg";
import mobile from "@/assets/spinner/mobile.jpg";
import tv from "@/assets/spinner/tv.png";

interface SpinWheelModalProps {
    open: boolean;
    onClose: () => void;
    userId: number;
}

const prizes = [
    { type: "product", value: "TV", icon: "📺", image: tv, colors: ["#dc2626", "#ef4444"] },
    { type: "money", value: 10, icon: "💵", image: null, colors: ["#059669", "#10b981"] },
    { type: "product", value: "AC", icon: "❄️", image: ac, colors: ["#0284c7", "#38bdf8"] },
    { type: "money", value: 20, icon: "💵", image: null, colors: ["#d97706", "#f59e0b"] },
    { type: "product", value: "Fridge", icon: "🧊", image: fridge, colors: ["#7c3aed", "#a855f7"] },
    { type: "money", value: 30, icon: "💵", image: null, colors: ["#be185d", "#ec4899"] },
    { type: "product", value: "Mobile", icon: "📱", image: mobile, colors: ["#0891b2", "#06b6d4"] },
    { type: "money", value: 40, icon: "💵", image: null, colors: ["#16a34a", "#22c55e"] },
    { type: "money", value: 50, icon: "💵", image: null, colors: ["#b45309", "#f97316"] },
    { type: "money", value: 60, icon: "💵", image: null, colors: ["#6d28d9", "#8b5cf6"] },
];

const WHEEL_SIZE = 300;
const CX = WHEEL_SIZE / 2;
const CY = WHEEL_SIZE / 2;
const RADIUS = 148;
const SEG_ANGLE = (2 * Math.PI) / prizes.length;

function easeOut(t: number): number {
    return 1 - Math.pow(1 - t, 4);
}

const SpinWheelModal: React.FC<SpinWheelModalProps> = ({ open, onClose, userId }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const rotationRef = useRef<number>(-Math.PI / 2);
    const animFrameRef = useRef<number>(0);
    const [isSpinning, setIsSpinning] = useState(false);
    const [result, setResult] = useState<{ value: number } | null>(null);
    const [showConfetti, setShowConfetti] = useState(false);

    const { data: spinStatusData, refetch: refetchSpinStatus } = useGetSpinStatusQuery(userId, {
        skip: !open || !userId,
    });
    const [performSpin, { isLoading: isClaiming }] = usePerformSpinMutation();
    const canSpin = spinStatusData?.data?.canSpin ?? false;

    const drawWheel = useCallback((rot: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Render at 2x for crisp labels on high-DPI mobile screens
        ctx.setTransform(2, 0, 0, 2, 0, 0);
        ctx.clearRect(0, 0, WHEEL_SIZE, WHEEL_SIZE);

        prizes.forEach((prize, i) => {
            const start = rot + i * SEG_ANGLE;
            const end = start + SEG_ANGLE;
            const isDark = i % 2 === 0;

            // Segment — alternating ink and warm ivory, matching the home page palette
            const grad = ctx.createRadialGradient(CX, CY, 20, CX, CY, RADIUS);
            if (isDark) {
                grad.addColorStop(0, "#2A2A2A");
                grad.addColorStop(1, "#111111");
            } else {
                grad.addColorStop(0, "#FAF8F4");
                grad.addColorStop(1, "#ECE6DA");
            }
            ctx.beginPath();
            ctx.moveTo(CX, CY);
            ctx.arc(CX, CY, RADIUS, start, end);
            ctx.closePath();
            ctx.fillStyle = grad;
            ctx.fill();

            // Champagne divider lines
            ctx.beginPath();
            ctx.moveTo(CX, CY);
            ctx.lineTo(
                CX + RADIUS * Math.cos(start),
                CY + RADIUS * Math.sin(start)
            );
            ctx.strokeStyle = "rgba(168, 139, 91, 0.45)";
            ctx.lineWidth = 1;
            ctx.stroke();

            // Label
            ctx.save();
            ctx.translate(CX, CY);
            ctx.rotate(start + SEG_ANGLE / 2);

            ctx.textAlign = "right";
            ctx.textBaseline = "middle";
            ctx.fillStyle = isDark ? "#F7F3EC" : "#111111";
            ctx.font = prize.type === "money"
                ? '500 16px "Cormorant Garamond", Georgia, serif'
                : '500 10px "Jost", sans-serif';
            const label = prize.type === "money"
                ? "৳" + prize.value
                : (prize.value as string).toUpperCase();
            ctx.fillText(label, RADIUS - 14, 0);
            ctx.restore();
        });

        // Outer border
        ctx.beginPath();
        ctx.arc(CX, CY, RADIUS - 1, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(168, 139, 91, 0.65)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Center medallion
        ctx.beginPath();
        ctx.arc(CX, CY, 30, 0, Math.PI * 2);
        ctx.fillStyle = "#111111";
        ctx.fill();
        ctx.strokeStyle = "#D7BE8E";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.font = '18px "Cormorant Garamond", Georgia, serif';
        ctx.fillStyle = "#D7BE8E";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("✦", CX, CY);
    }, []);

    useEffect(() => {
        if (open) drawWheel(rotationRef.current);
    }, [open, drawWheel]);

    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape" && open) onClose();
        };
        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, [open, onClose]);

    const spinWheel = async () => {
        if (isSpinning || !canSpin || isClaiming) return;
        setIsSpinning(true);
        setResult(null);
        setShowConfetti(false);

        try {
            const moneyPrizes = prizes
                .map((p, i) => ({ ...p, i }))
                .filter((p) => p.type === "money");
            const won = moneyPrizes[Math.floor(Math.random() * moneyPrizes.length)];

            await performSpin({ userId, amount: won.value as number }).unwrap();

            const startRot = rotationRef.current;
            const extraSpins = (10 + Math.floor(Math.random() * 4)) * Math.PI * 2;
            const targetAngle = -Math.PI / 2 - (won.i * SEG_ANGLE + SEG_ANGLE / 2);
            const normalised = ((targetAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
            const currentNorm = ((startRot % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
            let delta = normalised - currentNorm;
            if (delta < 0) delta += Math.PI * 2;
            const totalAngle = extraSpins + delta;

            const duration = 7000;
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
                    setShowConfetti(true);
                    refetchSpinStatus();
                }
            };
            animFrameRef.current = requestAnimationFrame(animate);
        } catch (err) {
            console.error(err);
            const apiMessage =
                typeof err === "object" && err !== null && "data" in err
                    ? (err as { data?: { message?: string } }).data?.message
                    : undefined;
            alert(apiMessage || "Failed to spin. Please try again.");
            setIsSpinning(false);
        }
    };

    useEffect(() => {
        return () => cancelAnimationFrame(animFrameRef.current);
    }, []);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="spin-wheel-title"
        >
            <div className="absolute inset-0 bg-black/45 backdrop-blur-xs" />

            <div className="relative w-full max-w-[400px] max-h-[calc(100dvh-24px)] sm:max-h-[calc(100vh-32px)] overflow-y-auto overflow-x-hidden overscroll-contain bg-white border border-luxury-border shadow-[0_24px_70px_rgba(0,0,0,0.22)]">
                {/* === Header === */}
                <div className="relative px-5 sm:px-6 pt-6 sm:pt-7 pb-4 sm:pb-5 text-center border-b border-luxury-border">
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close lucky spin"
                        className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 text-luxury-muted hover:text-luxury-ink transition-colors cursor-pointer"
                    >
                        <X className="w-4 h-4" strokeWidth={1.3} />
                    </button>

                    <p className="text-[9.5px] sm:text-[10px] tracking-[0.24em] uppercase text-luxury-muted mb-1">
                        Daily Reward
                    </p>
                    <h2
                        id="spin-wheel-title"
                        className="text-[20px] sm:text-[22px] font-light tracking-[0.06em] uppercase text-luxury-ink"
                    >
                        Lucky Spin
                    </h2>
                    <p className="text-[10.5px] sm:text-[11px] text-luxury-muted mt-1.5">
                        Spin once every 24 hours — free!
                    </p>
                </div>

                {/* === Body === */}
                <div className="px-4 sm:px-6 pt-5 sm:pt-6 pb-5 sm:pb-6">
                    {/* Prize preview strip */}
                    <div
                        className="flex gap-2 overflow-x-auto pb-2 mb-5 sm:mb-6"
                        style={{ scrollbarWidth: "none" }}
                    >
                        {prizes.map((p, i) => (
                            <div
                                key={i}
                                className="flex-shrink-0 flex flex-col items-center justify-center gap-1 px-3 py-2 border border-luxury-border bg-[#FAFAFA]"
                                style={{ minWidth: 60 }}
                            >
                                {p.image ? (
                                    <img
                                        src={p.image}
                                        alt={p.value as string}
                                        className="w-8 h-8 object-contain"
                                    />
                                ) : (
                                    <span
                                        className="text-[16px] leading-8 text-[#8A6D3B]"
                                        style={{ fontFamily: "var(--font-serif)" }}
                                    >
                                        ৳
                                    </span>
                                )}
                                <span className="text-[10px] tracking-[0.06em] uppercase text-luxury-ink font-medium">
                                    {p.type === "money" ? <>৳{p.value}</> : p.value as string}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Wheel — scales fluidly with the viewport */}
                    <div className="relative mx-auto mb-6 w-full max-w-[280px] sm:max-w-[300px] aspect-square">
                        {/* Subtle frame */}
                        <div
                            className="absolute rounded-full border border-luxury-border bg-[#FAFAFA]"
                            style={{ inset: "-3.5%", zIndex: 0 }}
                        />
                        <div
                            className="absolute rounded-full border border-[#D7BE8E]/60 bg-white"
                            style={{ inset: "-1.7%", zIndex: 1 }}
                        />

                        {/* Canvas */}
                        <div className="absolute inset-0 rounded-full overflow-hidden" style={{ zIndex: 2 }}>
                            <canvas
                                ref={canvasRef}
                                width={WHEEL_SIZE * 2}
                                height={WHEEL_SIZE * 2}
                                className="w-full h-full"
                            />
                        </div>

                        {/* Pointer */}
                        <div className="absolute z-20 left-1/2 -translate-x-1/2" style={{ top: "-7%" }}>
                            <svg className="w-[20px] h-[26px] sm:w-[22px] sm:h-[28px]" viewBox="0 0 22 28">
                                <polygon points="11,28 0,0 22,0" fill="#111111" />
                                <polygon points="11,22 4,4 18,4" fill="#D7BE8E" />
                            </svg>
                        </div>
                    </div>

                    {/* Win result */}
                    {result && (
                        <div
                            className="text-center mb-4 px-5 py-4 border border-luxury-border bg-[#FAFAFA]"
                            style={{ animation: "popIn 0.4s cubic-bezier(0.34,1.56,0.64,1)" }}
                        >
                            <p className="text-[9.5px] tracking-[0.2em] uppercase text-luxury-muted mb-1">
                                You Won
                            </p>
                            <div className="flex items-center justify-center gap-1 text-[#1F5E3B]">
                                <span
                                    className="text-[28px] font-normal tracking-[0.02em]"
                                    style={{ fontFamily: "var(--font-serif)" }}
                                >
                                    +{result.value}
                                </span>
                                <TbCurrencyTaka className="w-5 h-5" strokeWidth={1.5} />
                            </div>
                            <p className="text-[11px] text-luxury-muted mt-1">
                                Added to your balance instantly!
                            </p>
                        </div>
                    )}

                    {/* Cant spin message */}
                    {!canSpin && !isSpinning && (
                        <div className="flex items-center justify-center gap-2 py-3 px-3 sm:px-4 mb-4 border border-luxury-border bg-[#FAFAFA] text-[10.5px] sm:text-[11px] text-luxury-muted text-center">
                            <Clock className="w-3.5 h-3.5 shrink-0" strokeWidth={1.3} />
                            <span>Come back in 24 hours for your next spin</span>
                        </div>
                    )}

                    {/* Spin button */}
                    <button
                        type="button"
                        onClick={spinWheel}
                        disabled={!canSpin || isSpinning || isClaiming}
                        className="w-full py-3.5 bg-luxury-ink text-white text-[10px] sm:text-[11px] tracking-[0.16em] sm:tracking-[0.22em] uppercase font-medium hover:bg-[#222222] active:scale-[0.99] transition-all cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                    >
                        {isSpinning ? (
                            "Spinning…"
                        ) : result ? (
                            "Spun — Come back tomorrow"
                        ) : (
                            "Spin Now — Free!"
                        )}
                    </button>

                    {!isSpinning && !result && (
                        <p className="text-center text-[10px] tracking-[0.06em] text-luxury-muted mt-2.5">
                            Win up to ৳60 or a prize!
                        </p>
                    )}

                    <button
                        type="button"
                        onClick={onClose}
                        className="w-full py-3 mt-3 border border-luxury-border bg-white text-luxury-ink text-[10px] sm:text-[11px] tracking-[0.18em] sm:tracking-[0.2em] uppercase font-medium hover:border-luxury-ink transition-colors cursor-pointer"
                    >
                        Cancel
                    </button>
                </div>

                {/* Confetti */}
                {showConfetti && (
                    <div className="absolute inset-0 pointer-events-none overflow-hidden z-30">
                        {Array.from({ length: 40 }).map((_, i) => (
                            <div
                                key={i}
                                className="absolute rounded-[1px]"
                                style={{
                                    top: -10,
                                    left: Math.random() * 100 + "%",
                                    width: 4 + Math.random() * 4,
                                    height: 6 + Math.random() * 6,
                                    background: ["#D7BE8E", "#111111", "#8A6D3B", "#C9C2B6", "#1F5E3B", "#EDE7DC"][Math.floor(Math.random() * 6)],
                                    animation: `fall ${0.8 + Math.random() * 0.6}s ease-in ${Math.random() * 0.8}s forwards`,
                                }}
                            />
                        ))}
                    </div>
                )}
            </div>

            <style>{`
                @keyframes popIn {
                    from { transform: scale(0.6); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                @keyframes fall {
                    to { transform: translateY(800px) rotate(720deg); opacity: 0; }
                }
            `}</style>
        </div>
    );
};

export default SpinWheelModal;