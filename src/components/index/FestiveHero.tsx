import { Link } from "react-router-dom";
import heroVideo from "@/assets/videos/aa0dcc77-28d6-41ec-89e4-21eeb8f5eaa1.webm";
import heroSnowglobe from "@/assets/jewelry/hero-snowglobe.jpg";

const FestiveHero = () => {
  const isLoggedIn = !!localStorage.getItem("accessToken");

  return (
    <section className="w-full bg-white">
      {/* Full-bleed Hero Campaign Video */}
      <div className="relative w-full aspect-[4/4.2] overflow-hidden bg-[#EAE5DC]">
        <video
          src={heroVideo}
          poster={heroSnowglobe}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Editorial Text Block */}
      <div className="px-6 pt-9 pb-12 text-center bg-white">
        <p className="text-[10.5px] tracking-[0.24em] uppercase text-luxury-ink font-medium mb-3">
          Gifts
        </p>
        <h1 className="text-[32px] leading-[1.16] tracking-[0.06em] font-light uppercase text-luxury-ink max-w-[380px] mx-auto">
          Home of the Festive Season
        </h1>
        <Link
          to={isLoggedIn ? "/task" : "/login"}
          className="inline-block mt-6 text-[13px] tracking-[0.04em] text-luxury-ink border-b border-luxury-ink pb-0.5 hover:opacity-60 transition-opacity"
        >
          Discover our Selection
        </Link>
      </div>
    </section>
  );
};

export default FestiveHero;
