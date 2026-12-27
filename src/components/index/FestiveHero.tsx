import { Link } from "react-router-dom";
import heroVideo from "@/assets/videos/aa0dcc77-28d6-41ec-89e4-21eeb8f5eaa1.webm";
import heroSnowglobe from "@/assets/jewelry/hero-snowglobe.jpg";

const HERO_VIDEO_BASE = "https://media.debeers.com/v/debeers/festive-homepage-video-16x9";

const FestiveHero = () => {
  const isLoggedIn = !!localStorage.getItem("accessToken");

  return (
    <section className="w-full bg-white">
      {/* Full-bleed Hero Campaign Video */}
      <div className="relative w-full aspect-[4/4.2] overflow-hidden bg-[#EAE5DC]">
        <video
          poster={heroSnowglobe}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-cover object-center"
        >
          {/* 720p VP9 keeps the tall crop crisp while saving ~8 MB vs the 1080p local file */}
          <source src={`${HERO_VIDEO_BASE}/vp9720p`} type="video/webm" />
          <source src={`${HERO_VIDEO_BASE}/vp9480p`} type="video/webm" />
          <source src={`${HERO_VIDEO_BASE}/webm_480p`} type="video/webm" />
          <source src={`${HERO_VIDEO_BASE}/mp4_480p`} type="video/mp4" />
          {/* Local fallback if the CDN is unavailable */}
          <source src={heroVideo} type="video/webm" />
        </video>
      </div>

      {/* Editorial Text Block */}
      <div className="px-6 pt-9 pb-12 text-center bg-white">
        <p className="text-[12.5px] tracking-[0.24em] uppercase text-luxury-ink font-medium mb-3">
          GRAB ORDER
        </p>
        <h1 className="text-[32px] leading-[1.16] tracking-[0.06em] font-normal uppercase text-luxury-ink max-w-[380px] mx-auto">
          Home of the Festive Season
        </h1>
        <Link
          to={isLoggedIn ? "/task" : "/login"}
          className="inline-flex items-center justify-center mt-7 px-10 py-3.5 border border-luxury-ink bg-luxury-ink text-white text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-white hover:text-luxury-ink transition-colors"
        >
          GRAB ORDER
        </Link>
      </div>
    </section>
  );
};

export default FestiveHero;
