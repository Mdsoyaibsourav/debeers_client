import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import collectionTalisman from "@/assets/jewelry/collection-talisman.jpg";
import heroSnowglobe from "@/assets/jewelry/hero-snowglobe.jpg";
import iconicRing from "@/assets/jewelry/iconic-ring.jpg";

const collections = [
  {
    id: 1,
    title: "Talisman",
    image: collectionTalisman,
    alt: "Talisman diamond pendant collection",
    bg: "bg-[#EFECE7]",
    fit: "object-cover object-center",
  },
  {
    id: 2,
    title: "Enchanted Lotus",
    image: heroSnowglobe,
    alt: "Enchanted Lotus festive winter collection",
    bg: "bg-[#EAE5DC]",
    fit: "object-cover object-center",
  },
  {
    id: 3,
    title: "Aura Solitaire",
    image: iconicRing,
    alt: "Aura Solitaire engagement collection",
    bg: "bg-[#F7F7F7]",
    fit: "object-contain p-10 mix-blend-multiply",
  },
];

const CollectionsCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? collections.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === collections.length - 1 ? 0 : prev + 1));
  };

  const current = collections[activeIndex];

  return (
    <section className="w-full bg-white px-4 pt-2 pb-12">
      {/* Header Row */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-[20px] font-normal tracking-[0.01em] text-luxury-ink">
          Our Jewellery Collections
        </h2>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous collection"
            className="p-1 text-luxury-ink hover:opacity-50 transition-opacity cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={1.25} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next collection"
            className="p-1 text-luxury-ink hover:opacity-50 transition-opacity cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.25} />
          </button>
        </div>
      </div>

      {/* Collection Card */}
      <Link to="/product" className="block group">
        <div
          className={`w-full aspect-square overflow-hidden flex items-center justify-center ${current.bg}`}
        >
          <img
            key={current.id}
            src={current.image}
            alt={current.alt}
            className={`w-full h-full transition-transform duration-700 group-hover:scale-[1.03] ${current.fit}`}
          />
        </div>
        <h3 className="text-center text-[17px] font-normal tracking-[0.02em] text-luxury-ink mt-5">
          {current.title}
        </h3>
      </Link>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-2.5 mt-5">
        {collections.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`View ${item.title}`}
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

export default CollectionsCarousel;
