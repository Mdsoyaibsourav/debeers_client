import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { useState, type ReactNode } from "react";
import { Eye, EyeOff } from "lucide-react";
import CommonModal from "@/components/Common/CommonModal";
import { useLoginMutation } from "@/store/api/auth/authApi";
import CountryCodeSelect from "@/components/Common/CountryCodeSelect";
import { useAppDispatch } from "@/hooks/useRedux";
import { setCredentials } from "@/store/Slices/AuthSlice/authSlice";
import { toast } from "sonner";
import ErrorModalBlack from "@/components/modal/ErrorModalBlack";
import { connectSocket } from "@/utils/socket";

const loginSchema = z.object({
  phone: z.string().min(8, "Phone number must be at least 8 digits"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormInputs = z.infer<typeof loginSchema>;

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInputs>({
    resolver: zodResolver(loginSchema),
  });

  const [loginUser, { isLoading }] = useLoginMutation();
  const [countryCode, setCountryCode] = useState("+880");
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    title: "",
    content: "",
  });
  const [errorMessage, setErrorMessage] = useState<ReactNode>("");

  const openModal = (title: string, content: string) => {
    setModalConfig({ isOpen: true, title, content });
  };

  const onSubmit = async (data: LoginFormInputs) => {
    try {
      const phoneNumber = `${countryCode}${data.phone}`;

      const res = await loginUser({
        phoneNumber,
        password: data.password,
      }).unwrap();

      dispatch(
        setCredentials({
          user: {
            userId: res.data.userId,
            role: res.data.role,
            email: res.data.email,
            _id: res.data.user_id,
          },
          token: res.data.accessToken,
          refreshToken: res.data.refreshToken,
        })
      );

      connectSocket(res.data.accessToken);

      navigate("/index");
      toast.success("Login successful");
    } catch (err: any) {
      console.error("Login failed", err);

      const rawMsg =
        err?.data?.message ||
        err?.data?.errorSources?.[0]?.message ||
        "Login failed. Please try again.";

      const msg: ReactNode = rawMsg.toLowerCase().includes("frozen") ? (
        <>
          Your account is currently frozen.{" "}
          <Link
            to="/help"
            onClick={() => setErrorMessage("")}
            className="underline font-medium text-luxury-ink hover:opacity-75 transition-opacity"
          >
            Support line
          </Link>
          .
        </>
      ) : (
        rawMsg
      );

      setErrorMessage(msg);
    }
  };

  return (
    <div className="min-h-[82vh] bg-white text-luxury-ink px-6 pt-10 pb-14 max-w-[500px] mx-auto">
      {/* Editorial Header */}
      <div className="text-center mb-9">
        <p className="text-[10px] tracking-[0.24em] uppercase text-luxury-muted mb-2">
          Member Access
        </p>
        <h1 className="text-[26px] leading-[1.2] tracking-[0.08em] font-light uppercase text-luxury-ink">
          Sign In
        </h1>
        <p className="text-[12px] text-luxury-muted mt-2">
          Enter your credentials to access your De Beers atelier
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

        {/* Password Field */}
        <div>
          <label className="block text-[10px] tracking-[0.18em] uppercase text-luxury-ink mb-2">
            Password
          </label>
          <div className="relative flex items-center bg-white border border-luxury-border focus-within:border-luxury-ink transition-colors">
            <input
              type={showPassword ? "text" : "password"}
              {...register("password")}
              placeholder="Enter password"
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

        <div className="flex justify-end">
          <Link
            to="/forgot-password"
            className="text-[11px] tracking-[0.06em] text-luxury-muted hover:text-luxury-ink border-b border-transparent hover:border-luxury-ink transition-colors"
          >
            Forgot Password?
          </Link>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3.5 bg-luxury-ink text-white text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-[#222222] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Signing In..." : "Sign In"}
        </button>
      </form>

      {/* Register Section */}
      <div className="mt-10 pt-8 border-t border-luxury-border text-center">
        <h2 className="text-[13px] tracking-[0.14em] uppercase font-normal text-luxury-ink">
          New to De Beers?
        </h2>
        <p className="text-[12px] text-luxury-muted mt-2 mb-5 leading-relaxed max-w-[290px] mx-auto">
          Create a member account to view your orders, participate in curations,
          and earn exclusive rewards.
        </p>
        <Link
          to="/signup"
          className="block w-full py-3.5 border border-luxury-ink text-luxury-ink text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-luxury-ink hover:text-white transition-colors"
        >
          Create Account
        </Link>
      </div>

      {/* Legal Notice */}
      <p className="mt-7 text-[10.5px] leading-[1.6] text-luxury-muted text-center">
        By signing in, you agree to our{" "}
        <button
          type="button"
          onClick={() =>
            openModal("Terms & Conditions", "Terms & Conditions Content")
          }
          className="underline text-luxury-ink cursor-pointer"
        >
          Terms &amp; Conditions
        </button>
        ,{" "}
        <button
          type="button"
          onClick={() => openModal("Privacy Policy", "Privacy Policy Content")}
          className="underline text-luxury-ink cursor-pointer"
        >
          Privacy Policy
        </button>{" "}
        and{" "}
        <button
          type="button"
          onClick={() => openModal("Agreement", "Agreement Content")}
          className="underline text-luxury-ink cursor-pointer"
        >
          Agreement
        </button>
        .
      </p>

      <ErrorModalBlack
        isOpen={!!errorMessage}
        message={errorMessage}
        onClose={() => setErrorMessage("")}
      />
      <CommonModal
        isOpen={modalConfig.isOpen}
        title={modalConfig.title}
        onClose={() => setModalConfig({ ...modalConfig, isOpen: false })}
      >
        <p>{modalConfig.content}</p>
      </CommonModal>
    </div>
  );
};

export default Login;
