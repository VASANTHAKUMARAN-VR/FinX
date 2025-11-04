import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { EventHighlights } from "./components/EventHighlights";
import { TargetAudience } from "./components/TargetAudience";
import { Pricing } from "./components/Pricing";
import { Agenda } from "./components/Agenda";
import { Speakers } from "./components/Speakers";
import { Venue } from "./components/Venue";
import { Sponsors } from "./components/Sponsors";
import { Organizers } from "./components/Organizers";
import { Footer } from "./components/Footer";
import { RSVPModal } from "./components/RSVPModal";
import { PrintableInvitation } from "./components/PrintableInvitation";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner@2.0.3";
import "./styles/globals.css";

export default function App() {
  const [isRSVPOpen, setIsRSVPOpen] = useState(false);

  const handleDownloadInvitation = () => {
    toast.success("Preparing your invitation...", {
      description: "Opening print dialog for PDF download."
    });
    
    // Trigger browser print dialog for PDF export
    setTimeout(() => {
      window.print();
    }, 500);
  };

  return (
    <div className="min-h-screen">
      {/* Main Website (Screen View) */}
      <div className="print:hidden">
        <Header 
          onRSVPClick={() => setIsRSVPOpen(true)}
          onDownloadClick={handleDownloadInvitation}
        />
        
        <main>
          <Hero 
            onRSVPClick={() => setIsRSVPOpen(true)}
            onDownloadClick={handleDownloadInvitation}
          />
          
          <EventHighlights />
          
          <TargetAudience />
          
          <Pricing onRSVPClick={() => setIsRSVPOpen(true)} />
          
          <Agenda />
          
          <Speakers />
          
          <Venue />
          
          <Sponsors />
          
          <Organizers />
        </main>
        
        <Footer />
        
        <RSVPModal 
          open={isRSVPOpen}
          onOpenChange={setIsRSVPOpen}
        />
        
        <Toaster />
      </div>
      
      {/* Printable Version (Print/PDF View) */}
      <PrintableInvitation />
    </div>
  );
}
