import { Link } from "react-router-dom";
import collectionTalisman from "@/assets/jewelry/collection-talisman.jpg";

const EditorialFeature = () => {
  const isLoggedIn = !!localStorage.getItem("accessToken");

  return (
    <section className="w-full bg-white px-5 pb-12">
      <div className="relative w-full aspect-[4/4.4] overflow-hidden bg-[#EFECE7] group">
        <img
          src={collectionTalisman}
          alt="Model wearing Juwelo Talisman diamond pendant"
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
        <div className="absolute bottom-7 left-0 right-0 flex flex-col items-center gap-2.5 text-center px-6">
          <h3 className="text-[20px] font-light tracking-[0.06em] uppercase text-white">
            Where Beauty Meets Meaning
          </h3>
          <p className="text-[11.5px] text-white/85 max-w-[290px] leading-relaxed">
            An expression of identity, emotion, and timeless elegance for
            life&apos;s most precious moments.
          </p>
          <Link
            to={isLoggedIn ? "/task" : "/login"}
            className="mt-1 px-8 py-2.5 rounded-full bg-white text-luxury-ink text-[10.5px] tracking-[0.18em] uppercase font-medium shadow-sm hover:bg-luxury-ink hover:text-white transition-colors"
          >
            Enter Atelier
          </Link>
        </div>
      </div>
    </section>
  );
};

export default EditorialFeature;
