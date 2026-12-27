import { BsTelegram } from "react-icons/bs";
import { IoLogoWhatsapp } from "react-icons/io";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-[82vh] bg-white text-luxury-ink max-w-[500px] mx-auto">
      {/* Editorial Header Banner */}
      <section className="px-6 pt-10 pb-8 text-center bg-white border-b border-luxury-border">
        <p className="text-[10px] tracking-[0.24em] uppercase text-luxury-muted mb-2.5">
          Client Care
        </p>
        <h1
          className="text-[28px] leading-[1.2] tracking-[0.06em] font-normal uppercase text-luxury-ink"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          De Beers Concierge
        </h1>
        <p className="text-[12.5px] text-luxury-muted leading-relaxed mt-3 max-w-[320px] mx-auto">
          Our dedicated specialists are available to assist with your curated
          selections, account inquiries, and private member services.
        </p>
      </section>

      {/* Contact Channels */}
      <section className="px-6 py-10 space-y-4">
        <div className="text-center mb-6">
          <p className="text-[10px] tracking-[0.22em] uppercase text-luxury-muted mb-1">
            Direct Channels
          </p>
          <h2 className="text-[18px] font-light tracking-[0.06em] uppercase text-luxury-ink">
            Connect With Us
          </h2>
        </div>

        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between p-5 border border-luxury-border bg-white hover:border-luxury-ink transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 bg-[#F7F7F7] flex items-center justify-center text-luxury-ink">
              <BsTelegram className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[12px] tracking-[0.16em] uppercase font-medium text-luxury-ink">
                Telegram Support
              </p>
              <p className="text-[11.5px] text-luxury-muted mt-0.5">
                Instant messaging · 24/7 response
              </p>
            </div>
          </div>
          <ArrowRight
            className="w-4 h-4 text-luxury-muted group-hover:text-luxury-ink group-hover:translate-x-0.5 transition-all"
            strokeWidth={1.3}
          />
        </a>

        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between p-5 border border-luxury-border bg-white hover:border-luxury-ink transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 bg-[#F7F7F7] flex items-center justify-center text-luxury-ink">
              <IoLogoWhatsapp className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[12px] tracking-[0.16em] uppercase font-medium text-luxury-ink">
                WhatsApp Concierge
              </p>
              <p className="text-[11.5px] text-luxury-muted mt-0.5">
                Private assistance · Daily hours
              </p>
            </div>
          </div>
          <ArrowRight
            className="w-4 h-4 text-luxury-muted group-hover:text-luxury-ink group-hover:translate-x-0.5 transition-all"
            strokeWidth={1.3}
          />
        </a>

        {/* Knowledge Base Link */}
        <div className="pt-6 text-center">
          <Link
            to="/help"
            className="inline-block text-[11px] tracking-[0.14em] uppercase text-luxury-ink border-b border-luxury-ink pb-0.5 hover:opacity-60 transition-opacity"
          >
            Visit Help &amp; FAQs
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Contact;
