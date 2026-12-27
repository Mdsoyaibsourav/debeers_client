import { Link } from "react-router-dom";
import iconicRing from "@/assets/jewelry/iconic-ring.jpg";

const SolitaireEngagement = () => {
  return (
    <section className="w-full bg-white px-5 pb-12">
      <div className="mb-5 text-center">
        <p className="text-[10px] tracking-[0.22em] uppercase text-luxury-muted mb-1.5">
          Member Rewards
        </p>
        <h2 className="text-[20px] font-light tracking-[0.06em] uppercase text-luxury-ink">
          Solitaire Prestige
        </h2>
      </div>

      {/* Midnight Velvet Spotlight Box */}
      <div className="relative w-full aspect-[4/3.5] overflow-hidden bg-gradient-to-b from-[#071124] via-[#0F2142] to-[#1B345E] flex items-center justify-center group">
        {/* Soft Overhead Spotlight */}
        <div
          className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-white/15 blur-3xl"
          aria-hidden="true"
        />

        {/* Ring Box Frame */}
        <div className="relative w-44 h-44 rounded-lg bg-[#0B162C] border border-white/15 shadow-[0_24px_55px_rgba(0,0,0,0.65)] flex flex-col items-center justify-center p-4 transition-transform duration-700 group-hover:scale-[1.03]">
          <span className="text-[8px] tracking-[0.28em] uppercase text-white/55 mb-2">
            Juwelo
          </span>
          <div className="w-28 h-28 rounded-full bg-white/95 p-3 flex items-center justify-center shadow-inner">
            <img
              src={iconicRing}
              alt="Emerald-cut solitaire diamond ring"
              className="w-full h-full object-contain rounded-full"
            />
          </div>
        </div>

        {/* Glossy Reflection Fade */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#071124]/80 to-transparent" />
      </div>

      {/* Bottom Link */}
      <div className="text-center pt-6">
        <Link
          to="/score"
          className="inline-block text-[12px] tracking-[0.1em] uppercase text-luxury-ink border-b border-luxury-ink pb-0.5 hover:opacity-60 transition-opacity"
        >
          View Score &amp; Rewards
        </Link>
      </div>
    </section>
  );
};

export default SolitaireEngagement;
