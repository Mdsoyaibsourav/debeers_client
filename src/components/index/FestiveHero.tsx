import { Link } from "react-router-dom";
import heroSnowglobe from "@/assets/jewelry/hero-snowglobe.jpg";

const FestiveHero = () => {
  const isLoggedIn = !!localStorage.getItem("accessToken");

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
      <div className="px-6 pt-8 pb-10 text-center bg-white">
        <p className="text-[10px] tracking-[0.24em] uppercase text-luxury-muted font-medium mb-2.5">
          Juwelo Atelier
        </p>
        <h1 className="text-[26px] leading-[1.2] tracking-[0.06em] font-light uppercase text-luxury-ink max-w-[330px] mx-auto">
          Home of the Festive Season
        </h1>
        <p className="text-[12px] text-luxury-muted mt-3 max-w-[290px] mx-auto leading-relaxed">
          Curate iconic diamond creations daily and unlock exclusive member
          rewards.
        </p>

        <div className="mt-6 flex flex-col items-center gap-3.5">
          <Link
            to={isLoggedIn ? "/task" : "/login"}
            className="w-full max-w-[240px] py-3 bg-luxury-ink text-white text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-[#222222] transition-colors"
          >
            {isLoggedIn ? "Start Task" : "Play Now"}
          </Link>
          <Link
            to="/event"
            className="text-[11px] tracking-[0.08em] uppercase text-luxury-ink border-b border-luxury-ink pb-0.5 hover:opacity-60 transition-opacity"
          >
            Explore Events
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FestiveHero;
