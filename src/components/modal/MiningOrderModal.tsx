import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface MiningOrderModalProps {
    open: boolean;
    setOpen: (open: boolean) => void;
}

const MiningOrderModal: React.FC<MiningOrderModalProps> = ({ open, setOpen }) => {
    const navigate = useNavigate();

    useEffect(() => {
        if (open) {
            const timer = setTimeout(() => {
                navigate("/product");
                setOpen(false);
            }, 2800); // Slightly faster for better UX

            return () => clearTimeout(timer);
        }
    }, [open, navigate, setOpen]);

    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[60]">
            <div className="bg-white rounded-3xl p-10 max-w-sm w-full mx-6 shadow-2xl">

                {/* Animated Mining Icon */}
                <div className="flex justify-center mb-8">
                    <div className="relative w-28 h-28">
                        {/* Outer Glow Ring */}
                        <div className="absolute inset-0 bg-gradient-to-br from-teal-400 to-blue-600 rounded-full opacity-20 animate-ping"></div>

                        {/* Main Circle */}
                        <div className="relative w-28 h-28 bg-gradient-to-br from-teal-500 to-blue-600 rounded-full flex items-center justify-center shadow-xl">

                            {/* Inner Core */}
                            <div className="w-16 h-16 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center">
                                <svg
                                    className="w-10 h-10 text-teal-600"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M14 10h4.764a2 2 0 011.789 2.894L18 21H6l-2.236-8.106A2 2 0 015.236 10H10"
                                    />
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M10 14v-4m4 4v-4"
                                    />
                                </svg>
                            </div>
                        </div>

                        {/* Orbiting Dots */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28">
                            <div className="absolute w-2 h-2 bg-white rounded-full animate-spin"
                                style={{ animationDuration: "2.5s", top: "8%", left: "50%" }}></div>
                            <div className="absolute w-1.5 h-1.5 bg-white rounded-full animate-spin"
                                style={{ animationDuration: "3.2s", bottom: "12%", right: "15%" }}></div>
                        </div>
                    </div>
                </div>

                {/* Title */}
                <h2 className="text-3xl font-semibold text-gray-900 text-center mb-3 tracking-tight">
                    Snatching Order
                </h2>

                {/* Subtitle */}
                <p className="text-gray-600 text-center text-[15.5px] leading-relaxed mb-8">
                    Please wait while we process your order...<br />
                    This usually takes just a few seconds.
                </p>

                {/* Modern Progress Bar */}
                <div className="relative h-1.5 bg-gray-100 rounded-full overflow-hidden mb-8">
                    <div className="absolute left-0 top-0 h-full w-0 bg-gradient-to-r from-teal-500 to-blue-600 rounded-full animate-[progress_2.8s_linear_forwards]"></div>
                </div>

                {/* Loading Text */}
                <div className="text-center">
                    <p className="text-sm font-medium text-gray-500 flex items-center justify-center gap-2">
                        Processing
                        <span className="inline-flex gap-1">
                            <span className="animate-bounce">.</span>
                            <span className="animate-bounce delay-150">.</span>
                            <span className="animate-bounce delay-300">.</span>
                        </span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default MiningOrderModal;