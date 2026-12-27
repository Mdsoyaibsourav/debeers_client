import { Link } from "react-router-dom";
import iconicRing from "@/assets/jewelry/iconic-ring.jpg";
import gridHoops from "@/assets/jewelry/grid-hoops.jpg";
import gridStuds from "@/assets/jewelry/grid-studs.jpg";
import gridDewdrop from "@/assets/jewelry/grid-dewdrop.jpg";

const SolitaireEngagement = () => {
  return (
    <section className="w-full bg-white px-4 pt-2 pb-10">
      {/* Heading */}
      <h2 className="text-[20px] font-normal tracking-[0.01em] text-luxury-ink mb-5">
        Solitaire &amp; Engagement
      </h2>

      {/* Midnight Velvet Spotlight Box */}
      <div className="relative w-full aspect-[4/3.6] overflow-hidden bg-gradient-to-b from-[#071124] via-[#0F2142] to-[#1B345E] flex items-center justify-center group">
        {/* Soft Overhead Spotlight */}
        <div
          className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-white/15 blur-3xl"
          aria-hidden="true"
        />

        {/* Ring Box Representation */}
        <div className="relative w-44 h-44 rounded-lg bg-[#0B162C] border border-white/15 shadow-[0_24px_55px_rgba(0,0,0,0.65)] flex flex-col items-center justify-center p-4 transition-transform duration-700 group-hover:scale-[1.03]">
          <span className="text-[8px] tracking-[0.28em] uppercase text-white/55 mb-2">
            Juwelo
          </span>
          <div className="w-28 h-28 rounded-full bg-white/95 p-3 flex items-center justify-center shadow-inner">
            <img
              src={iconicRing}
              alt="Emerald-cut diamond engagement ring"
              className="w-full h-full object-contain rounded-full"
            />
          </div>
        </div>

        {/* Glossy Reflection Fade */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#071124]/80 to-transparent" />
      </div>

      {/* Centered Underlined Link */}
      <div className="text-center py-6">
        <Link
          to="/product"
          className="inline-block text-[14px] tracking-[0.02em] text-luxury-ink border-b border-luxury-ink pb-0.5 hover:opacity-60 transition-opacity"
        >
          Engagement Rings
        </Link>
      </div>

      {/* Secondary Festive Midnight Showcase */}
      <div className="relative w-full aspect-[4/3.4] overflow-hidden bg-gradient-to-b from-[#071022] via-[#102243] to-[#233D6B] flex flex-col items-center justify-center px-6">
        <div className="pointer-events-none absolute inset-0 opacity-65">
          <span className="absolute top-[16%] left-[22%] w-1 h-1 rounded-full bg-white" />
          <span className="absolute top-[24%] right-[18%] w-0.5 h-0.5 rounded-full bg-white/80" />
          <span className="absolute top-[12%] right-[42%] w-1 h-1 rounded-full bg-[#DCE6F8]" />
        </div>

        {/* Curated Trio Display */}
        <div className="relative z-10 flex items-end justify-center gap-3 mb-3">
          <div className="w-20 h-20 rounded-full bg-white/95 p-2 shadow-[0_14px_30px_rgba(0,0,0,0.4)]">
            <img
              src={gridHoops}
              alt="Diamond hoop earrings"
              className="w-full h-full object-contain rounded-full"
            />
          </div>
          <div className="w-24 h-24 rounded-full bg-white p-2.5 shadow-[0_18px_36px_rgba(0,0,0,0.5)] -translate-y-2">
            <img
              src={gridDewdrop}
              alt="Diamond dewdrop necklace"
              className="w-full h-full object-contain rounded-full"
            />
          </div>
          <div className="w-20 h-20 rounded-full bg-white/95 p-2 shadow-[0_14px_30px_rgba(0,0,0,0.4)]">
            <img
              src={gridStuds}
              alt="Diamond solitaire studs"
              className="w-full h-full object-contain rounded-full"
            />
          </div>
        </div>

        <p className="relative z-10 text-[10px] tracking-[0.26em] uppercase text-white/80 mt-2">
          Timeless Creations · London
        </p>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#071022] to-transparent" />
      </div>
    </section>
  );
};

export default SolitaireEngagement;
