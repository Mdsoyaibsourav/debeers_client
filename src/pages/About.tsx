import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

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

      {/* Editorial Header */}
      <section className="px-6 pt-10 pb-8 text-center bg-white border-b border-luxury-border">
        <p className="text-[10px] tracking-[0.26em] uppercase text-luxury-muted mb-2.5">
          The Maison
        </p>
        <h1
          className="text-[28px] leading-[1.15] tracking-[0.06em] font-normal uppercase text-luxury-ink"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          About Us
        </h1>
        <p className="text-[12.5px] text-luxury-muted mt-3 max-w-[300px] mx-auto leading-relaxed">
          Understanding consultant privileges, cash-in procedures, and exclusive
          order tiers.
        </p>
      </section>

      {/* Accordion Section */}
      <div className="px-6 py-8">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem
            value="consultant-mode"
            className="border-b border-luxury-border"
          >
            <AccordionTrigger className="py-5 text-[12px] tracking-[0.16em] uppercase font-medium text-luxury-ink hover:no-underline">
              01. Consultant Mode
            </AccordionTrigger>
            <AccordionContent className="pb-6 text-[12.5px] text-luxury-muted leading-[1.7] space-y-3">
              <p>
                Platform users can invite others to join as consultants using an
                invitation code. Once they join, they become part of your
                downline.
              </p>
              <p>
                As an upline, you will receive a{" "}
                <strong className="text-luxury-ink font-medium">
                  5% commission
                </strong>{" "}
                from the earnings of your Senior Consultants in your downline.
              </p>
              <p>
                The commissions earned by the upline are automatically credited
                to their platform account and can be tracked in the Team Report.
              </p>
              <p>
                All consultants and downlines enjoy the same commission
                structure and rewards. Building a team does not affect your
                personal commissions or individual earnings.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="cash-in"
            className="border-b border-luxury-border"
          >
            <AccordionTrigger className="py-5 text-[12px] tracking-[0.16em] uppercase font-medium text-luxury-ink hover:no-underline">
              02. About Cash In
            </AccordionTrigger>
            <AccordionContent className="pb-6 text-[12.5px] text-luxury-muted leading-[1.7] space-y-3">
              <p>
                Cash-in can be completed through the &ldquo;Contact Us&rdquo;
                page, where Client Service provides assistance with the
                remittance process.
              </p>
              <p className="text-luxury-ink font-medium text-[11px] tracking-[0.12em] uppercase pt-1">
                Cash-In Steps
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  Transfer the specified amount to the account number provided
                  by Client Service.
                </li>
                <li>
                  Submit a screenshot of the successful transaction for
                  verification.
                </li>
                <li>
                  Ensure the recipient&apos;s name and transfer amount match the
                  provided details.
                </li>
              </ul>
              <p className="text-luxury-ink font-medium text-[11px] tracking-[0.12em] uppercase pt-1">
                Important Notes
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  If you encounter any issues, please contact online Client
                  Service.
                </li>
                <li>
                  Account details may be updated periodically. Always verify the
                  latest details before making a transfer.
                </li>
                <li>
                  Double-check all account details carefully to avoid errors.
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="frozen"
            className="border-b border-luxury-border"
          >
            <AccordionTrigger className="py-5 text-[12px] tracking-[0.16em] uppercase font-medium text-luxury-ink hover:no-underline">
              03. About Frozen Orders
            </AccordionTrigger>
            <AccordionContent className="pb-6 text-[12.5px] text-luxury-muted leading-[1.7] space-y-3">
              <p>
                Promotions not submitted after receiving an order remain in
                &ldquo;Processing&rdquo;. Simply complete the outstanding
                promotion to proceed. A promotion may be temporarily frozen when
                assigned an exclusive system promotion — once completed, the
                task is released.
              </p>
              <p>
                <strong className="text-luxury-ink font-medium">Note:</strong>{" "}
                If you are unable to complete the exclusive promotion within 72
                hours, your account Honor Score will be lowered and a 50% cash
                in of the insufficient amount is required to lift the freeze
                status.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="orders"
            className="border-b border-luxury-border"
          >
            <AccordionTrigger className="py-5 text-[12px] tracking-[0.16em] uppercase font-medium text-luxury-ink hover:no-underline">
              04. About Orders
            </AccordionTrigger>
            <AccordionContent className="pb-6 text-[12.5px] text-luxury-muted leading-[1.7] space-y-5">
              <div>
                <p className="text-luxury-ink font-medium text-[11px] tracking-[0.12em] uppercase mb-1.5">
                  1. Falcon Order
                </p>
                <p>
                  A Smart Falcon Order allows consultants to earn up to 3x the
                  incentive. This is very rare, with 0 to 2 maximum chances in
                  each round.
                </p>
              </div>

              <div>
                <p className="text-luxury-ink font-medium text-[11px] tracking-[0.12em] uppercase mb-1.5">
                  2. Premium Order
                </p>
                <p>
                  A Premium Order offers 6x–7x profit opportunities involving
                  higher-value creations. When assigned, submit and complete it
                  properly to finish the round successfully.
                </p>
              </div>

              <div>
                <p className="text-luxury-ink font-medium text-[11px] tracking-[0.12em] uppercase mb-1.5">
                  3. Luxury Order
                </p>
                <p>
                  Luxury Orders appear at higher tiers after upgrading to VIP
                  Level 5. These exclusive promotions are exceptionally rare
                  (0.1% chance) and represent the highest stage within the
                  system.
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <div className="pt-8 text-center">
          <Link
            to="/contact"
            className="inline-block px-8 py-3 border border-luxury-ink text-luxury-ink text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-luxury-ink hover:text-white transition-colors"
          >
            Contact Concierge
          </Link>
        </div>
      </div>
    </div>
  );
}
