import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Pause, Play } from "lucide-react";
import heroVideo from "@/assets/videos/aa0dcc77-28d6-41ec-89e4-21eeb8f5eaa1.webm";

const HERO_VIDEO_BASE = "https://media.debeers.com/v/debeers/mobile-festive-homepage-4x5";

const FestiveHero = () => {
  const isLoggedIn = !!localStorage.getItem("accessToken");
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <section className="w-full bg-white">
      {/* Full-bleed Hero Campaign Video — 4:5 portrait, matching the De Beers mobile hero */}
      <div className="group relative w-full aspect-[4/4.2] overflow-hidden bg-[#EAE5DC]">
        <video
          ref={videoRef}
          poster={`${HERO_VIDEO_BASE}?protocol=https`}
          autoPlay
          loop
          muted
          controls
          playsInline
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="w-full h-full object-cover object-center"
        >
          <source src={`${HERO_VIDEO_BASE}/vp9720p`} type="video/webm" />
          <source src={`${HERO_VIDEO_BASE}/vp9480p`} type="video/webm" />
          <source src={`${HERO_VIDEO_BASE}/mp4_480p`} type="video/mp4" />
          {/* Local fallback if the CDN is unavailable */}
          <source src={heroVideo} type="video/webm" />
        </video>

        {/* Center play/pause button — visible when paused, revealed on hover while playing */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause video" : "Play video"}
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/90 text-luxury-ink border border-white/80 shadow-sm flex items-center justify-center hover:bg-white transition-all cursor-pointer ${
            isPlaying
              ? "opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
              : "opacity-100"
          }`}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5" strokeWidth={1.3} />
          ) : (
            <Play className="w-5 h-5 ml-0.5" strokeWidth={1.3} />
          )}
        </button>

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
