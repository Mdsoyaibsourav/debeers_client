import FestiveHero from "@/components/index/FestiveHero";
import TrustStats from "@/components/index/TrustStats";
import SignatureShowcase from "@/components/index/SignatureShowcase";
import EditorialFeature from "@/components/index/EditorialFeature";
import QualityAndTestimonial from "@/components/index/QualityAndTestimonial";
import SolitaireEngagement from "@/components/index/SolitaireEngagement";

const Index = () => {
  return (
    <div className="w-full flex flex-col bg-white">
      <FestiveHero />
      <TrustStats />
      <SignatureShowcase />
      <EditorialFeature />
      <QualityAndTestimonial />
      <div className="pt-12">
        <SolitaireEngagement />
      </div>
    </div>
  );
};

export default Index;
