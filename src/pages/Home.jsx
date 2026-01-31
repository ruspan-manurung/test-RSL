import Navbar from "../components/common/Navbar";
import HeroSection from "../components/home/hero/HeroSection";
import PillarsSection from "../components/home/pillars/PillarsSection";
import PartnerSection from "../components/home/partners/PartnerSection";
import ContactMapSection from "../components/home/ContactMapSection";
import Footer from "../components/common/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f9fa] text-gray-900">
      <Navbar />
      <HeroSection />
      <PillarsSection />
      {/* <PartnerSection /> */}
      <ContactMapSection />
      <Footer />
    </main>
  );
}
