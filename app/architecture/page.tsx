import SkillsNucleus from "@/components/SkillsNucleus";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ArchitecturePage() {
  return (
    <div className="pf-container">
      <Navbar />
      <div style={{ paddingTop: "40px" }}>
        <SkillsNucleus />
      </div>
      <Footer />
    </div>
  );
}
