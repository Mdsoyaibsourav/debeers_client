import { ArrowRight, ChevronRight, Clock, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import heroSnowglobe from "@/assets/jewelry/hero-snowglobe.jpg";
import talismanPortrait from "@/assets/jewelry/collection-talisman.jpg";

const highlights = [
  { value: "5%", label: "Upline Commission" },
  { value: "3x–7x", label: "Order Potential" },
  { value: "72h", label: "Promotion Window" },
  { value: "24/7", label: "Concierge Support" },
];

const cashInSteps = [
  {
    step: "01",
    title: "Request Details",
    text: "Open the Contact Us page and confirm the transfer details with Client Service.",
  },
  {
    step: "02",
    title: "Transfer Amount",
    text: "Send the specified amount to the account number provided by Client Service.",
  },
  {
    step: "03",
    title: "Verify & Confirm",
    text: "Submit a screenshot of the successful transaction and ensure the recipient name and amount match exactly.",
  },
];

const orderTiers = [
  {
    tier: "Falcon Order",
    multiplier: "3x",
    note: "Rare · 0–2 chances per round",
    text: "A Smart Falcon Order allows consultants to earn up to 3x the incentive. Exceptionally limited in each round.",
  },
  {
    tier: "Premium Order",
    multiplier: "6x–7x",
    note: "Higher-value creations",
    text: "Premium Orders offer 6x–7x profit opportunities. Submit and complete them properly to finish the round successfully.",
  },
  {
    tier: "Luxury Order",
    multiplier: "0.1%",
    note: "VIP Level 5 and above",
    text: "The highest stage within the system — exclusive promotions appearing at elevated tiers with a 0.1% chance.",
  },
];

export default function AboutUs() {
  return (
    <div className="min-h-[82vh] bg-white text-luxury-ink max-w-[500px] mx-auto">
      {/* Breadcrumb */}
      <div className="px-5 py-3.5 border-b border-luxury-border">
        <div className="flex items-center text-[10.5px] tracking-[0.14em] uppercase text-luxury-muted">
          <Link to="/" className="hover:text-luxury-ink transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 mx-1.5" strokeWidth={1.3} />
          <span className="text-luxury-ink">About Us</span>
        </div>
      </div>

      {/* Full-bleed Hero — mirrors the home page campaign block */}
      <section className="w-full bg-white">
        <div className="relative w-full aspect-[4/3.4] overflow-hidden bg-[#EAE5DC]">
          <img
            src={heroSnowglobe}
            alt="De Beers festive jewellery campaign"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-0 right-0 text-center text-white px-6">
            <p className="text-[10px] tracking-[0.3em] uppercase text-white/80 mb-1.5">
              The Maison
            </p>
            <p
              className="text-[22px] leading-tight tracking-[0.12em] uppercase font-normal"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Crafted for Our Members
            </p>
          </div>
        </div>

        <div className="px-6 pt-9 pb-10 text-center bg-white border-b border-luxury-border">
          <p className="text-[12.5px] tracking-[0.24em] uppercase text-luxury-ink font-medium mb-3">
            ABOUT US
          </p>
          <h1
            className="text-[32px] leading-[1.16] tracking-[0.06em] font-normal uppercase text-luxury-ink max-w-[380px] mx-auto"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            A World of Consultant Privileges
          </h1>
          <p className="text-[12.5px] text-luxury-muted mt-4 max-w-[330px] mx-auto leading-[1.7]">
            Understanding consultant privileges, cash-in procedures, and
            exclusive order tiers — curated with clarity at every step.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 mt-7 px-10 py-3.5 border border-luxury-ink bg-luxury-ink text-white text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-white hover:text-luxury-ink transition-colors"
          >
            Contact Concierge
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.4} />
          </Link>
        </div>
      </section>

      {/* At a Glance — editorial stat strip */}
      <section className="px-5 py-8 bg-[#FAFAFA] border-b border-luxury-border">
        <p className="text-[10px] tracking-[0.26em] uppercase text-luxury-muted text-center mb-5">
          At a Glance
        </p>
        <div className="grid grid-cols-2 gap-px bg-luxury-border border border-luxury-border">
          {highlights.map((item) => (
            <div key={item.label} className="bg-white px-4 py-5 text-center">
              <p
                className="text-[26px] leading-none text-luxury-ink font-normal"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {item.value}
              </p>
              <p className="text-[9.5px] tracking-[0.16em] uppercase text-luxury-muted mt-2">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Consultant Mode — editorial split feature */}
      <section className="px-5 py-10 bg-white border-b border-luxury-border">
        <div className="relative aspect-[4/4.6] overflow-hidden bg-[#F5F4F2] mb-6 group">
          <img
            src={talismanPortrait}
            alt="De Beers Talisman pendant worn on a black turtleneck"
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          <span className="absolute bottom-5 left-5 text-[9.5px] tracking-[0.24em] uppercase text-white">
            01 · Consultant Mode
          </span>
        </div>

        <p className="text-[10px] tracking-[0.26em] uppercase text-luxury-muted mb-2">
          Build Your Circle
        </p>
        <h2
          className="text-[24px] leading-[1.2] tracking-[0.06em] uppercase font-normal text-luxury-ink"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Share the Maison, Earn Together
        </h2>
        <div className="mt-4 space-y-3 text-[12.5px] text-luxury-muted leading-[1.75]">
          <p>
            Platform users can invite others to join as consultants using an
            invitation code. Once they join, they become part of your downline.
          </p>
          <p>
            As an upline, you will receive a{" "}
            <strong className="text-luxury-ink font-medium">
              5% commission
            </strong>{" "}
            from the earnings of your Senior Consultants in your downline.
          </p>
          <p>
            Commissions are automatically credited to your platform account and
            can be tracked in the Team Report. All consultants and downlines
            enjoy the same commission structure and rewards — building a team
            never reduces your personal earnings.
          </p>
        </div>

        <div className="mt-6 flex items-center gap-3 px-4 py-3.5 bg-[#FAFAFA] border-l-2 border-luxury-ink">
          <Sparkles className="w-4 h-4 text-luxury-ink shrink-0" strokeWidth={1.4} />
          <p className="text-[11px] tracking-[0.06em] text-luxury-ink leading-relaxed">
            Your invitation code grows your downline without affecting personal
            commissions.
          </p>
        </div>
      </section>

      {/* Cash-In — numbered steps */}
      <section className="px-5 py-10 bg-[#FAFAFA] border-b border-luxury-border">
        <p className="text-[10px] tracking-[0.26em] uppercase text-luxury-muted text-center mb-2">
          02 · Cash In
        </p>
        <h2
          className="text-[24px] leading-[1.2] tracking-[0.06em] uppercase font-normal text-luxury-ink text-center"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Seamless Remittance
        </h2>
        <p className="text-[12px] text-luxury-muted text-center mt-3 leading-relaxed max-w-[330px] mx-auto">
          Cash-in is completed through the &ldquo;Contact Us&rdquo; page, where
          Client Service assists with the remittance process.
        </p>

        <div className="mt-7 space-y-px bg-luxury-border border border-luxury-border">
          {cashInSteps.map((item) => (
            <div key={item.step} className="bg-white px-5 py-4 flex gap-4">
              <span
                className="text-[22px] leading-none text-luxury-ink shrink-0 w-8"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {item.step}
              </span>
              <div>
                <p className="text-[11px] tracking-[0.16em] uppercase font-medium text-luxury-ink">
                  {item.title}
                </p>
                <p className="text-[11.5px] text-luxury-muted leading-[1.65] mt-1">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 p-4 bg-white border border-luxury-border">
          <p className="text-[10px] tracking-[0.2em] uppercase text-luxury-ink mb-2">
            Important Notes
          </p>
          <ul className="space-y-1.5 text-[11.5px] text-luxury-muted leading-relaxed list-disc pl-4">
            <li>Contact online Client Service if you encounter any issues.</li>
            <li>
              Account details may be updated periodically — always verify the
              latest details before transferring.
            </li>
            <li>Double-check all account details carefully to avoid errors.</li>
          </ul>
        </div>
      </section>

      {/* Order Tiers — visual tier cards */}
      <section className="px-5 py-10 bg-white border-b border-luxury-border">
        <p className="text-[10px] tracking-[0.26em] uppercase text-luxury-muted text-center mb-2">
          03 · Order Tiers
        </p>
        <h2
          className="text-[24px] leading-[1.2] tracking-[0.06em] uppercase font-normal text-luxury-ink text-center"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Exclusive Opportunities
        </h2>

        <div className="mt-7 space-y-3">
          {orderTiers.map((item, index) => (
            <div
              key={item.tier}
              className={`border px-5 py-5 ${
                index === 2
                  ? "bg-luxury-ink text-white border-luxury-ink"
                  : "bg-white text-luxury-ink border-luxury-border"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p
                    className={`text-[10px] tracking-[0.22em] uppercase ${
                      index === 2 ? "text-white/60" : "text-luxury-muted"
                    }`}
                  >
                    0{index + 1} · {item.note}
                  </p>
                  <h3
                    className="text-[20px] tracking-[0.06em] uppercase font-normal mt-1"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {item.tier}
                  </h3>
                </div>
                <span
                  className={`text-[26px] leading-none shrink-0 ${
                    index === 2 ? "text-[#C9B795]" : "text-luxury-ink"
                  }`}
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {item.multiplier}
                </span>
              </div>
              <p
                className={`text-[11.5px] leading-[1.7] mt-3 ${
                  index === 2 ? "text-white/75" : "text-luxury-muted"
                }`}
              >
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Frozen Orders — service notice */}
      <section className="px-5 py-10 bg-[#FAFAFA] border-b border-luxury-border">
        <div className="flex items-start gap-3.5">
          <ShieldCheck
            className="w-5 h-5 text-luxury-ink shrink-0 mt-0.5"
            strokeWidth={1.3}
          />
          <div>
            <p className="text-[10px] tracking-[0.26em] uppercase text-luxury-muted mb-1.5">
              04 · About Frozen Orders
            </p>
            <h2
              className="text-[22px] leading-[1.2] tracking-[0.06em] uppercase font-normal text-luxury-ink"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Order Status &amp; Release
            </h2>
            <p className="text-[12px] text-luxury-muted leading-[1.75] mt-3">
              Promotions not submitted after receiving an order remain in
              &ldquo;Processing&rdquo;. Simply complete the outstanding promotion
              to proceed. A promotion may be temporarily frozen when assigned an
              exclusive system promotion — once completed, the task is released.
            </p>
            <div className="mt-4 px-4 py-3 bg-white border border-luxury-border flex gap-2.5">
              <Clock
                className="w-4 h-4 text-luxury-ink shrink-0 mt-0.5"
                strokeWidth={1.4}
              />
              <p className="text-[11.5px] text-luxury-muted leading-[1.6]">
                <strong className="text-luxury-ink font-medium">Note:</strong> If
                the exclusive promotion is not completed within 72 hours, your
                account Honor Score will be lowered and a 50% cash in of the
                insufficient amount is required to lift the freeze status.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Concierge Band */}
      <section className="px-5 py-10 bg-white text-center">
        <p className="text-[10px] tracking-[0.26em] uppercase text-luxury-muted mb-2">
          Personal Assistance
        </p>
        <h2
          className="text-[24px] leading-[1.2] tracking-[0.06em] uppercase font-normal text-luxury-ink"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          At Your Service
        </h2>
        <p className="text-[12px] text-luxury-muted mt-3 max-w-[300px] mx-auto leading-relaxed">
          Our concierge team is ready to guide you through orders, remittance,
          and every privilege of membership.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center gap-2 mt-6 px-10 py-3.5 border border-luxury-ink bg-luxury-ink text-white text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-white hover:text-luxury-ink transition-colors"
        >
          Contact Concierge
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.4} />
        </Link>
      </section>
    </div>
  );
}
