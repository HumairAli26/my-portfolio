import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectCards from "@/components/ProjectCards";
import SkillsGrid from "@/components/SkillsGrid";
import TerminalContact from "@/components/TerminalContact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="pf-container">
      <Navbar />
      <Hero />
      <ProjectCards />
      <SkillsGrid />
      <TerminalContact />
      <Footer />
    </div>
  );
}
