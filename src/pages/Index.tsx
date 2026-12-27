import FestiveHero from "@/components/index/FestiveHero";
import IconicPieces from "@/components/index/IconicPieces";
import EditorialBanners from "@/components/index/EditorialBanners";
import CollectionsCarousel from "@/components/index/CollectionsCarousel";
import GiftsForHer from "@/components/index/GiftsForHer";
import SolitaireEngagement from "@/components/index/SolitaireEngagement";
// import Grab from "@/components/index/Grab";

const Index = () => {
  return (
    <div className="w-full flex flex-col bg-white">
      {/* <Grab /> */}
      {/* <WhyChoose />
      <Flexibility />
      <Quality />
      <Excellent />
      <Extra />
      <TopPicks /> */}
      <FestiveHero />
      <IconicPieces />
      <EditorialBanners />
      <CollectionsCarousel />
      <GiftsForHer />
      <SolitaireEngagement />
    </div>
  );
};

export default Index;
