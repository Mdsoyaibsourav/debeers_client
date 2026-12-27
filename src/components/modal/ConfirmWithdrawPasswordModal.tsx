import { Eye, EyeOff, Lock, X } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

interface ConfirmWithdrawPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (password: string) => void;
}

const ConfirmWithdrawPasswordModal = ({
  isOpen,
  onClose,
  onConfirm,
}: ConfirmWithdrawPasswordModalProps) => {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setPassword("");
      setShowPassword(false);
    }
  }, [isOpen]);

  const handleConfirm = () => {
    if (!password) {
      toast.error("Please enter your Cash Out password");
      return;
    }

    onConfirm(password);
    onClose();
    setPassword("");
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-withdraw-password-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/45 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-[380px] bg-white border border-luxury-border shadow-[0_24px_70px_rgba(0,0,0,0.22)]">
        {/* Header */}
        <div className="relative px-6 pt-7 pb-5 text-center border-b border-luxury-border">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 p-1.5 text-luxury-muted hover:text-luxury-ink transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.3} />
          </button>

          <Lock
            className="w-4 h-4 text-luxury-ink mx-auto mb-2.5"
            strokeWidth={1.3}
          />
          <p className="text-[10px] tracking-[0.24em] uppercase text-luxury-muted mb-1">
            Security Verification
          </p>
          <h2
            id="confirm-withdraw-password-title"
            className="text-[20px] font-light tracking-[0.06em] uppercase text-luxury-ink"
          >
            Cash Out Password
          </h2>
        </div>

        {/* Form */}
        <div className="px-6 py-6 space-y-5">
          <div>
            <label className="block text-[10px] tracking-[0.18em] uppercase text-luxury-ink mb-2">
              Enter Password
            </label>
            <div className="relative flex items-center bg-white border border-luxury-border focus-within:border-luxury-ink transition-colors">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter Cash Out password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent px-3.5 py-3 pr-11 text-[14px] text-luxury-ink placeholder:text-luxury-muted/60 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 p-1 text-luxury-muted hover:text-luxury-ink transition-colors cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" strokeWidth={1.3} />
                ) : (
                  <Eye className="w-4 h-4" strokeWidth={1.3} />
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onClose}
              className="py-3 border border-luxury-border bg-white text-luxury-ink text-[11px] tracking-[0.2em] uppercase font-medium hover:border-luxury-ink transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              className="py-3 bg-luxury-ink text-white text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#222222] transition-colors cursor-pointer"
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmWithdrawPasswordModal;
