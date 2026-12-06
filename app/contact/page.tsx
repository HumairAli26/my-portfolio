import InfoPanel from "@/components/InfoPanel";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <div className="pf-container">
      <Navbar />
      <div style={{ paddingTop: "40px" }}>
        <InfoPanel />
      </div>
      <Footer />
    </div>
  );
}
