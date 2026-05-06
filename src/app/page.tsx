import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import ProblemSection from "@/components/ProblemSection";
import PlatformSection from "@/components/PlatformSection";
import DifferentiationSection from "@/components/DifferentiationSection";
import FaqSection from "@/components/FaqSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#fcfcfb] text-slate-900 antialiased">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <Header />
        <main>
          <HeroSection />
          <TrustBar />
          <ProblemSection />
          <PlatformSection />
          <DifferentiationSection />
          <FaqSection />
          <CtaSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
