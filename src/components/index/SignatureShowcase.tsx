import { Link } from "react-router-dom";
import gridDewdrop from "@/assets/jewelry/grid-dewdrop.jpg";
import gridHoops from "@/assets/jewelry/grid-hoops.jpg";
import iconicEarrings from "@/assets/jewelry/iconic-earrings.jpg";
import gridStuds from "@/assets/jewelry/grid-studs.jpg";

const pieces = [
  {
    id: 1,
    title: "Dewdrop Diamond Necklace",
    tag: "White Gold",
    image: gridDewdrop,
    alt: "Dewdrop diamond station necklace",
  },
  {
    id: 2,
    title: "Classic Pavé Hoops",
    tag: "18k Gold",
    image: gridHoops,
    alt: "Classic white gold diamond hoop earrings",
  },
  {
    id: 3,
    title: "Enchanted Lotus Studs",
    tag: "Iconic",
    image: iconicEarrings,
    alt: "Enchanted Lotus diamond stud earrings",
  },
  {
    id: 4,
    title: "Round Brilliant Solitaire",
    tag: "Signature",
    image: gridStuds,
    alt: "Round brilliant diamond solitaire studs",
  },
];

const SignatureShowcase = () => {
  const isLoggedIn = !!localStorage.getItem("accessToken");

  return (
    <section className="w-full bg-white px-5 py-12">
      <div className="mb-7 text-center">
        <p className="text-[10px] tracking-[0.22em] uppercase text-luxury-muted mb-1.5">
          Our Top Picks
        </p>
        <h2 className="text-[20px] font-light tracking-[0.06em] uppercase text-luxury-ink">
          Crafted to Shine, Designed to Last
        </h2>
        <p className="text-[12px] text-luxury-muted mt-2.5 max-w-[300px] mx-auto leading-relaxed">
          Each piece of our jewellery is a celebration of elegance, precision,
          and timeless beauty.
        </p>
      </div>

      {/* 2x2 Unique Studio Product Grid */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-7">
        {pieces.map((piece) => (
          <Link
            key={piece.id}
            to={isLoggedIn ? "/task" : "/login"}
            className="group flex flex-col items-center text-center"
          >
            <div className="w-full aspect-square bg-[#F7F7F7] flex items-center justify-center p-5 overflow-hidden">
              <img
                src={piece.image}
                alt={piece.alt}
                className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <span className="mt-2.5 text-[9px] tracking-[0.18em] uppercase text-luxury-muted">
              {piece.tag}
            </span>
            <h3 className="mt-1 text-[11px] leading-[1.4] tracking-[0.04em] text-luxury-ink max-w-[160px]">
              {piece.title}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default SignatureShowcase;
