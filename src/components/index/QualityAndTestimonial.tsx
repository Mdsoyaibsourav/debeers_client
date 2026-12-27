import { Star } from "lucide-react";

const QualityAndTestimonial = () => {
  return (
    <section className="w-full bg-[#FAFAFA] border-y border-luxury-border px-5 py-12 space-y-10">
      {/* Uncompromising Quality + Designed for a Lifetime */}
      <div className="grid grid-cols-1 gap-6 divide-y divide-luxury-border">
        <div className="text-center pb-1">
          <span className="text-[12px] text-luxury-muted block mb-2">✦</span>
          <h3 className="text-[14px] tracking-[0.14em] uppercase font-normal text-luxury-ink">
            Uncompromising Quality
          </h3>
          <p className="text-[12px] text-luxury-muted leading-relaxed mt-2 max-w-[310px] mx-auto">
            Every piece is crafted with exceptional attention to detail, using
            ethically sourced materials and refined techniques for lasting
            brilliance.
          </p>
        </div>

        <div className="text-center pt-6">
          <span className="text-[14px] text-luxury-muted block mb-2">∞</span>
          <h3 className="text-[14px] tracking-[0.14em] uppercase font-normal text-luxury-ink">
            Designed for a Lifetime
          </h3>
          <p className="text-[12px] text-luxury-muted leading-relaxed mt-2 max-w-[310px] mx-auto">
            Our jewellery is made to be worn, cherished, and passed on —
            timeless designs that remain beautiful through every chapter of
            life.
          </p>
        </div>
      </div>

      {/* Editorial Testimonial */}
      <div className="bg-white border border-luxury-border px-6 py-8 text-center">
        <div className="flex justify-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className="w-3.5 h-3.5 text-luxury-ink fill-luxury-ink"
              strokeWidth={1.2}
            />
          ))}
        </div>

        <p
          className="text-[16px] leading-[1.6] text-luxury-ink italic"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          &ldquo;Absolutely stunning craftsmanship and exceptional quality. The
          jewellery exceeded my expectations and feels truly luxurious.&rdquo;
        </p>

        <div className="mt-5 pt-4 border-t border-luxury-border/70">
          <p className="text-[11px] tracking-[0.16em] uppercase text-luxury-ink font-medium">
            Sarah Chen
          </p>
          <p className="text-[10px] tracking-[0.12em] uppercase text-luxury-muted mt-1">
            Verified Member · 5-Star Rated
          </p>
        </div>
      </div>
    </section>
  );
};

export default QualityAndTestimonial;
