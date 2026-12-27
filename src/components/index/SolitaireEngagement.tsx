import { Link } from "react-router-dom";
import iconicRing from "@/assets/jewelry/iconic-ring.jpg";

const SolitaireEngagement = () => {
  const isLoggedIn = !!localStorage.getItem("accessToken");

  return (
    <section className="w-full bg-white px-4 pt-2 pb-12">
      {/* Heading */}
      <h2 className="text-[20px] font-normal tracking-[0.01em] text-luxury-ink mb-5">
        Solitaire &amp; Engagement
      </h2>

      {/* Midnight Velvet Spotlight Box */}
      <div className="relative w-full aspect-[4/3.6] overflow-hidden bg-gradient-to-b from-[#071124] via-[#0F2142] to-[#1B345E] flex items-center justify-center group">
        <div
          className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-white/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative w-44 h-44 rounded-lg bg-[#0B162C] border border-white/15 shadow-[0_24px_55px_rgba(0,0,0,0.65)] flex flex-col items-center justify-center p-4 transition-transform duration-700 group-hover:scale-[1.03]">
          <span className="text-[8px] tracking-[0.28em] uppercase text-white/55 mb-2">
            De Beers
          </span>
          <div className="w-28 h-28 rounded-full bg-white/95 p-3 flex items-center justify-center shadow-inner">
            <img
              src={iconicRing}
              alt="Emerald-cut diamond engagement ring"
              className="w-full h-full object-contain rounded-full"
            />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#071124]/80 to-transparent" />
      </div>

      {/* Centered Underlined Link */}
      <div className="text-center pt-6">
        <Link
          to={isLoggedIn ? "/task" : "/login"}
          className="inline-block text-[14px] tracking-[0.02em] text-luxury-ink border-b border-luxury-ink pb-0.5 hover:opacity-60 transition-opacity"
        >
          Engagement Rings
        </Link>
      </div>
    </section>
  );
};

export default SolitaireEngagement;
