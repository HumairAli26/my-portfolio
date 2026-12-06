import ProjectCards from "@/components/ProjectCards";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function WorkPage() {
  return (
    <div className="pf-container">
      <Navbar />
      <div style={{ paddingTop: "40px" }}>
        <ProjectCards />
      </div>
      <Footer />
    </div>
  );
}
