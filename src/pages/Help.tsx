import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Help() {
  return (
    <div className="min-h-[82vh] bg-white text-luxury-ink max-w-[500px] mx-auto">
      {/* Breadcrumb */}
      <div className="px-5 py-3.5 border-b border-luxury-border">
        <div className="flex items-center text-[10.5px] tracking-[0.14em] uppercase text-luxury-muted">
          <Link to="/" className="hover:text-luxury-ink transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 mx-1.5" strokeWidth={1.3} />
          <span className="text-luxury-ink">Help</span>
        </div>
      </div>

      {/* Editorial Header */}
      <section className="px-6 pt-10 pb-8 text-center border-b border-luxury-border bg-[#FAFAFA]">
        <p className="text-[10px] tracking-[0.24em] uppercase text-luxury-muted mb-2">
          Client Services
        </p>
        <h1 className="text-[24px] leading-[1.2] tracking-[0.08em] font-light uppercase text-luxury-ink">
          Help &amp; Support
        </h1>
        <p className="text-[12px] text-luxury-muted mt-2 max-w-[300px] mx-auto leading-relaxed">
          Essential guidance on the De Beers platform, member curations, and
          withdrawals.
        </p>
      </section>

      {/* Accordion Section */}
      <div className="px-6 py-8">
        <Accordion type="single" collapsible className="w-full">
          {/* 1. Platform */}
          <AccordionItem
            value="platform"
            className="border-b border-luxury-border"
          >
            <AccordionTrigger className="py-5 text-[12px] tracking-[0.16em] uppercase font-medium text-luxury-ink hover:no-underline">
              01. Platform Overview
            </AccordionTrigger>
            <AccordionContent className="pb-6 text-[12.5px] text-luxury-muted leading-[1.7] space-y-3">
              <p>
                1. De Beers London helps members participate in curated fine
                jewellery showcases with streamlined workflows and rapid order
                confirmations.
              </p>
              <p>
                2. The platform provides transparent curation records and real
                member reviews to maintain confidence across every selection.
              </p>
              <p>
                3. Real-time account analytics help members track daily
                progress, commissions, and reward tiers clearly.
              </p>
              <p>
                4. De Beers connects with regional partners and concierge services
                for reliable cross-border support.
              </p>
              <p className="pt-1 text-luxury-ink font-medium text-[11px] tracking-[0.12em] uppercase">
                Key Benefits
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Streamlined daily curation and clear reward tracking.</li>
                <li>Verified customer reviews and transparent records.</li>
                <li>Dedicated 24/7 concierge support for member accounts.</li>
              </ul>
            </AccordionContent>
          </AccordionItem>

          {/* 2. Cash Out */}
          <AccordionItem
            value="cashout"
            className="border-b border-luxury-border"
          >
            <AccordionTrigger className="py-5 text-[12px] tracking-[0.16em] uppercase font-medium text-luxury-ink hover:no-underline">
              02. Cash Out Policy
            </AccordionTrigger>
            <AccordionContent className="pb-6 text-[12.5px] text-luxury-muted leading-[1.7] space-y-3">
              <p>
                1. After completing each set of orders, you may submit{" "}
                <strong className="text-luxury-ink font-medium">
                  Cash Out
                </strong>{" "}
                once only. Please bind your bank or wallet information before
                submitting a request.
              </p>
              <p>
                2. Enter your desired withdrawal amount, click{" "}
                <strong className="text-luxury-ink font-medium">
                  &ldquo;Cash Out&rdquo;
                </strong>
                , and confirm with your Cash Out password. Arrival times depend
                on your bank&apos;s processing schedule.
              </p>
              <p>
                3. Accounts may not retain remaining funds exceeding{" "}
                <strong className="text-luxury-ink font-medium">
                  100,000 taka
                </strong>{" "}
                after applying for Cash Out.
              </p>
              <p>
                4. Cash Out hours are{" "}
                <strong className="text-luxury-ink font-medium">
                  10:00 AM to 10:00 PM
                </strong>
                . Only one request is permitted per day.
              </p>
              <p>
                5. The maximum single Cash Out amount is{" "}
                <strong className="text-luxury-ink font-medium">
                  10,000,000 taka
                </strong>
                .
              </p>
              <p>
                6. If a first Cash Out exceeds{" "}
                <strong className="text-luxury-ink font-medium">
                  500,000 taka
                </strong>
                , a one-time{" "}
                <strong className="text-luxury-ink font-medium">
                  50% security deposit
                </strong>{" "}
                is required for verification. Withdrawals process after 1 hour.
              </p>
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
