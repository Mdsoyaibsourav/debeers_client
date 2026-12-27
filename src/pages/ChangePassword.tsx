import { useChangePasswordMutation } from "@/store/api/auth/authApi";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

export default function ChangePassword() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!oldPassword || !newPassword || !confirmPassword) {
      toast.error("All fields are required");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("New password and confirm password do not match");
      return;
    }

    try {
      await changePassword({
        oldPassword,
        newPassword,
      }).unwrap();

      toast.success("Password changed successfully");

      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to change password");
    }
  };

  return (
    <div className="max-w-[500px] mx-auto min-h-[82vh] bg-white text-luxury-ink px-6 pt-10 pb-14">
      {/* Editorial Header */}
      <div className="text-center mb-9 border-b border-luxury-border pb-6">
        <p className="text-[10px] tracking-[0.24em] uppercase text-luxury-muted mb-2">
          Account Security
        </p>
        <h1 className="text-[24px] leading-[1.2] tracking-[0.08em] font-light uppercase text-luxury-ink">
          Change Password
        </h1>
        <p className="text-[12px] text-luxury-muted mt-2 max-w-[290px] mx-auto leading-relaxed">
          Update your password regularly to keep your De Beers member account
          secure.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Old Password */}
        <div>
          <label className="block text-[10px] tracking-[0.18em] uppercase text-luxury-ink mb-2">
            Current Password
          </label>
          <div className="relative flex items-center bg-white border border-luxury-border focus-within:border-luxury-ink transition-colors">
            <input
              type={showOld ? "text" : "password"}
              placeholder="Enter current password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              className="w-full bg-transparent px-3.5 py-3 pr-11 text-[14px] text-luxury-ink placeholder:text-luxury-muted/60 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowOld((p) => !p)}
              aria-label={showOld ? "Hide password" : "Show password"}
              className="absolute right-3 p-1 text-luxury-muted hover:text-luxury-ink transition-colors cursor-pointer"
            >
              {showOld ? (
                <EyeOff className="w-4 h-4" strokeWidth={1.3} />
              ) : (
                <Eye className="w-4 h-4" strokeWidth={1.3} />
              )}
            </button>
          </div>
        </div>

        {/* New Password */}
        <div>
          <label className="block text-[10px] tracking-[0.18em] uppercase text-luxury-ink mb-2">
            New Password
          </label>
          <div className="relative flex items-center bg-white border border-luxury-border focus-within:border-luxury-ink transition-colors">
            <input
              type={showNew ? "text" : "password"}
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full bg-transparent px-3.5 py-3 pr-11 text-[14px] text-luxury-ink placeholder:text-luxury-muted/60 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowNew((p) => !p)}
              aria-label={showNew ? "Hide password" : "Show password"}
              className="absolute right-3 p-1 text-luxury-muted hover:text-luxury-ink transition-colors cursor-pointer"
            >
              {showNew ? (
                <EyeOff className="w-4 h-4" strokeWidth={1.3} />
              ) : (
                <Eye className="w-4 h-4" strokeWidth={1.3} />
              )}
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block text-[10px] tracking-[0.18em] uppercase text-luxury-ink mb-2">
            Confirm New Password
          </label>
          <div className="relative flex items-center bg-white border border-luxury-border focus-within:border-luxury-ink transition-colors">
            <input
              type={showConfirm ? "text" : "password"}
              placeholder="Re-enter new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-transparent px-3.5 py-3 pr-11 text-[14px] text-luxury-ink placeholder:text-luxury-muted/60 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowConfirm((p) => !p)}
              aria-label={showConfirm ? "Hide password" : "Show password"}
              className="absolute right-3 p-1 text-luxury-muted hover:text-luxury-ink transition-colors cursor-pointer"
            >
              {showConfirm ? (
                <EyeOff className="w-4 h-4" strokeWidth={1.3} />
              ) : (
                <Eye className="w-4 h-4" strokeWidth={1.3} />
              )}
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-3 py-3.5 bg-luxury-ink text-white text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-[#222222] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Updating..." : "Confirm Changes"}
        </button>
      </form>
    </div>
  );
}
