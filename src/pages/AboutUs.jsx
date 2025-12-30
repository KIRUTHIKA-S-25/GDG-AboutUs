import BackgroundEffect from "../components/about/BackgroundEffect";
import HeroSection from "../components/about/HeroSection";
import LeadershipSection from "../components/about/LeadershipSection";
import BoardsSection from "../components/about/BoardsSection";
import IdentitySection from "../components/about/IdentitySection";
import ImpactSection from "../components/about/ImpactSection";
import JoinSection from "../components/about/JoinSection";

export default function AboutUs() {
  return (
    <div className="bg-[#0b1020] text-white min-h-screen">
      <BackgroundEffect />
      <HeroSection />
      <LeadershipSection />
      <BoardsSection />
      <IdentitySection />
      <ImpactSection />
      <JoinSection />
    </div>
  );
}
