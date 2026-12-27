import { Link } from "react-router-dom";
import collectionTalisman from "@/assets/jewelry/collection-talisman.jpg";

const EditorialFeature = () => {
  const isLoggedIn = !!localStorage.getItem("accessToken");

  return (
    <section className="w-full bg-white px-4 pb-12">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-[20px] font-normal tracking-[0.01em] text-luxury-ink">
          Our Jewellery Collections
        </h2>
      </div>

      <div className="relative w-full aspect-[4/4.4] overflow-hidden bg-[#EFECE7] group">
        <img
          src={collectionTalisman}
          alt="Talisman diamond pendant collection"
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        <div className="absolute bottom-7 left-0 right-0 flex justify-center">
          <Link
            to={isLoggedIn ? "/task" : "/login"}
            className="px-7 py-2.5 rounded-full bg-white text-luxury-ink text-[11px] tracking-[0.16em] uppercase font-medium shadow-sm hover:bg-luxury-ink hover:text-white transition-colors"
          >
            Shop the Look
          </Link>
        </div>
      </div>

      <h3 className="text-center text-[17px] font-normal tracking-[0.02em] text-luxury-ink mt-4">
        Talisman
      </h3>
    </section>
  );
};

export default EditorialFeature;
