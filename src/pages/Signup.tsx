import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, RefreshCw } from "lucide-react";
import { useRegisterMutation } from "@/store/api/auth/authApi";
import CountryCodeSelect from "@/components/Common/CountryCodeSelect";
import { toast } from "sonner";

const signupSchema = z
  .object({
    phone: z.string().min(8, "Phone number must be at least 8 digits"),
    captcha: z
      .string()
      .min(4, "Enter the 4 digit verification code")
      .max(4, "Enter the 4 digit verification code"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
    invitationCode: z.string().optional(),
    email: z.string().email("Invalid email format"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

type SignupFormInputs = z.infer<typeof signupSchema>;

const generateCaptcha = () =>
  Math.floor(1000 + Math.random() * 9000).toString();

const Signup = () => {
  const [captchaCode, setCaptchaCode] = useState<string>(generateCaptcha());
  const [countryCode, setCountryCode] = useState("+880");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [registerUser, { isLoading }] = useRegisterMutation();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<SignupFormInputs>({
    resolver: zodResolver(signupSchema),
  });

  const navigate = useNavigate();

  const refreshCaptcha = () => setCaptchaCode(generateCaptcha());

  const onSubmit = async (data: SignupFormInputs) => {
    if (data.captcha !== captchaCode) {
      setError("captcha", {
        type: "manual",
        message: "Verification code does not match",
      });
      return;
    }

    try {
      await registerUser({
        name: data.email.split("@")[0],
        phoneNumber: `${countryCode}${data.phone}`,
        email: data.email,
        password: data.password,
        confirmPassword: data.confirmPassword,
        invitationCode: data.invitationCode,
      }).unwrap();
      toast.success("Registration successful");
      navigate("/login");
    } catch (err: any) {
      toast.error(err?.data?.message || "Registration failed");
      console.error("Registration failed", err);
    }
  };

  return (
    <div className="min-h-[82vh] bg-white text-luxury-ink px-6 pt-10 pb-14 max-w-[500px] mx-auto">
      {/* Editorial Header */}
      <div className="text-center mb-9">
        <p className="text-[10px] tracking-[0.24em] uppercase text-luxury-muted mb-2">
          Join the Maison
        </p>
        <h1 className="text-[26px] leading-[1.2] tracking-[0.08em] font-light uppercase text-luxury-ink">
          Create Account
        </h1>
        <p className="text-[12px] text-luxury-muted mt-2">
          Register for curated access and exclusive member privileges
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Phone Number Field */}
        <div>
          <label className="block text-[10px] tracking-[0.18em] uppercase text-luxury-ink mb-2">
            Phone Number
          </label>
          <div className="flex items-center bg-white border border-luxury-border focus-within:border-luxury-ink transition-colors">
            <div className="pl-3 pr-2 border-r border-luxury-border">
              <CountryCodeSelect
                value={countryCode}
                onChange={setCountryCode}
              />
            </div>
            <input
              type="tel"
              {...register("phone")}
              placeholder="1XXXXXXXXX"
              className="flex-1 bg-transparent px-3.5 py-3 text-[14px] text-luxury-ink placeholder:text-luxury-muted/60 focus:outline-none"
            />
          </div>
          {errors.phone && (
            <p className="text-[#7A1F2B] text-[11px] mt-1.5">
              {errors.phone.message}
            </p>
          )}
        </div>

        {/* Verification Code Field */}
        <div>
          <label className="block text-[10px] tracking-[0.18em] uppercase text-luxury-ink mb-2">
            Verification Code
          </label>
          <div className="flex gap-2.5">
            <input
              type="text"
              {...register("captcha")}
              placeholder="4-digit code"
              maxLength={4}
              className="flex-1 min-w-0 bg-white border border-luxury-border focus:border-luxury-ink px-3.5 py-3 text-[14px] tracking-[0.22em] text-luxury-ink placeholder:text-luxury-muted/60 placeholder:tracking-normal focus:outline-none transition-colors"
            />
            <div className="bg-[#F7F7F7] border border-luxury-border px-4 flex items-center justify-center font-mono text-[16px] tracking-[0.2em] text-luxury-ink select-none">
              {captchaCode}
            </div>
            <button
              type="button"
              onClick={refreshCaptcha}
              aria-label="Refresh verification code"
              className="w-11 shrink-0 border border-luxury-border bg-white flex items-center justify-center text-luxury-muted hover:text-luxury-ink hover:border-luxury-ink transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" strokeWidth={1.3} />
            </button>
          </div>
          {errors.captcha && (
            <p className="text-[#7A1F2B] text-[11px] mt-1.5">
              {errors.captcha.message}
            </p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label className="block text-[10px] tracking-[0.18em] uppercase text-luxury-ink mb-2">
            Email Address
          </label>
          <input
            type="email"
            {...register("email")}
            placeholder="name@example.com"
            className="w-full bg-white border border-luxury-border focus:border-luxury-ink px-3.5 py-3 text-[14px] text-luxury-ink placeholder:text-luxury-muted/60 focus:outline-none transition-colors"
          />
          {errors.email && (
            <p className="text-[#7A1F2B] text-[11px] mt-1.5">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div>
          <label className="block text-[10px] tracking-[0.18em] uppercase text-luxury-ink mb-2">
            Password
          </label>
          <div className="relative flex items-center bg-white border border-luxury-border focus-within:border-luxury-ink transition-colors">
            <input
              type={showPassword ? "text" : "password"}
              {...register("password")}
              placeholder="Minimum 6 characters"
              className={`w-full h-[46px] bg-transparent px-3.5 pr-11 text-luxury-ink placeholder:font-sans placeholder:text-[14px] placeholder:font-normal placeholder:tracking-normal placeholder:text-luxury-muted/60 focus:outline-none ${
                showPassword
                  ? "font-sans text-[14px] font-normal tracking-normal"
                  : "font-['Verdana',sans-serif] text-[22px] font-bold tracking-[0.2em]"
              }`}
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
          {errors.password && (
            <p className="text-[#7A1F2B] text-[11px] mt-1.5">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Confirm Password Field */}
        <div>
          <label className="block text-[10px] tracking-[0.18em] uppercase text-luxury-ink mb-2">
            Confirm Password
          </label>
          <div className="relative flex items-center bg-white border border-luxury-border focus-within:border-luxury-ink transition-colors">
            <input
              type={showConfirmPassword ? "text" : "password"}
              {...register("confirmPassword")}
              placeholder="Re-enter password"
              className={`w-full h-[46px] bg-transparent px-3.5 pr-11 text-luxury-ink placeholder:font-sans placeholder:text-[14px] placeholder:font-normal placeholder:tracking-normal placeholder:text-luxury-muted/60 focus:outline-none ${
                showConfirmPassword
                  ? "font-sans text-[14px] font-normal tracking-normal"
                  : "font-['Verdana',sans-serif] text-[22px] font-bold tracking-[0.2em]"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={
                showConfirmPassword ? "Hide password" : "Show password"
              }
              className="absolute right-3 p-1 text-luxury-muted hover:text-luxury-ink transition-colors cursor-pointer"
            >
              {showConfirmPassword ? (
                <EyeOff className="w-4 h-4" strokeWidth={1.3} />
              ) : (
                <Eye className="w-4 h-4" strokeWidth={1.3} />
              )}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="text-[#7A1F2B] text-[11px] mt-1.5">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* Invitation Code */}
        <div>
          <label className="block text-[10px] tracking-[0.18em] uppercase text-luxury-ink mb-2">
            Invitation Code{" "}
            <span className="text-luxury-muted tracking-[0.08em]">
              (Optional)
            </span>
          </label>
          <input
            type="text"
            {...register("invitationCode")}
            placeholder="Enter invitation code"
            className="w-full bg-white border border-luxury-border focus:border-luxury-ink px-3.5 py-3 text-[14px] text-luxury-ink placeholder:text-luxury-muted/60 focus:outline-none transition-colors"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-2 py-3.5 bg-luxury-ink text-white text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-[#222222] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Creating Account..." : "Register"}
        </button>
      </form>

      {/* Sign In Link */}
      <div className="mt-8 pt-6 border-t border-luxury-border text-center">
        <p className="text-[12px] text-luxury-muted">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-luxury-ink font-medium tracking-[0.08em] uppercase text-[11px] border-b border-luxury-ink pb-0.5 ml-1 hover:opacity-60 transition-opacity"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
