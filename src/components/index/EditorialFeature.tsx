import { Link } from "react-router-dom";
import modelCollection from "@/assets/jewelry/Lotus by DE BEERS Model Jewellery Collection.avif";
import shopJewelleryBanner from "@/assets/jewelry/Lotus by DE BEERS Model Jewellery Collection (1).avif";

const EditorialFeature = () => {
  const isLoggedIn = !!localStorage.getItem("accessToken");
  const target = isLoggedIn ? "/task" : "/login";

  return (
    <section className="w-full bg-white px-4 pb-10 space-y-4">
      {/* Banner 1: Shop the Look */}
      <div className="relative w-full aspect-[4/4.2] overflow-hidden bg-[#F5F4F2] group">
        <img
          src={shopJewelleryBanner}
          alt="Model wearing De Beers fine diamond jewellery"
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
        <div className="absolute bottom-7 left-0 right-0 flex justify-center">
          <Link
            to={target}
            className="px-7 py-2.5 rounded-full bg-white text-luxury-ink text-[11px] tracking-[0.16em] uppercase font-medium shadow-sm hover:bg-luxury-ink hover:text-white transition-colors"
          >
            Shop the Look
          </Link>
        </div>
      </div>

      {/* Banner 2: Shop Jewellery */}
      <div className="relative w-full aspect-square overflow-hidden bg-[#060E20] group">
        <img
          src={modelCollection}
          alt="De Beers fine diamond jewellery showcase"
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
        <div className="absolute bottom-7 left-0 right-0 flex justify-center">
          <Link
            to={target}
            className="px-7 py-2.5 rounded-full bg-white text-luxury-ink text-[11px] tracking-[0.16em] uppercase font-medium shadow-md hover:bg-luxury-ink hover:text-white transition-colors"
          >
            Shop Jewellery
          </Link>
        </div>
      </div>
    </section>
  );
};

export default EditorialFeature;
