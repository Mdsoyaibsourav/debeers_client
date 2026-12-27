const stats = [
  { number: "50K+", label: "Happy Customers" },
  { number: "10K+", label: "Products Delivered" },
  { number: "4.9", label: "Average Rating" },
  { number: "24/7", label: "Customer Support" },
];

const TrustStats = () => {
  return (
    <section className="w-full bg-[#FAFAFA] border-y border-luxury-border px-5 py-10">
      <div className="text-center mb-7">
        <p className="text-[10px] tracking-[0.22em] uppercase text-luxury-muted mb-1.5">
          Why Choose De Beers
        </p>
        <h2 className="text-[18px] font-light tracking-[0.06em] uppercase text-luxury-ink">
          Trusted Worldwide
        </h2>
      </div>

      <div className="grid grid-cols-2 border-t border-l border-luxury-border">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white border-r border-b border-luxury-border py-6 px-3 text-center"
          >
            <div
              className="text-[28px] leading-none font-normal tracking-[0.04em] text-luxury-ink"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              {stat.number}
            </div>
            <div className="text-[10px] tracking-[0.14em] uppercase text-luxury-muted mt-2">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustStats;
