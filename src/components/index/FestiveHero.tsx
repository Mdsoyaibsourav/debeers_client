import { Link } from "react-router-dom";
import heroSnowglobe from "@/assets/jewelry/hero-snowglobe.jpg";

const FestiveHero = () => {
  return (
    <section className="w-full bg-white">
      {/* Full-bleed Hero Campaign Image */}
      <div className="relative w-full aspect-[4/3.6] overflow-hidden bg-[#EAE5DC]">
        <img
          src={heroSnowglobe}
          alt="Juwelo crystalline winter snow globe campaign"
          className="w-full h-full object-cover object-center transition-transform duration-1000 hover:scale-[1.03]"
        />
      </div>

      {/* Editorial Text Block */}
      <div className="px-6 pt-9 pb-12 text-center bg-white">
        <p className="text-[10px] tracking-[0.22em] uppercase text-luxury-ink font-medium mb-3">
          Gifts
        </p>
        <h1 className="text-[28px] leading-[1.2] tracking-[0.06em] font-light uppercase text-luxury-ink max-w-[340px] mx-auto">
          Home of the Festive Season
        </h1>
        <Link
          to="/task"
          className="inline-block mt-5 text-[12px] tracking-[0.04em] text-luxury-ink border-b border-luxury-ink pb-0.5 hover:opacity-60 transition-opacity"
        >
          New Collections
        </Link>
      </div>
    </section>
  );
};

export default FestiveHero;
