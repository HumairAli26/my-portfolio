import SkillsGrid from "@/components/SkillsGrid";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ArchitecturePage() {
  return (
    <div className="pf-container">
      <Navbar />
      <div style={{ paddingTop: "40px" }}>
        <SkillsGrid />
      </div>
      <Footer />
    </div>
  );
}
