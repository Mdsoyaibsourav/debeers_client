import { useGetSingleUserQuery } from "@/store/api/user/userApi";
import { useBindAccountMutation } from "@/store/api/withdraw/withdrawApi";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { toast } from "sonner";

const BindAccount = () => {
  const id = localStorage.getItem("userId");
  const userId = id ? parseInt(id) : 0;
  const { data: userData } = useGetSingleUserQuery(userId, {
    refetchOnMountOrArgChange: true,
  });

  const [name, setName] = useState("");
  const [accountType, setAccountType] = useState<
    "BankTransfer" | "MobileBanking" | ""
  >("");

  // Bank Transfer fields
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [branchName, setBranchName] = useState("");
  const [districtName, setDistrictName] = useState("");

  // Mobile Banking fields
  const [provider, setProvider] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");

  const navigate = useNavigate();

  const hasWithdrawalAddress =
    userData?.data?.withdrawalAddressAndMethod &&
    Object.keys(userData.data.withdrawalAddressAndMethod).length > 0;

  useEffect(() => {
    if (userData?.data?.name) {
      setName(userData.data.name);
    }

    if (hasWithdrawalAddress) {
      const withdrawalData = userData.data.withdrawalAddressAndMethod;

      if (withdrawalData.withdrawMethod) {
        setAccountType(withdrawalData.withdrawMethod);
      }

      if (withdrawalData.withdrawMethod === "BankTransfer") {
        if (withdrawalData.bankName) setBankName(withdrawalData.bankName);
        if (withdrawalData.bankAccountNumber)
          setAccountNumber(withdrawalData.bankAccountNumber.toString());
        if (withdrawalData.branchName) setBranchName(withdrawalData.branchName);
        if (withdrawalData.district) setDistrictName(withdrawalData.district);
      } else if (withdrawalData.withdrawMethod === "MobileBanking") {
        if (withdrawalData.mobileBankingName)
          setProvider(withdrawalData.mobileBankingName);
        if (withdrawalData.mobileBankingAccountNumber)
          setMobileNumber(
            withdrawalData.mobileBankingAccountNumber.toString()
          );
        if (withdrawalData.mobileUserDistrict)
          setDistrictName(withdrawalData.mobileUserDistrict);
      }
    }
  }, [userData, hasWithdrawalAddress]);

  const [bindAccount, { isLoading, isError }] = useBindAccountMutation();

  const handleSubmit = async () => {
    if (hasWithdrawalAddress) {
      navigate("/cash-out");
      return;
    }

    if (!accountType) {
      toast.error("Please select an account type");
      return;
    }

    if (!name) {
      toast.error("Please enter your name");
      return;
    }

    let payload: any = {
      userId,
      name,
      withdrawMethod: accountType,
    };

    if (accountType === "BankTransfer") {
      if (!bankName || !accountNumber || !districtName) {
        toast.error("Please fill all required fields");
        return;
      }
      payload = {
        ...payload,
        bankName,
        bankAccountNumber: Number(accountNumber),
        district: districtName,
      };

      if (branchName) {
        payload.branchName = branchName;
      }
    } else if (accountType === "MobileBanking") {
      if (!provider || !mobileNumber) {
        toast.error("Please fill all required fields");
        return;
      }
      payload = {
        ...payload,
        mobileBankingName: provider,
        mobileBankingAccountNumber: Number(mobileNumber),
        mobileUserDistrict: districtName,
      };
    }

    try {
      await bindAccount(payload).unwrap();
      toast.success("Account bound successfully");
      navigate("/index");
    } catch (err: any) {
      console.error("Bind account failed", err);
      toast.error(err?.data?.message || "Failed to bind account");
    }
  };

  const inputClass =
    "w-full bg-white border border-luxury-border focus:border-luxury-ink px-3.5 py-3 text-[14px] text-luxury-ink placeholder:text-luxury-muted/60 focus:outline-none transition-colors";
  const labelClass =
    "block text-[10px] tracking-[0.18em] uppercase text-luxury-ink mb-2";

  return (
    <div className="min-h-[82vh] bg-white text-luxury-ink max-w-[500px] mx-auto px-6 pt-10 pb-14">
      {/* Editorial Header */}
      <div className="text-center mb-9 border-b border-luxury-border pb-6">
        <p className="text-[10px] tracking-[0.24em] uppercase text-luxury-muted mb-2">
          Settlement Details
        </p>
        <h1 className="text-[24px] leading-[1.2] tracking-[0.08em] font-light uppercase text-luxury-ink">
          Bind Account
        </h1>
        <p className="text-[12px] text-luxury-muted mt-2 max-w-[300px] mx-auto leading-relaxed">
          {hasWithdrawalAddress
            ? "Your payout account is linked and ready for cash out."
            : "Link your preferred bank or mobile wallet for secure withdrawals."}
        </p>
      </div>

      {/* Form */}
      <div className="space-y-5">
        <div>
          <label className={labelClass}>Account Holder Name *</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </div>

        {/* Account Type Selection */}
        <div>
          <label className={labelClass}>Cash Out Method *</label>
          <div className="relative">
            <select
              value={accountType}
              onChange={(e) =>
                setAccountType(
                  e.target.value as "BankTransfer" | "MobileBanking"
                )
              }
              className={`${inputClass} appearance-none pr-10 cursor-pointer`}
            >
              <option value="">Select Cash Out Method</option>
              <option value="BankTransfer">Bank Transfer</option>
              <option value="MobileBanking">Mobile Banking</option>
            </select>
            <ChevronDown
              className="w-4 h-4 text-luxury-muted absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.3}
            />
          </div>
        </div>

        {/* Bank Transfer Fields */}
        {accountType === "BankTransfer" && (
          <>
            <div>
              <label className={labelClass}>Bank Name *</label>
              <input
                type="text"
                placeholder="Enter bank name"
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Account Number *</label>
              <input
                type="text"
                placeholder="Please enter account number"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>
                Branch Name{" "}
                <span className="text-luxury-muted tracking-[0.08em]">
                  (Optional)
                </span>
              </label>
              <input
                type="text"
                placeholder="Enter branch name"
                value={branchName}
                onChange={(e) => setBranchName(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>District *</label>
              <input
                type="text"
                placeholder="Please enter district name"
                value={districtName}
                onChange={(e) => setDistrictName(e.target.value)}
                className={inputClass}
              />
            </div>
          </>
        )}

        {/* Mobile Banking Fields */}
        {accountType === "MobileBanking" && (
          <>
            <div>
              <label className={labelClass}>Wallet Provider *</label>
              <div className="relative">
                <select
                  value={provider}
                  onChange={(e) => setProvider(e.target.value)}
                  className={`${inputClass} appearance-none pr-10 cursor-pointer`}
                >
                  <option value="">Select Wallet</option>
                  <option value="bkash">bKash</option>
                  <option value="nagad">Nagad</option>
                </select>
                <ChevronDown
                  className="w-4 h-4 text-luxury-muted absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={1.3}
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>Wallet Number *</label>
              <input
                type="tel"
                placeholder="Please enter wallet number"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>District *</label>
              <input
                type="text"
                placeholder="Please enter district name"
                value={districtName}
                onChange={(e) => setDistrictName(e.target.value)}
                className={inputClass}
              />
            </div>
          </>
        )}

        <button
          type="button"
          onClick={handleSubmit}
          disabled={isLoading || !accountType || !name}
          className="w-full py-3.5 mt-4 bg-luxury-ink text-white text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-[#222222] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {isLoading
            ? "Binding..."
            : hasWithdrawalAddress
              ? "Proceed to Cash Out"
              : "Bind Account"}
        </button>

        {isError && (
          <p className="text-[#7A1F2B] text-[11.5px] text-center">
            Failed to bind account. Please try again.
          </p>
        )}
      </div>
    </div>
  );
};

export default BindAccount;
