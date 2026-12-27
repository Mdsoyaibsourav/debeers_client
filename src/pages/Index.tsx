import FestiveHero from "@/components/index/FestiveHero";
import IconicPieces from "@/components/index/IconicPieces";
import EditorialFeature from "@/components/index/EditorialFeature";
import GiftsForHer from "@/components/index/GiftsForHer";
import SolitaireEngagement from "@/components/index/SolitaireEngagement";

const Index = () => {
  return (
    <div className="w-full flex flex-col bg-white">
      <FestiveHero />
      <IconicPieces />
      <EditorialFeature />
      <GiftsForHer />
      <SolitaireEngagement />
    </div>
  );
};

export default Index;
