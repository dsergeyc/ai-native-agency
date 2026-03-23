import { FloatingDock } from "@/components/FloatingDock";
import { Hero } from "@/components/Hero";
import { DualInterface } from "@/components/DualInterface";
import { ServicesPillars } from "@/components/ServicesPillars";
import { ProofSlider } from "@/components/ProofSlider";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-[#EDEDED]">
      <main className="pb-28">
        <Hero />
        <DualInterface />
        <ServicesPillars />
        <ProofSlider />
        <SiteFooter />
      </main>
      <FloatingDock />
    </div>
  );
}
