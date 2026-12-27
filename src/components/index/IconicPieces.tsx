import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import iconicEarrings from "@/assets/jewelry/iconic-earrings.jpg";
import iconicRing from "@/assets/jewelry/iconic-ring.jpg";
import gridHoops from "@/assets/jewelry/grid-hoops.jpg";
import gridDewdrop from "@/assets/jewelry/grid-dewdrop.jpg";
import gridStuds from "@/assets/jewelry/grid-studs.jpg";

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
    image: iconicEarrings,
    alt: "Lotus by DE BEERS white gold diamond stud earrings",
  },
  {
    id: 2,
    name: "Aura emerald-cut solitaire diamond ring in platinum",
    price: "$18,500",
    image: iconicRing,
    alt: "Emerald-cut solitaire diamond ring",
  },
  {
    id: 3,
    name: "Classic pavé diamond hoop earrings in white gold",
    price: "$4,200",
    image: gridHoops,
    alt: "Pavé diamond hoop earrings",
  },
  {
    id: 4,
    name: "Dewdrop white gold diamond station necklace",
    price: "$9,800",
    image: gridDewdrop,
    alt: "Dewdrop diamond necklace",
  },
  {
    id: 5,
    name: "Classic round brilliant diamond stud earrings",
    price: "$6,250",
    image: gridStuds,
    alt: "Round brilliant diamond studs",
  },
  {
    id: 6,
    name: "Enchanted Lotus diamond cluster earrings",
    price: "$14,400",
    image: iconicEarrings,
    alt: "Enchanted Lotus diamond cluster earrings",
  },
];

const IconicPieces = () => {
  const [activeIndex, setActiveIndex] = useState(0);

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
            <ChevronLeft className="w-5 h-5" strokeWidth={1.25} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next piece"
            className="p-1 text-luxury-ink hover:opacity-50 transition-opacity cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.25} />
          </button>
        </div>
      </div>

      {/* Product Card */}
      <Link to="/product" className="block group">
        <div className="w-full aspect-square bg-[#F7F7F7] flex items-center justify-center p-10 overflow-hidden">
          <img
            key={current.id}
            src={current.image}
            alt={current.alt}
            className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="pt-4 space-y-1">
          <h3 className="text-[13px] leading-[1.45] text-luxury-ink font-normal">
            {current.name}
          </h3>
          <p className="text-[12px] text-luxury-ink tracking-[0.02em]">
            {current.price}
          </p>
        </div>
      </Link>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-2.5 mt-7">
        {pieces.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`View ${item.name}`}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              index === activeIndex
                ? "bg-luxury-ink scale-125"
                : "bg-luxury-border hover:bg-luxury-muted"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default IconicPieces;
