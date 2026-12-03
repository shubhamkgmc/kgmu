import { useState } from "react";
import { PdfExportProvider } from "./context/PdfExportContext";
import { PdfDialog } from "./components/pdf/PdfDialog";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { LogoBar } from "./components/layout/LogoBar";
import { Hero } from "./components/sections/Hero";
import { ServicesSection } from "./components/sections/ServicesSection";
import { PrintServices } from "./components/sections/PrintServices";
import { SitesSection } from "./components/sections/SitesSection";
import { DigitalServicesSection } from "./components/sections/DigitalServicesSection";
import { TeachingSection } from "./components/sections/TeachingSection";
import { TeamSection } from "./components/sections/TeamSection";

export default function App() {
  const [teamDialogOpen, setTeamDialogOpen] = useState(false);

  return (
    <PdfExportProvider>
      <Header onTeamClick={() => setTeamDialogOpen(true)} />
      <LogoBar />
      <main>
        <Hero />
        <ServicesSection />
        <PrintServices />
        <SitesSection />
        <DigitalServicesSection />
        <TeachingSection />
        <TeamSection dialogOpen={teamDialogOpen} onDialogOpenChange={setTeamDialogOpen} />
      </main>
      <Footer />
      <PdfDialog />
    </PdfExportProvider>
  );
}
