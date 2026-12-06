import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectCards from "@/components/ProjectCards";
import SkillsNucleus from "@/components/SkillsNucleus";
import InfoPanel from "@/components/InfoPanel";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="pf-container">
      <Navbar />
      <Hero />
      <ProjectCards />
      <SkillsNucleus />
      <InfoPanel />
      <Footer />
    </div>
  );
}
