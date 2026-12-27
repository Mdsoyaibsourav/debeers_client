import { Link } from "react-router-dom";
import collectionTalisman from "@/assets/jewelry/collection-talisman.jpg";
import gridDewdrop from "@/assets/jewelry/grid-dewdrop.jpg";
import gridHoops from "@/assets/jewelry/grid-hoops.jpg";
import iconicEarrings from "@/assets/jewelry/iconic-earrings.jpg";
import gridStuds from "@/assets/jewelry/grid-studs.jpg";

const giftProducts = [
  {
    id: 1,
    title: "DB Classic Eternity Line Round Brilliant Diamond Necklace",
    price: "$26,650",
    image: gridDewdrop,
    alt: "Diamond eternity line necklace",
  },
  {
    id: 2,
    title: "DB Classic Hoop Earrings in White Gold",
    price: "$2,200",
    image: gridHoops,
    alt: "Classic white gold diamond hoop earrings",
  },
  {
    id: 3,
    title: "Enchanted Lotus Earrings in White Gold",
    price: "$29,650",
    image: iconicEarrings,
    alt: "Enchanted Lotus white gold diamond earrings",
  },
  {
    id: 4,
    title: "DB Classic Round Brilliant Diamond Studs",
    price: "FROM $6,250",
    image: gridStuds,
    alt: "Classic round brilliant diamond studs",
  },
];

const GiftsForHer = () => {
  return (
    <section className="w-full bg-white px-4 pt-2 pb-12">
      {/* Heading & Subtitle */}
      <div className="mb-5">
        <h2 className="text-[20px] font-normal tracking-[0.01em] text-luxury-ink">
          Gifts for Her
        </h2>
        <p className="text-[12px] leading-[1.6] text-luxury-muted mt-2 max-w-[380px]">
          From the first glimmer to the moment she unwraps her gift, discover
          diamond creations to make the festive season truly unforgettable.
        </p>
      </div>

      {/* Editorial Feature Image */}
      <Link to="/product" className="block w-full aspect-[4/4.2] overflow-hidden bg-[#EFECE7] mb-7 group">
        <img
          src={collectionTalisman}
          alt="Gifts for Her diamond collection"
          className="w-full h-full object-cover object-bottom scale-[1.08] transition-transform duration-700 group-hover:scale-[1.12]"
        />
      </Link>

      {/* 2x2 Product Grid */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-8">
        {giftProducts.map((product) => (
          <Link key={product.id} to="/product" className="group flex flex-col items-center text-center">
            <div className="w-full aspect-square bg-white flex items-center justify-center p-4 overflow-hidden">
              <img
                src={product.image}
                alt={product.alt}
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <h3 className="mt-2 text-[9.5px] leading-[1.45] tracking-[0.07em] uppercase text-luxury-ink max-w-[165px]">
              {product.title}
            </h3>
            <p className="mt-1.5 text-[10px] tracking-[0.05em] text-luxury-muted uppercase">
              {product.price}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default GiftsForHer;
