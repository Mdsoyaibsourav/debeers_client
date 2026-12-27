import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import lotusWhiteGoldStuds from "@/assets/jewelry/lotus-white-gold-stud-earrings.avif";
import lotusWhiteGoldRing from "@/assets/jewelry/lotus-white-gold-ring.avif";
import lotusRoseGoldRing from "@/assets/jewelry/lotus-rose-gold-ring.avif";
import lotusRoseGoldPendant from "@/assets/jewelry/lotus-rose-gold-pendant.avif";
import lotusRoseGoldSleeper from "@/assets/jewelry/lotus-rose-gold-sleeper-earrings.avif";
import lotusRoseGoldBand from "@/assets/jewelry/lotus-rose-gold-band.avif";

interface IconicPiece {
  id: number;
  name: string;
  price: string;
  image: string;
  alt: string;
}

const pieces: IconicPiece[] = [
  {
    id: 1,
    name: "Lotus by DE BEERS white gold diamond stud earrings",
    price: "$12,000",
    image: lotusWhiteGoldStuds,
    alt: "Lotus by DE BEERS white gold diamond stud earrings",
  },
  {
    id: 2,
    name: "Lotus by DE BEERS white gold diamond ring",
    price: "$8,700",
    image: lotusWhiteGoldRing,
    alt: "Lotus by DE BEERS white gold diamond ring",
  },
  {
    id: 3,
    name: "Lotus by DE BEERS ring in rose gold",
    price: "$8,200",
    image: lotusRoseGoldRing,
    alt: "Lotus by DE BEERS ring in rose gold",
  },
  {
    id: 4,
    name: "Lotus by DE BEERS rose gold diamond pendant",
    price: "$6,400",
    image: lotusRoseGoldPendant,
    alt: "Lotus by DE BEERS rose gold diamond pendant",
  },
  {
    id: 5,
    name: "Lotus by DE BEERS rose gold diamond sleeper earrings",
    price: "$5,900",
    image: lotusRoseGoldSleeper,
    alt: "Lotus by DE BEERS rose gold diamond sleeper earrings",
  },
  {
    id: 6,
    name: "Lotus by DE BEERS small rose gold diamond band",
    price: "$3,850",
    image: lotusRoseGoldBand,
    alt: "Lotus by DE BEERS small rose gold diamond band",
  },
];

const IconicPieces = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const isLoggedIn = !!localStorage.getItem("accessToken");

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? pieces.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === pieces.length - 1 ? 0 : prev + 1));
  };

  const current = pieces[activeIndex];

  return (
    <section className="w-full bg-white px-4 pt-2 pb-12">
      {/* Header Row */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-[20px] font-normal tracking-[0.01em] text-luxury-ink">
          Iconic pieces
        </h2>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous piece"
            className="p-1 text-luxury-ink hover:opacity-50 transition-opacity cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={1.3} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next piece"
            className="p-1 text-luxury-ink hover:opacity-50 transition-opacity cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.3} />
          </button>
        </div>
      </div>

      {/* Product Card */}
      <Link to={isLoggedIn ? "/task" : "/login"} className="block group">
        <div className="w-full aspect-square bg-[#F7F7F7] flex items-center justify-center overflow-hidden">
          <img
            key={current.id}
            src={current.image}
            alt={current.alt}
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="pt-4 space-y-1.5">
          <h3 className="text-[14px] leading-[1.45] text-luxury-ink font-normal">
            {current.name}
          </h3>
          <p className="text-[12.5px] text-luxury-ink tracking-[0.02em]">
            {current.price}
          </p>
        </div>
      </Link>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-3 mt-7">
        {pieces.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`View ${item.name}`}
            className={`w-2 h-2 rounded-full transition-colors duration-200 cursor-pointer ${index === activeIndex
              ? "bg-[#4A4A4A]"
              : "bg-[#DCDCDC] hover:bg-[#999999]"
              }`}
          />
        ))}
      </div>
    </section>
  );
};

export default IconicPieces;
