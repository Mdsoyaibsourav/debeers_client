import React, { useEffect, useState } from "react";
import { TbCurrencyTaka } from "react-icons/tb";
import { CheckCircle, Gift } from "lucide-react";
import { useResetCashbackMutation } from "@/store/api/user/userApi";

interface CashbackRewardModalProps {
    open: boolean;
    onClose: () => void;
    cashback: number[];           // array like [500, 1500]
    userId: number;
}

const CashbackRewardModal: React.FC<CashbackRewardModalProps> = ({
    open,
    onClose,
    cashback,
    userId,
}) => {
    const [resetCashback, { isLoading }] = useResetCashbackMutation();
    const [claimed, setClaimed] = useState(false);

    const totalCashback = cashback.reduce((sum, amount) => sum + amount, 0);

    // Auto-close after successful claim
    useEffect(() => {
        if (claimed) {
            const timer = setTimeout(() => {
                setClaimed(false);
                onClose();
            }, 1800);
            return () => clearTimeout(timer);
        }
    }, [claimed, onClose]);

    if (!open) return null;

    const handleClaim = async () => {
        if (isLoading || claimed) return;

        try {
            await resetCashback(userId).unwrap();
            setClaimed(true);
        } catch (error) {
            console.error("Failed to claim cashback:", error);
            // You can show a toast error here if you have one
            alert("Failed to claim cashback. Please try again.");
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md">
            <div
                className="bg-white rounded-3xl shadow-2xl w-full max-w-md mx-4 overflow-hidden
                   animate-in fade-in zoom-in duration-300"
            >
                {/* Decorative top gradient */}
                <div className="h-2 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-amber-500" />

                <div className="px-8 pt-10 pb-8 text-center relative">
                    {/* Icon / Gift */}
                    <div className="mx-auto w-24 h-24 bg-gradient-to-br from-amber-100 to-yellow-100 rounded-full flex items-center justify-center mb-6 shadow-inner">
                        <Gift className="w-14 h-14 text-amber-600" />
                    </div>

                    <h2 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">
                        Congratulations!
                    </h2>
                    <p className="text-gray-600 mb-8">
                        You've earned cashback rewards
                    </p>

                    {/* Total Amount - Big & Bold */}
                    <div className="mb-10">
                        <div className="inline-flex items-center justify-center gap-1 bg-gradient-to-r from-emerald-50 to-teal-50 px-8 py-4 rounded-2xl border border-emerald-100">
                            <TbCurrencyTaka className="w-10 h-10 text-emerald-600" />
                            <span className="text-5xl font-semibold text-emerald-700 tracking-tighter">
                                {totalCashback.toLocaleString()}
                            </span>
                        </div>
                        <p className="text-sm text-emerald-600 mt-2 font-medium">Total Cashback</p>
                    </div>

                    {/* Breakdown (if multiple) */}
                    {cashback.length > 1 && (
                        <div className="mb-8 text-left bg-gray-50 rounded-2xl p-5 text-sm">
                            <p className="font-medium text-gray-500 mb-3">Breakdown:</p>
                            <div className="space-y-1.5">
                                {cashback.map((amount, idx) => (
                                    <div key={idx} className="flex justify-between text-gray-700">
                                        <span>Reward {idx + 1}</span>
                                        <span className="font-medium flex items-center gap-0.5">
                                            <TbCurrencyTaka className="w-4 h-4" />
                                            {amount}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Claim Button or Success State */}
                    {!claimed ? (
                        <button
                            onClick={handleClaim}
                            disabled={isLoading}
                            className="w-full py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 
                         text-white font-semibold text-lg rounded-2xl transition-all active:scale-[0.985] 
                         shadow-lg shadow-violet-500/30 disabled:opacity-70 flex items-center justify-center gap-3"
                        >
                            {isLoading ? (
                                "Claiming..."
                            ) : (
                                <>
                                    Claim Now <CheckCircle className="w-5 h-5" />
                                </>
                            )}
                        </button>
                    ) : (
                        <div className="py-4 flex flex-col items-center text-emerald-600">
                            <CheckCircle className="w-12 h-12 mb-3 animate-bounce" />
                            <p className="font-semibold text-xl">Claimed Successfully!</p>
                            <p className="text-sm text-gray-500 mt-1">Cashback added to your balance</p>
                        </div>
                    )}
                </div>

                {/* Footer hint */}
                {!claimed && (
                    <div className="px-8 pb-8 text-center">
                        <p
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-500 text-sm cursor-pointer transition-colors"
                        >
                            I'll claim later
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CashbackRewardModal;