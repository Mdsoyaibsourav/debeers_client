import { Link } from "react-router-dom";
import collectionTalisman from "@/assets/jewelry/collection-talisman.jpg";
import iconicRing from "@/assets/jewelry/iconic-ring.jpg";
import iconicEarrings from "@/assets/jewelry/iconic-earrings.jpg";

const EditorialBanners = () => {
  return (
    <section className="w-full bg-white px-4 pb-12 space-y-4">
      {/* Banner 1: Shop the Look */}
      <div className="relative w-full aspect-[4/4.3] overflow-hidden bg-[#ECEAE6] group">
        <img
          src={collectionTalisman}
          alt="Model wearing De Beers diamond pendant necklace"
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        <div className="absolute bottom-7 left-0 right-0 flex justify-center">
          <Link
            to="/product"
            className="px-7 py-2.5 rounded-full bg-white text-luxury-ink text-[11px] tracking-[0.16em] uppercase font-medium shadow-sm hover:bg-luxury-ink hover:text-white transition-colors"
          >
            Shop the Look
          </Link>
        </div>
      </div>

      {/* Banner 2: Shop Jewellery (Moody Midnight-Blue Festive Vignette) */}
      <div className="relative w-full aspect-square overflow-hidden bg-gradient-to-b from-[#081226] via-[#12264A] to-[#1D355D] flex flex-col items-center justify-center px-6 group">
        {/* Subtle Starry Shimmer */}
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <span className="absolute top-[14%] left-[18%] w-1 h-1 rounded-full bg-white" />
          <span className="absolute top-[22%] right-[20%] w-0.5 h-0.5 rounded-full bg-white/80" />
          <span className="absolute top-[10%] right-[38%] w-1 h-1 rounded-full bg-[#DCE6F8]" />
          <span className="absolute top-[36%] left-[10%] w-0.5 h-0.5 rounded-full bg-white/70" />
          <span className="absolute top-[28%] right-[12%] w-1 h-1 rounded-full bg-white/60" />
        </div>

        {/* Soft Glowing Arch Frame */}
        <div className="relative w-44 h-56 rounded-t-full border border-[#E6DAC2]/35 bg-gradient-to-b from-[#EBDCC1]/18 via-[#1B2F52]/40 to-[#0C1933]/80 shadow-[0_0_60px_rgba(235,214,173,0.18)] flex items-center justify-center overflow-hidden">
          <img
            src={iconicEarrings}
            alt="Diamond lotus earrings showcase"
            className="w-28 h-28 object-contain rounded-full bg-white/95 p-3 shadow-2xl transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        {/* Flanked Accent Ring */}
        <div className="absolute bottom-20 left-6 w-20 h-20 rounded-full bg-white/95 p-2 shadow-[0_12px_30px_rgba(0,0,0,0.45)] flex items-center justify-center transition-transform duration-700 group-hover:-translate-y-1">
          <img
            src={iconicRing}
            alt="Emerald-cut diamond ring"
            className="w-full h-full object-contain rounded-full"
          />
        </div>

        {/* Flanked Accent Earrings */}
        <div className="absolute bottom-20 right-6 w-20 h-20 rounded-full bg-white/95 p-2 shadow-[0_12px_30px_rgba(0,0,0,0.45)] flex items-center justify-center transition-transform duration-700 group-hover:-translate-y-1">
          <img
            src={iconicEarrings}
            alt="Diamond stud earrings"
            className="w-full h-full object-contain rounded-full"
          />
        </div>

        {/* Glossy Floor Reflection Line */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#081226] via-[#12264A]/65 to-transparent" />

        <div className="absolute bottom-7 left-0 right-0 flex justify-center z-10">
          <Link
            to="/product"
            className="px-7 py-2.5 rounded-full bg-white text-luxury-ink text-[11px] tracking-[0.16em] uppercase font-medium shadow-md hover:bg-[#F3EFE8] transition-colors"
          >
            Shop Jewellery
          </Link>
        </div>
      </div>
    </section>
  );
};

export default EditorialBanners;
