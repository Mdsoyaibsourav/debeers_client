import React, { useState, useEffect } from "react";
import {
  Menu,
  UserRound,
  Trophy,
  Phone,
  CreditCard,
  Calendar,
  History,
  KeyRound,
  HelpCircle,
  Info,
  LogOut,
  X,
  ArrowRight,
  LogIn,
  Sparkles,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { logout } from "@/store/Slices/AuthSlice/authSlice";
import { useGetSingleUserQuery } from "@/store/api/user/userApi";
import AccountDetailsModal from "@/components/modal/AccountDetailsModal";
import { TbCurrencyTaka } from "react-icons/tb";
import CashbackRewardModal from "@/components/modal/CashbackRewardModal";
import { PiSpinnerBallDuotone } from "react-icons/pi";
import SpinWheelModal from "@/components/modal/SpinWheelModal";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openAccountModal, setOpenAccountModal] = useState(false);
  const [showCashbackModal, setShowCashbackModal] = useState(false);
  const [showSpinModal, setShowSpinModal] = useState(false);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const token = useAppSelector((state) => state.auth.token);
  const isAuthenticated = !!token || !!localStorage.getItem("accessToken");

  const id = localStorage.getItem("userId");
  const userId = id ? parseInt(id) : 0;
  const { data: userData } = useGetSingleUserQuery(userId, {
    skip: !isAuthenticated || !userId,
    refetchOnMountOrArgChange: true,
  });

  const user = userData?.data;

  const accountDetailsData = {
    name: user?.name || "Member",
    userId: user?.userId || 0,
    quantityOfOrders: user?.quantityOfOrders || 25,
    userBalance: user?.userBalance || 0,
    memberTotalRecharge: user?.memberTotalRecharge || 0,
    userType: user?.userType || "Normal",
    dailyProfit: user?.dailyProfit || 0,
    outOfBalance: user?.outOfBalance || 0,
    completedOrdersCount: user?.completedOrdersCount || 0,
    trialRoundBalance: user?.trialRoundBalance || 0,
    level: user?.level || 0,
  };

  const cashbackAmount = user?.cashback || [];
  const hasCashback =
    cashbackAmount.length > 0 && cashbackAmount.some((amt: number) => amt > 0);

  useEffect(() => {
    if (hasCashback && isAuthenticated) {
      setShowCashbackModal(true);
    }
  }, [hasCashback, isAuthenticated]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const handleLogOut = () => {
    setIsOpen(false);
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  const handleMenuItemClick = () => {
    setIsOpen(false);
  };

  const handleAccountDetailsClick = () => {
    setIsOpen(false);
    setOpenAccountModal(true);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-luxury-border">
        <div className="mx-auto px-4 h-16 flex items-center justify-between">
          {/* Left: Menu + Search */}
          <div className="flex items-center gap-1 min-w-[76px]">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <button
                  className="p-2 -ml-2 text-luxury-ink hover:opacity-60 transition-opacity cursor-pointer"
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" strokeWidth={1.3} />
                </button>
              </SheetTrigger>

              <SheetContent
                side="left"
                showCloseButton={false}
                className="p-0 w-[300px] sm:w-[340px] border-r border-luxury-border bg-white shadow-2xl
                           data-[state=open]:animate-in data-[state=closed]:animate-out
                           data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left
                           duration-300 ease-out"
              >
                <div className="flex flex-col h-full overflow-hidden">
                  {/* Drawer Header */}
                  <div className="relative bg-luxury-ink px-6 pt-8 pb-6 text-white overflow-hidden">
                    <SheetClose
                      aria-label="Close menu"
                      className="absolute top-4 right-4 p-2 rounded-full text-white/75 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-white/40 cursor-pointer"
                    >
                      <X className="h-4 w-4" strokeWidth={1.5} />
                    </SheetClose>

                    <div className="flex flex-col items-center text-center min-w-0">
                      <div className="w-12 h-12 rounded-full border border-white/25 bg-white/10 flex items-center justify-center mb-3 shrink-0">
                        {isAuthenticated ? (
                          <UserRound className="w-6 h-6 text-white" strokeWidth={1.4} />
                        ) : (
                          <Sparkles className="w-5 h-5 text-white" strokeWidth={1.4} />
                        )}
                      </div>
                      <div
                        title={isAuthenticated ? user?.name || "Welcome Back" : "DE BEERS"}
                        className="w-full max-w-full truncate px-2 text-lg tracking-[0.12em] uppercase font-medium"
                        style={{ fontFamily: "var(--font-serif)" }}
                      >
                        {isAuthenticated ? user?.name || "Welcome Back" : "DE BEERS"}
                      </div>
                      <div className="text-[11px] tracking-[0.16em] uppercase text-white/60 mt-1">
                        {isAuthenticated
                          ? `UID: ${localStorage.getItem("userId") || "••••••"}`
                          : "Fine Diamond Jewellery"}
                      </div>
                    </div>

                    {isAuthenticated ? (
                      <button
                        onClick={() => {
                          handleMenuItemClick();
                          navigate("/task");
                        }}
                        className="mt-5 w-full bg-white text-luxury-ink text-[11px] tracking-[0.2em] uppercase font-medium py-2.5 hover:bg-white/90 transition-colors cursor-pointer"
                      >
                        My Atelier Tasks
                      </button>
                    ) : (
                      <Link
                        to="/login"
                        onClick={handleMenuItemClick}
                        className="mt-5 w-full flex items-center justify-center gap-2 bg-white text-luxury-ink text-[11px] tracking-[0.2em] uppercase font-medium py-2.5 hover:bg-white/90 transition-colors"
                      >
                        <LogIn className="w-3.5 h-3.5" />
                        Sign In
                      </Link>
                    )}
                  </div>

                  {/* Authenticated Quick Actions */}
                  {isAuthenticated && (
                    <div className="px-2 py-3 border-b border-luxury-border">
                      <div className="grid grid-cols-4 gap-1">
                        <Link to="/cash-out" onClick={handleMenuItemClick}>
                          <QuickAction
                            icon={<TbCurrencyTaka className="h-5 w-5" />}
                            label="Cash Out"
                          />
                        </Link>
                        <Link to="/contact" onClick={handleMenuItemClick}>
                          <QuickAction
                            icon={<Phone className="h-4 w-4" strokeWidth={1.4} />}
                            label="Contact"
                          />
                        </Link>
                        <button
                          onClick={handleAccountDetailsClick}
                          className="w-full"
                        >
                          <QuickAction
                            icon={<CreditCard className="h-4 w-4" strokeWidth={1.4} />}
                            label="Account"
                          />
                        </button>
                        <button
                          onClick={() => {
                            handleMenuItemClick();
                            setShowSpinModal(true);
                          }}
                          className="w-full"
                        >
                          <QuickAction
                            icon={<PiSpinnerBallDuotone className="h-5 w-5" />}
                            label="Spin"
                          />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Navigation Links */}
                  <div className="flex-1 overflow-y-auto py-1">
                    <MenuItem
                      icon={<Sparkles className="h-4 w-4" strokeWidth={1.4} />}
                      text="Jewellery Collection"
                      to="/product"
                      onClick={handleMenuItemClick}
                    />
                    <MenuItem
                      icon={<Calendar className="h-4 w-4" strokeWidth={1.4} />}
                      text="Private Events"
                      to="/event"
                      onClick={handleMenuItemClick}
                    />
                    {isAuthenticated && (
                      <>
                        <MenuItem
                          icon={<CreditCard className="h-4 w-4" strokeWidth={1.4} />}
                          text="Bind Account"
                          to="/bind-account"
                          onClick={handleMenuItemClick}
                        />
                        <MenuItem
                          icon={<Calendar className="h-4 w-4" strokeWidth={1.4} />}
                          text="Daily Boost"
                          to="/check-in"
                          onClick={handleMenuItemClick}
                        />
                        <MenuItem
                          icon={<History className="h-4 w-4" strokeWidth={1.4} />}
                          text="History"
                          to="/history"
                          onClick={handleMenuItemClick}
                        />
                        <MenuItem
                          icon={<KeyRound className="h-4 w-4" strokeWidth={1.4} />}
                          text="Change Password"
                          to="/forgot-password"
                          onClick={handleMenuItemClick}
                        />
                      </>
                    )}
                    <MenuItem
                      icon={<HelpCircle className="h-4 w-4" strokeWidth={1.4} />}
                      text="Client Services"
                      to="/help"
                      onClick={handleMenuItemClick}
                    />
                    <MenuItem
                      icon={<Info className="h-4 w-4" strokeWidth={1.4} />}
                      text="About Us"
                      to="/about"
                      onClick={handleMenuItemClick}
                    />
                  </div>

                  {/* Footer Action */}
                  {isAuthenticated && (
                    <div className="p-5 border-t border-luxury-border mt-auto">
                      <button
                        onClick={handleLogOut}
                        className="w-full flex items-center justify-center gap-2 py-2.5 text-luxury-ink text-xs tracking-[0.18em] uppercase border border-luxury-ink hover:bg-luxury-ink hover:text-white transition-colors cursor-pointer"
                      >
                        <LogOut className="h-3.5 w-3.5" strokeWidth={1.5} />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Center: Luxury Brand Wordmark */}
          <Link
            to="/"
            className="flex flex-col items-center justify-center text-luxury-ink select-none"
          >
            <span
              className="text-[22px] leading-none tracking-[0.22em] font-medium uppercase"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              DE BEERS
            </span>
            <span className="text-[8px] tracking-[0.42em] uppercase text-luxury-muted mt-0.5 pl-[0.42em]">
              LONDON
            </span>
          </Link>

          {/* Right: Event + Score */}
          <div className="flex items-center justify-end gap-1 min-w-[76px]">
            <Link
              to="/event"
              className="p-2 text-luxury-ink hover:opacity-60 transition-opacity"
              aria-label="Events"
            >
              <Calendar className="h-[18px] w-[18px]" strokeWidth={1.3} />
            </Link>
            <Link
              to="/score"
              className="p-2 -mr-2 text-luxury-ink hover:opacity-60 transition-opacity"
              aria-label="Score"
            >
              <Trophy className="h-[18px] w-[18px]" strokeWidth={1.3} />
            </Link>
          </div>
        </div>
      </header>

      <AccountDetailsModal
        open={openAccountModal}
        onClose={() => setOpenAccountModal(false)}
        data={accountDetailsData}
      />
      <CashbackRewardModal
        open={showCashbackModal}
        onClose={() => setShowCashbackModal(false)}
        cashback={cashbackAmount}
        userId={userId}
      />
      <SpinWheelModal
        open={showSpinModal}
        onClose={() => setShowSpinModal(false)}
        userId={userId}
      />
    </>
  );
};

const QuickAction = ({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) => (
  <div className="flex flex-col items-center gap-1.5 py-2 px-1 hover:bg-luxury-bg transition-colors cursor-pointer">
    <div className="w-9 h-9 rounded-full border border-luxury-border flex items-center justify-center text-luxury-ink">
      {icon}
    </div>
    <span className="text-[10px] tracking-[0.06em] uppercase text-luxury-muted">
      {label}
    </span>
  </div>
);

const MenuItem = ({
  icon,
  text,
  to,
  onClick,
}: {
  icon: React.ReactNode;
  text: string;
  to: string;
  onClick?: () => void;
}) => (
  <Link to={to} onClick={onClick}>
    <div className="group flex items-center gap-4 px-6 py-4 hover:bg-luxury-bg border-b border-luxury-border/70 transition-colors">
      <div className="text-luxury-muted group-hover:text-luxury-ink transition-colors">
        {icon}
      </div>
      <span className="text-[13px] tracking-[0.08em] uppercase text-luxury-ink flex-1">
        {text}
      </span>
      <ArrowRight
        className="h-3.5 w-3.5 text-luxury-muted/60 group-hover:text-luxury-ink transition-colors"
        strokeWidth={1.4}
      />
    </div>
  </Link>
);

export default Navbar;

// import React, { useState, useEffect } from "react";
// import {
//   Menu,
//   UserRound,
//   Phone,
//   CreditCard,
//   Calendar,
//   History,
//   KeyRound,
//   HelpCircle,
//   Info,
//   LogOut,
//   X,
//   ArrowRight,
// } from "lucide-react";
// import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
// import logo from "@/assets/mercado-logo-full.png";
// import { MdEvent } from "react-icons/md";
// import { MdEmojiEvents } from "react-icons/md";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
// import { logout } from "@/store/Slices/AuthSlice/authSlice";
// import { useGetSingleUserQuery } from "@/store/api/user/userApi";
// import AccountDetailsModal from "@/components/modal/AccountDetailsModal";
// import { TbCurrencyTaka } from "react-icons/tb";
// import CashbackRewardModal from "@/components/modal/CashbackRewardModal";
// import { PiSpinnerBallDuotone } from "react-icons/pi";
// import SpinWheelModal from "@/components/modal/SpinWheelModal";



// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [, setIsMobileMenuOpen] = useState(false);
//   const [openAccountModal, setOpenAccountModal] = useState(false);
//   const [showCashbackModal, setShowCashbackModal] = useState(false);
//   const [showSpinModal, setShowSpinModal] = useState(false);

//   const dispatch = useAppDispatch();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const token = useAppSelector((state) => state.auth.token);
//   const isAuthenticated = !!token || !!localStorage.getItem("accessToken");



//   const id = localStorage.getItem("userId");
//   const userId = id ? parseInt(id) : 0;
//   const { data: userData } = useGetSingleUserQuery(userId, {
//     skip: !isAuthenticated || !userId,
//     refetchOnMountOrArgChange: true,
//   });

//   const user = userData?.data;

//   const accountDetailsData = {
//     name: user?.name || "sajjadhosenmahim",
//     userId: user?.userId || 7872843,
//     quantityOfOrders: user?.quantityOfOrders || 25,
//     userBalance: user?.userBalance || 0,
//     memberTotalRecharge: user?.memberTotalRecharge || 0,
//     userType: user?.userType || "Normal",
//     dailyProfit: user?.dailyProfit || 0,
//     outOfBalance: user?.outOfBalance || 0,
//     completedOrdersCount: user?.completedOrdersCount || 0,
//     trialRoundBalance: user?.trialRoundBalance || 0,
//     level: user?.level || 0,
//   };

//   const cashbackAmount = user?.cashback || []; // keep as array
//   const hasCashback = cashbackAmount.length > 0 && cashbackAmount.some((amt: number) => amt > 0);

//   useEffect(() => {
//     if (hasCashback && isAuthenticated) {
//       setShowCashbackModal(true);
//     }
//   }, [hasCashback, isAuthenticated]);

//   console.log(cashbackAmount, "mahimmmmmm")

//   useEffect(() => {
//     setIsOpen(false);
//     setIsMobileMenuOpen(false);
//   }, [location.pathname]);

//   const handleLogOut = () => {
//     setIsOpen(false);
//     dispatch(logout());
//     navigate("/login", { replace: true });
//   };

//   const handleMenuItemClick = () => {
//     setIsOpen(false);
//   };

//   const handleAccountDetailsClick = () => {
//     setIsOpen(false);
//     setOpenAccountModal(true);
//   };

//   return (
//     <>
//       <nav className="bg-mercadoPrimary shadow-lg w-full relative z-50">
//         <div className="mx-auto px-4">
//           <div className="flex items-center justify-between h-16">
//             {/* Logo + Menu Trigger */}
//             <div className="flex items-center gap-3">
//               {isAuthenticated && (
//                 <Sheet open={isOpen} onOpenChange={setIsOpen}>
//                   <SheetTrigger asChild>
//                     <button
//                       className="p-3 -ml-2 text-black rounded-2xl hover:bg-black/10 active:bg-black/5 transition-all duration-200"
//                       aria-label="Open menu"
//                     >
//                       <Menu className="h-6 w-6" />
//                     </button>
//                   </SheetTrigger>

//                   <SheetContent
//                     side="left"
//                     className="p-0 w-[300px] sm:w-[340px] border-r  bg-white shadow-2xl 
//                                data-[state=open]:animate-in data-[state=closed]:animate-out 
//                                data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left 
//                                duration-300 ease-out"
//                   >
//                     <div className="flex flex-col h-full overflow-hidden">
//                       {/* Modern Gradient Header */}
//                       <div className="relative bg-gradient-to-br from-zinc-900 via-black to-zinc-950 px-6 pt-8 pb-4 text-white">
//                         <SheetClose className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 transition-colors">
//                           <X className="h-5 w-5" />
//                         </SheetClose>

//                         <div className="flex flex-col items-center">
//                           <div className="w-10 h-10 rounded-3xl bg-white/10 backdrop-blur-xl flex items-center justify-center border border-white/20 mb-5 shadow-inner">
//                             <UserRound className="w-11 h-11 text-white" />
//                           </div>
//                           <div className="text-2xl font-semibold tracking-tight">
//                             {user?.name || "Welcome Back"}
//                           </div>
//                           <div className="text-sm text-white/70 mt-1">
//                             UID: {localStorage.getItem("userId") || "••••••"}
//                           </div>
//                         </div>

//                         <button className="mt-3 w-full bg-white text-black font-semibold py-2 rounded-2xl hover:bg-white/95 active:scale-[0.985] transition-all shadow-lg">
//                           Cash In
//                         </button>
//                       </div>

//                       {/* Quick Actions */}
//                       <div className="px-2 py- border-b border-gray-100">
//                         <div className="grid grid-cols-4 gap-2">
//                           <Link to="/cash-out" onClick={handleMenuItemClick}>
//                             <QuickAction icon={<TbCurrencyTaka className="h-6 w-6" />} label="Cash Out" />
//                           </Link>
//                           <Link to="/contact" onClick={handleMenuItemClick}>
//                             <QuickAction icon={<Phone className="h-6 w-6" />} label="Contact" />
//                           </Link>
//                           <Link to="#" onClick={handleAccountDetailsClick}>
//                             <QuickAction icon={<CreditCard className="h-6 w-6" />} label="Account" />
//                           </Link>
//                           <Link to="#" onClick={() => {
//                             handleMenuItemClick();
//                             setShowSpinModal(true);
//                           }}>
//                             <QuickAction icon={<PiSpinnerBallDuotone className="h-6 w-6" />} label="Spin" />
//                           </Link>
//                         </div>
//                       </div>

//                       {/* Menu List */}
//                       <div className="flex-1 overflow-y-auto py-2">
//                         <MenuItem
//                           icon={<CreditCard className="h-5 w-5" />}
//                           text="Bind Account"
//                           to="/bind-account"
//                           onClick={handleMenuItemClick}
//                         />
//                         <MenuItem
//                           icon={<Calendar className="h-5 w-5" />}
//                           text="Daily Boost"
//                           to="/check-in"
//                           onClick={handleMenuItemClick}
//                         />
//                         <MenuItem
//                           icon={<History className="h-5 w-5" />}
//                           text="History"
//                           to="/history"
//                           onClick={handleMenuItemClick}
//                         />
//                         <MenuItem
//                           icon={<KeyRound className="h-5 w-5" />}
//                           text="Change Password"
//                           to="/forgot-password"
//                           onClick={handleMenuItemClick}
//                         />
//                         <MenuItem
//                           icon={<HelpCircle className="h-5 w-5" />}
//                           text="Help & Support"
//                           to="/help"
//                           onClick={handleMenuItemClick}
//                         />
//                         <MenuItem
//                           icon={<Info className="h-5 w-5" />}
//                           text="About Us"
//                           to="/about"
//                           onClick={handleMenuItemClick}
//                         />
//                       </div>

//                       {/* Logout */}
//                       <div className="p-6 border-t border-gray-100 mt-auto mb-10 md:mb-2">
//                         <button
//                           onClick={handleLogOut}
//                           className="w-full flex items-center justify-center gap-3 py-2 text-red-600 font-medium border border-red-200 hover:bg-red-50 active:bg-red-100 rounded-2xl transition-all"
//                         >
//                           <LogOut className="h-5 w-5" />
//                           Sign Out
//                         </button>
//                       </div>
//                     </div>
//                   </SheetContent>
//                 </Sheet>
//               )}

//               <a href="/" className="flex items-center">
//                 <img src={logo} alt="Logo" className="w-36 h-8" />
//               </a>
//             </div>

//             {/* Right side icons */}
//             <div className=" flex items-center gap-1">
//               <a href="/event" className="p-3 text-black hover:bg-black/5 rounded-2xl transition-colors">
//                 <MdEvent className="h-6 w-6" />
//               </a>
//               <a href="/score" className="p-3 text-black hover:bg-black/5 rounded-2xl transition-colors">
//                 <MdEmojiEvents className="h-6 w-6" />
//               </a>
//             </div>
//           </div>
//         </div>
//       </nav>

//       <AccountDetailsModal
//         open={openAccountModal}
//         onClose={() => setOpenAccountModal(false)}
//         data={accountDetailsData}
//       />
//       <CashbackRewardModal
//         open={showCashbackModal}
//         onClose={() => setShowCashbackModal(false)}
//         cashback={cashbackAmount}
//         userId={userId}
//       />
//       <SpinWheelModal
//         open={showSpinModal}
//         onClose={() => setShowSpinModal(false)}
//         userId={userId}
//       />
//     </>
//   );
// };

// // Modern Quick Action
// const QuickAction = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
//   <div className="flex flex-col items-center gap-2 p-4 rounded-3xl hover:bg-gray-50 active:bg-gray-100 transition-all cursor-pointer group">
//     <div className="w-14 h-14 bg-white shadow border border-gray-100 rounded-2xl flex items-center justify-center text-zinc-700 group-hover:scale-110 transition-transform">
//       {icon}
//     </div>
//     <span className="text-xs font-medium text-center text-gray-700">{label}</span>
//   </div>
// );

// // Modern Menu Item with smooth hover
// const MenuItem = ({
//   icon,
//   text,
//   to,
//   onClick,
// }: {
//   icon: React.ReactNode;
//   text: string;
//   to: string;
//   onClick?: () => void;
// }) => (
//   <Link to={to} onClick={onClick}>
//     <div className="group flex items-center gap-4 px-7 py-4 hover:bg-zinc-50 active:bg-zinc-100 border-b border-gray-100 transition-all">
//       <div className="text-zinc-600 group-hover:text-violet-600 transition-colors">
//         {icon}
//       </div>
//       <span className="font-medium text-gray-900 flex-1">{text}</span>
//       <ArrowRight className="h-4 w-4 text-gray-300 group-hover:text-gray-400 transition-colors" />
//     </div>
//   </Link>
// );

// export default Navbar;




