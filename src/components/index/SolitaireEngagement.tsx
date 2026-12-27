import { Link } from "react-router-dom";
import engagementRingsImg from "@/assets/jewelry/Book An Appointment.avif";
import coupleRingsImg from "@/assets/jewelry/Find a De Beers Store.avif";

const SolitaireEngagement = () => {
  const isLoggedIn = !!localStorage.getItem("accessToken");
  const target = isLoggedIn ? "/task" : "/login";

  return (
    <section className="w-full bg-white px-4 pt-2 pb-12">
      {/* Heading */}
      <h2 className="text-[20px] font-normal tracking-[0.01em] text-luxury-ink mb-5">
        Solitaire &amp; Engagement
      </h2>

      {/* Card 1: Engagement Rings */}
      <div className="mb-10">
        <Link to={target} className="block w-full aspect-square overflow-hidden bg-[#071124] group">
          <img
            src={engagementRingsImg}
            alt="De Beers engagement rings"
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </Link>
        <div className="text-center pt-5">
          <Link
            to={target}
            className="inline-block text-[14px] tracking-[0.02em] text-luxury-ink border-b border-luxury-ink pb-0.5 hover:opacity-60 transition-opacity"
          >
            Engagement Rings
          </Link>
        </div>
      </div>

      {/* Card 2: Couple Rings */}
      <div>
        <Link to={target} className="block w-full aspect-square overflow-hidden bg-[#071124] group">
          <img
            src={coupleRingsImg}
            alt="De Beers couple rings"
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </Link>
        <div className="text-center pt-5">
          <Link
            to={target}
            className="inline-block text-[14px] tracking-[0.02em] text-luxury-ink border-b border-luxury-ink pb-0.5 hover:opacity-60 transition-opacity"
          >
            Couple Rings
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SolitaireEngagement;
