import { Link } from "react-router-dom";
import gridDewdrop from "@/assets/jewelry/grid-dewdrop.jpg";
import gridHoops from "@/assets/jewelry/grid-hoops.jpg";
import gridStuds from "@/assets/jewelry/grid-studs.jpg";

const GiftsForHer = () => {
  const isLoggedIn = !!localStorage.getItem("accessToken");
  const target = isLoggedIn ? "/task" : "/login";

  return (
    <section className="w-full bg-white px-4 pt-2 pb-12">
      {/* Heading & Subtitle */}
      <div className="mb-6">
        <h2 className="text-[20px] font-normal tracking-[0.01em] text-luxury-ink">
          Gifts for Her
        </h2>
        <p className="text-[12px] leading-[1.6] text-luxury-muted mt-2 max-w-[380px]">
          From the first glimmer to the moment she unwraps her gift, discover
          diamond creations to make the festive season truly unforgettable.
        </p>
      </div>

      {/* Top 2 Unique Cards */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-6">
        <Link to={target} className="group flex flex-col items-center text-center">
          <div className="w-full aspect-square bg-[#F7F7F7] flex items-center justify-center p-4 overflow-hidden">
            <img
              src={gridDewdrop}
              alt="Dewdrop necklace in white gold"
              className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <h3 className="mt-3 text-[9.5px] leading-[1.45] tracking-[0.07em] uppercase text-luxury-ink max-w-[165px]">
            Dewdrop Necklace in White Gold
          </h3>
          <p className="mt-1 text-[10px] tracking-[0.05em] text-luxury-muted uppercase">
            ৳29,650
          </p>
        </Link>

        <Link to={target} className="group flex flex-col items-center text-center">
          <div className="w-full aspect-square bg-[#F7F7F7] flex items-center justify-center p-4 overflow-hidden">
            <img
              src={gridHoops}
              alt="DB Classic hoop earrings in white gold"
              className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <h3 className="mt-3 text-[9.5px] leading-[1.45] tracking-[0.07em] uppercase text-luxury-ink max-w-[165px]">
            DB Classic Hoop Earrings in White Gold
          </h3>
          <p className="mt-1 text-[10px] tracking-[0.05em] text-luxury-muted uppercase">
            ৳2,200
          </p>
        </Link>
      </div>

      {/* Wide Featured Third Unique Card */}
      <Link
        to={target}
        className="group mt-6 flex flex-col items-center text-center"
      >
        <div className="w-full aspect-[16/10] bg-[#F7F7F7] flex items-center justify-center p-6 overflow-hidden">
          <img
            src={gridStuds}
            alt="DB Classic round brilliant diamond studs"
            className="h-full max-w-[220px] object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <h3 className="mt-3 text-[10px] leading-[1.45] tracking-[0.08em] uppercase text-luxury-ink">
          DB Classic Round Brilliant Diamond Studs
        </h3>
        <p className="mt-1 text-[10px] tracking-[0.05em] text-luxury-muted uppercase">
          From ৳6,250
        </p>
      </Link>
    </section>
  );
};

export default GiftsForHer;
