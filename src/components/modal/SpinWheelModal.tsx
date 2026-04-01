import React, { useState, useEffect, useRef, useCallback } from "react";
import { TbCurrencyTaka } from "react-icons/tb";
import { X } from "lucide-react";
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

        ctx.clearRect(0, 0, WHEEL_SIZE, WHEEL_SIZE);

        prizes.forEach((prize, i) => {
            const start = rot + i * SEG_ANGLE;
            const end = start + SEG_ANGLE;

            // Segment
            const grad = ctx.createRadialGradient(CX, CY, 20, CX, CY, RADIUS);
            grad.addColorStop(0, prize.colors[0] + "cc");
            grad.addColorStop(1, prize.colors[1]);
            ctx.beginPath();
            ctx.moveTo(CX, CY);
            ctx.arc(CX, CY, RADIUS, start, end);
            ctx.closePath();
            ctx.fillStyle = grad;
            ctx.fill();

            // Divider lines
            ctx.beginPath();
            ctx.moveTo(CX, CY);
            ctx.lineTo(
                CX + RADIUS * Math.cos(start),
                CY + RADIUS * Math.sin(start)
            );
            ctx.strokeStyle = "rgba(255,255,255,0.2)";
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // Label
            ctx.save();
            ctx.translate(CX, CY);
            ctx.rotate(start + SEG_ANGLE / 2);

            // Emoji
            ctx.font = "20px serif";
            ctx.textAlign = "right";
            ctx.fillText(prize.icon, RADIUS - 12, 7);

            // Value label
            ctx.font = "500 12px sans-serif";
            ctx.fillStyle = "#ffffff";
            ctx.shadowColor = "rgba(0,0,0,0.6)";
            ctx.shadowBlur = 5;
            const label = prize.type === "money" ? "৳" + prize.value : prize.value as string;
            ctx.fillText(label, RADIUS - 38, 7);
            ctx.shadowBlur = 0;
            ctx.restore();
        });

        // Outer border
        ctx.beginPath();
        ctx.arc(CX, CY, RADIUS - 1, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255,255,255,0.12)";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Center circle
        ctx.beginPath();
        ctx.arc(CX, CY, 30, 0, Math.PI * 2);
        ctx.fillStyle = "#1a1a2e";
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.25)";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.font = "22px serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("⚡", CX, CY);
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
        } catch (err: any) {
            console.error(err);
            alert(err?.data?.message || "Failed to spin. Please try again.");
            setIsSpinning(false);
        }
    };

    useEffect(() => {
        return () => cancelAnimationFrame(animFrameRef.current);
    }, []);

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/90 backdrop-blur-xl">
            <div
                className="relative w-full max-w-md mx-4 rounded-3xl overflow-hidden"
                style={{ background: "#1a1a2e", border: "1px solid rgba(255,255,255,0.08)" }}
            >
                {/* === Header === */}
                <div
                    className="flex items-center justify-between px-6 py-5"
                    style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7, #ec4899)" }}
                >
                    <div className="flex items-center gap-3">
                        <div
                            className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                            style={{ background: "rgba(255,255,255,0.2)" }}
                        >
                            🎰
                        </div>
                        <div>
                            <h2 className="text-white text-xl font-medium tracking-tight">Lucky Spin</h2>
                            <p className="text-white/70 text-xs mt-0.5">Spin once every 24 hours — free!</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 rounded-full flex items-center justify-center transition-all"
                        style={{ background: "rgba(255,255,255,0.15)" }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.25)")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.15)")}
                    >
                        <X className="w-4 h-4 text-white" />
                    </button>
                </div>

                {/* === Body === */}
                <div className="px-6 pt-6 pb-7">

                    {/* Prize preview strip */}
                    <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide"
                        style={{ scrollbarWidth: "none" }}>
                        {prizes.map((p, i) => (
                            <div
                                key={i}
                                className="flex-shrink-0 flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-xs"
                                style={{
                                    background: `linear-gradient(135deg, ${p.colors[0]}22, ${p.colors[1]}33)`,
                                    border: `1px solid ${p.colors[1]}55`,
                                    minWidth: 58,
                                }}
                            >
                                <span className="text-lg">{p.icon}</span>
                                <span className="text-white font-medium text-xs">
                                    {p.type === "money" ? <>৳{p.value}</> : p.value as string}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Wheel */}
                    <div className="relative mx-auto mb-6" style={{ width: 300, height: 300 }}>
                        {/* Pulsing ring */}
                        <div
                            className="absolute rounded-full animate-pulse"
                            style={{
                                inset: -8,
                                background: "conic-gradient(#f59e0b,#ef4444,#8b5cf6,#06b6d4,#10b981,#f97316,#ec4899,#3b82f6,#84cc16,#f59e0b)",
                                zIndex: 0,
                            }}
                        />
                        <div
                            className="absolute rounded-full"
                            style={{ inset: -4, background: "#1a1a2e", zIndex: 1 }}
                        />

                        {/* Canvas */}
                        <div className="absolute inset-0 rounded-full overflow-hidden" style={{ zIndex: 2 }}>
                            <canvas ref={canvasRef} width={300} height={300} className="w-full h-full" />
                        </div>

                        {/* Pointer */}
                        <div className="absolute z-20 left-1/2 -translate-x-1/2" style={{ top: -20 }}>
                            <svg width="24" height="32" viewBox="0 0 24 32">
                                <polygon points="12,0 24,30 12,24 0,30" fill="white" />
                                <polygon points="12,4 21,28 12,22 3,28" fill="#a855f7" />
                            </svg>
                        </div>
                    </div>

                    {/* Win result */}
                    {result && (
                        <div
                            className="flex items-center justify-center gap-3 mb-5 px-5 py-4 rounded-2xl"
                            style={{
                                background: "linear-gradient(135deg, #065f46, #047857)",
                                border: "1px solid #10b981",
                                animation: "popIn 0.4s cubic-bezier(0.34,1.56,0.64,1)",
                            }}
                        >
                            <span className="text-2xl">🎉</span>
                            <div>
                                <div className="flex items-center gap-1">
                                    <span className="text-3xl font-medium text-emerald-300 tracking-tight">
                                        +{result.value}
                                    </span>
                                    <TbCurrencyTaka className="w-7 h-7 text-emerald-300" />
                                </div>
                                <p className="text-emerald-400 text-sm">Added to your balance instantly!</p>
                            </div>
                        </div>
                    )}

                    {/* Cant spin message */}
                    {!canSpin && !isSpinning && (
                        <div
                            className="text-center py-3 px-4 rounded-xl mb-4 text-sm"
                            style={{
                                background: "rgba(245,158,11,0.12)",
                                border: "1px solid rgba(245,158,11,0.3)",
                                color: "#fcd34d",
                            }}
                        >
                            ⏰ Come back in 24 hours for your next spin
                        </div>
                    )}

                    {/* Spin button */}
                    <button
                        onClick={spinWheel}
                        disabled={!canSpin || isSpinning || isClaiming}
                        className="w-full py-4 rounded-2xl font-medium text-lg text-white transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                        style={{
                            background: "linear-gradient(135deg, #7c3aed, #a855f7, #ec4899)",
                        }}
                    >
                        {isSpinning ? (
                            <span>Spinning… 🤞</span>
                        ) : result ? (
                            "Spun! Come back tomorrow"
                        ) : (
                            <span>
                                Spin Now — Free!
                                <span className="block text-sm text-white/70 font-normal mt-0.5">
                                    Win up to ৳60 or a prize!
                                </span>
                            </span>
                        )}
                    </button>

                    <button
                        onClick={onClose}
                        className="w-full py-3 mt-3 text-sm transition-colors"
                        style={{ color: "rgba(255,255,255,0.35)", background: "none", border: "none" }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.65)")}
                        onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.35)")}
                    >
                        Cancel
                    </button>
                </div>

                {/* Confetti */}
                {showConfetti && (
                    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl z-30">
                        {Array.from({ length: 40 }).map((_, i) => (
                            <div
                                key={i}
                                className="absolute rounded-sm"
                                style={{
                                    top: -10,
                                    left: Math.random() * 100 + "%",
                                    width: 6 + Math.random() * 6,
                                    height: 6 + Math.random() * 6,
                                    background: ["#f59e0b", "#ec4899", "#8b5cf6", "#10b981", "#38bdf8", "#f97316"][Math.floor(Math.random() * 6)],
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