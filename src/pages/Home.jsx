import HeroSection from "../components/landing/HeroSection";
import TrustedBanner from "../components/landing/TrustedBanner";
import FeaturesGrid from "../components/landing/FeaturesGrid";
import DiscussionsSection from "../components/landing/DiscussionsSection";
import HubsSection from "../components/landing/HubsSection";
import BusinessSection from "../components/landing/BusinessSection";
import CommunityTypesSection from "../components/landing/CommunityTypesSection";
import CTASection from "../components/landing/CTASection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <TrustedBanner />
      <FeaturesGrid />
      <DiscussionsSection />
      <HubsSection />
      <BusinessSection />
      <CommunityTypesSection />
      <CTASection />
    </div>
  );
}