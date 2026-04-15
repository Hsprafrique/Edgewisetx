import HeroSection from "../components/landing/HeroSection"
import TrustedBanner from "../components/landing/TrustedBanner"
import FeaturesGrid from "../components/landing/FeaturesGrid"
import DiscussionsSection from "../components/landing/DiscussionsSection"
import HubsSection from "../components/landing/HubsSection"
import BusinessSection from "../components/landing/BusinessSection"
import CommunityTypesSection from "../components/landing/CommunityTypesSection"
import CampusMarketSection from "../components/landing/CampusMarketSection"
import SpotlightAdSection from "../components/landing/SpotlightAdSection"
import CreatorShareSection from "../components/landing/CreatorShareSection"
import CTASection from "../components/landing/CTASection"

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <HeroSection />
      <TrustedBanner />
      <FeaturesGrid />
      <DiscussionsSection />
      <CampusMarketSection />
      <HubsSection />
      <CreatorShareSection />
      <SpotlightAdSection />
      <BusinessSection />
      <CommunityTypesSection />
      <CTASection />
    </div>
  )
}
