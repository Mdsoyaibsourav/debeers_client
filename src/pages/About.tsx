import { ArrowRight, ChevronRight, Clock, Gift, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import aboutImage from "@/assets/jewelry/collection-talisman.jpg";

const highlights = [
  { value: "5%", label: "Upline Commission" },
  { value: "0–2", label: "Falcon Chances / Round" },
  { value: "72h", label: "Exclusive Promotion Window" },
  { value: "0.1%", label: "Luxury Order Chance" },
];

const cashInSteps = [
  "Transfer the specified amount to the account number provided by the platform’s Client Service.",
  "Submit a screenshot of the successful transaction for verification.",
  "Ensure that the recipient’s name and the transfer amount match the details provided by Client Support.",
];

const importantNotes = [
  "If you encounter any issues during the cash-in process, please contact the on-duty online Client Service for assistance.",
  "The platform may update its cash-in account details from time to time. Always verify the latest account information before making a transfer.",
  "Due to high transaction volumes, carefully double-check the account details to avoid errors.",
  "For any questions or assistance, please contact the platform’s online Client Service.",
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

      {/* Hero — full-bleed campaign image with editorial caption */}
      <section className="w-full bg-white">
        <div className="relative w-full aspect-[4/3.4] overflow-hidden bg-[#EAE5DC]">
          <img
            src={aboutImage}
            alt="About Us"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
          <div className="absolute bottom-7 left-0 right-0 text-center text-white px-6">
            <p className="text-[10px] tracking-[0.3em] uppercase text-white/80 mb-2">
              The Maison
            </p>
            <h1
              className="text-[30px] leading-[1.15] tracking-[0.1em] uppercase font-normal"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              About Us
            </h1>
          </div>
        </div>

        <div className="px-6 pt-9 pb-10 text-center border-b border-luxury-border">
          <p className="text-[12.5px] tracking-[0.24em] uppercase text-luxury-ink font-medium mb-3">
            THE MAISON
          </p>
          <h2
            className="text-[30px] leading-[1.16] tracking-[0.06em] font-normal uppercase text-luxury-ink max-w-[380px] mx-auto"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Consultant Privileges &amp; Order Tiers
          </h2>
          <p className="text-[12.5px] text-luxury-muted mt-4 max-w-[340px] mx-auto leading-[1.75]">
            A clear guide to building your downline, completing cash-in,
            releasing frozen promotions, and understanding every order tier.
          </p>
        </div>
      </section>

      {/* At a Glance */}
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
              <p className="text-[9px] tracking-[0.14em] uppercase text-luxury-muted mt-2">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 1. About Consultant Mode */}
      <section className="px-5 py-10 bg-white border-b border-luxury-border">
        <div className="flex items-center gap-3 mb-3">
          <span
            className="text-[22px] leading-none text-luxury-ink"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            01
          </span>
          <span className="h-px flex-1 bg-luxury-border" />
          <Sparkles className="w-4 h-4 text-luxury-muted" strokeWidth={1.3} />
        </div>
        <p className="text-[10px] tracking-[0.26em] uppercase text-luxury-muted mb-1.5">
          Build Your Downline
        </p>
        <h2
          className="text-[24px] leading-[1.2] tracking-[0.06em] uppercase font-normal text-luxury-ink"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          About Consultant Mode
        </h2>
        <div className="mt-5 space-y-4 text-[12.5px] text-luxury-muted leading-[1.8]">
          <p>
            Platform users can invite others to join as consultants using an
            invitation code. Once they join, they become part of your downline.
          </p>
          <p>
            As an upline, you will receive a{" "}
            <strong className="text-luxury-ink font-medium">5% commission</strong>{" "}
            from the earnings of your Senior Consultants in your downline.
          </p>
          <p>
            The commissions earned by the upline are automatically credited to
            their platform account and can be tracked in the Team Report.
          </p>
          <p>
            All consultants and downlines enjoy the same commission structure
            and rewards. Building a team does not affect your personal
            commissions or individual earnings.
          </p>
        </div>
      </section>

      {/* 2. About Cash In */}
      <section className="px-5 py-10 bg-[#FAFAFA] border-b border-luxury-border">
        <div className="flex items-center gap-3 mb-3">
          <span
            className="text-[22px] leading-none text-luxury-ink"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            02
          </span>
          <span className="h-px flex-1 bg-luxury-border" />
          <ArrowRight className="w-4 h-4 text-luxury-muted" strokeWidth={1.3} />
        </div>
        <p className="text-[10px] tracking-[0.26em] uppercase text-luxury-muted mb-1.5 text-center">
          Remittance Guide
        </p>
        <h2
          className="text-[24px] leading-[1.2] tracking-[0.06em] uppercase font-normal text-luxury-ink text-center"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          About Cash In
        </h2>
        <p className="text-[12.5px] text-luxury-muted leading-[1.8] mt-4">
          Cash-in can be completed through the &ldquo;Contact Us&rdquo; page.
          Simply slide the &ldquo;Start&rdquo; button to be redirected to the
          online Cash-In Client Service, where you will receive assistance with
          the remittance process.
        </p>

        <p className="text-[10px] tracking-[0.2em] uppercase text-luxury-ink mt-7 mb-3">
          Cash-In Steps
        </p>
        <div className="space-y-px bg-luxury-border border border-luxury-border">
          {cashInSteps.map((step, index) => (
            <div key={index} className="bg-white px-4 py-4 flex gap-4">
              <span
                className="text-[20px] leading-none text-luxury-ink shrink-0 w-7"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                0{index + 1}
              </span>
              <p className="text-[12px] text-luxury-muted leading-[1.7]">
                {step}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 p-5 bg-white border border-luxury-border">
          <p className="text-[10px] tracking-[0.2em] uppercase text-luxury-ink mb-3">
            Important Notes
          </p>
          <ul className="space-y-2.5 text-[12px] text-luxury-muted leading-[1.7] list-disc pl-4">
            {importantNotes.map((note, index) => (
              <li key={index}>{note}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. About Frozen */}
      <section className="px-5 py-10 bg-white border-b border-luxury-border">
        <div className="flex items-center gap-3 mb-3">
          <span
            className="text-[22px] leading-none text-luxury-ink"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            03
          </span>
          <span className="h-px flex-1 bg-luxury-border" />
          <ShieldCheck className="w-4 h-4 text-luxury-muted" strokeWidth={1.3} />
        </div>
        <p className="text-[10px] tracking-[0.26em] uppercase text-luxury-muted mb-1.5">
          Promotion Status
        </p>
        <h2
          className="text-[24px] leading-[1.2] tracking-[0.06em] uppercase font-normal text-luxury-ink"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          About Frozen
        </h2>
        <p className="text-[12.5px] text-luxury-muted leading-[1.8] mt-5">
          Promotion are not submitted after receiving a order will be in
          &ldquo;Processing&rdquo;. All you need to do is sliding the
          &ldquo;start&rdquo; button to complete the outstanding Promotion. The
          Promotion will be temporarily frozen because you have been assigned a
          Exclusive promotion by the system. After you complete the Exclusive
          promotion, that task will be release.
        </p>
        <div className="mt-5 px-4 py-4 bg-[#FAFAFA] border-l-2 border-luxury-ink flex gap-3">
          <Clock className="w-4 h-4 text-luxury-ink shrink-0 mt-0.5" strokeWidth={1.4} />
          <p className="text-[12px] text-luxury-muted leading-[1.7]">
            <strong className="text-luxury-ink font-medium">Note:</strong> If you
            are unable to complete the Exclusive promotion within 72 hours, your
            account Honor Score will be lowered and you will have to cash in 50%
            of the insufficient amount in order to lift the freeze status.
          </p>
        </div>
      </section>

      {/* 4. About Orders */}
      <section className="px-5 py-10 bg-[#FAFAFA] border-b border-luxury-border">
        <div className="flex items-center gap-3 mb-3">
          <span
            className="text-[22px] leading-none text-luxury-ink"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            04
          </span>
          <span className="h-px flex-1 bg-luxury-border" />
          <Gift className="w-4 h-4 text-luxury-muted" strokeWidth={1.3} />
        </div>
        <p className="text-[10px] tracking-[0.26em] uppercase text-luxury-muted mb-1.5 text-center">
          Reward Tiers
        </p>
        <h2
          className="text-[24px] leading-[1.2] tracking-[0.06em] uppercase font-normal text-luxury-ink text-center"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          About Orders
        </h2>

        <div className="mt-7 space-y-4">
          {/* Falcon Order */}
          <div className="bg-white border border-luxury-border px-5 py-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[9.5px] tracking-[0.2em] uppercase text-luxury-muted">
                  01 · Rare Reward
                </p>
                <h3
                  className="text-[20px] tracking-[0.06em] uppercase font-normal text-luxury-ink mt-1"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  1. Falcon Order
                </h3>
              </div>
              <span
                className="text-[26px] leading-none text-luxury-ink shrink-0"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                3x
              </span>
            </div>
            <p className="text-[12px] text-luxury-muted leading-[1.8] mt-3">
              A Smart Falcon Order is a reward that allows all Consultant to
              earn more profit and is developed by traders, so members and
              Consultant can earn up to 3 times the Incentive. This is very rare
              and Consultant only have Zero (0-2) to two (maximum) chances in
              each round to get this reward.
            </p>
          </div>

          {/* Premium Order */}
          <div className="bg-white border border-luxury-border px-5 py-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[9.5px] tracking-[0.2em] uppercase text-luxury-muted">
                  02 · Higher-Value Creations
                </p>
                <h3
                  className="text-[20px] tracking-[0.06em] uppercase font-normal text-luxury-ink mt-1"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  2. Premium Order
                </h3>
              </div>
              <span
                className="text-[26px] leading-none text-luxury-ink shrink-0"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                6x–7x
              </span>
            </div>
            <div className="mt-3 space-y-3 text-[12px] text-luxury-muted leading-[1.8]">
              <p>
                A Premium Order offers 6x–7x profit opportunities. These orders
                usually involve higher-value products and provide a greater
                chance of earning significant profits.
              </p>
              <p>
                If you receive a Premium Order while snatching on a user account,
                it is very important to complete and submit it properly to
                finish the snatch successfully.
              </p>
              <p>
                This is a special type of order that does not appear all the
                time. Its value and benefits can only be fully understood after
                submitting and completing the snatch. The opportunity to receive
                this Premium Order usually comes at the final stage of the
                snatching process.
              </p>
            </div>
          </div>

          {/* Luxury Order */}
          <div className="bg-luxury-ink text-white border border-luxury-ink px-5 py-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[9.5px] tracking-[0.2em] uppercase text-white/60">
                  03 · VIP Level 5 · Final Stage
                </p>
                <h3
                  className="text-[20px] tracking-[0.06em] uppercase font-normal mt-1"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  3. Luxury Order
                </h3>
              </div>
              <span
                className="text-[26px] leading-none text-[#C9B795] shrink-0"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                0.1%
              </span>
            </div>
            <div className="mt-3 space-y-3 text-[12px] text-white/75 leading-[1.8]">
              <div>
                <p className="text-white font-medium tracking-[0.06em]">
                  Why have Luxury promotion?
                </p>
                <p className="mt-1">
                  Suppliers want to increase the exposure of their attraction
                  Promotion package and also want to attract more agents to help
                  increase the visibility of their attraction Promotion package,
                  which can help them increase sales and Promotion rate, so they
                  create Exclusive promotion.
                </p>
              </div>
              <p>
                A Luxury Order appears when the snatching amount becomes
                significantly higher. After upgrading your level to VIP Level 5,
                this type of order may be displayed in your account.
              </p>
              <p>
                To complete a Luxury Order, you must submit it properly. It is
                available only at the highest level and is considered the final
                stage within the system.
              </p>
              <p>
                Luxury Orders are very rare, with only a 0.1% chance of appearing
                after upgrading to VIP Level 5.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-5 py-10 bg-white text-center">
        <p className="text-[10px] tracking-[0.26em] uppercase text-luxury-muted mb-2">
          Personal Assistance
        </p>
        <h2
          className="text-[24px] leading-[1.2] tracking-[0.06em] uppercase font-normal text-luxury-ink"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Contact Client Service
        </h2>
        <p className="text-[12px] text-luxury-muted mt-3 max-w-[310px] mx-auto leading-[1.7]">
          For any questions or assistance during the cash-in process, reach the
          on-duty online Client Service.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center gap-2 mt-6 px-10 py-3.5 border border-luxury-ink bg-luxury-ink text-white text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-white hover:text-luxury-ink transition-colors"
        >
          Contact Us
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.4} />
        </Link>
      </section>
    </div>
  );
}
