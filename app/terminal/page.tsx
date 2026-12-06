import TerminalContact from "@/components/TerminalContact";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TerminalPage() {
  return (
    <div className="pf-container">
      <Navbar />
      <div style={{ paddingTop: "40px" }}>
        <TerminalContact />
      </div>
      <Footer />
    </div>
  );
}
