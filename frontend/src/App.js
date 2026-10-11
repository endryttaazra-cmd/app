import { useState } from "react";
import "@/App.css";
import "leaflet/dist/leaflet.css";
import { SfxProvider } from "@/context/SfxContext";
import { Navigation } from "@/components/Navigation";
import { HeroMap } from "@/components/HeroMap";
import { SitesGrid } from "@/components/SitesGrid";
import { TeamSection } from "@/components/TeamSection";
import { Footer } from "@/components/Footer";
import { ReportSection } from "@/components/ReportSection";
import { BackgroundMusic } from "@/components/BackgroundMusic";
import { AiChatWidget } from "@/components/AiChatWidget";
import { LocationProvider } from "@/context/LocationContext";

function App() {
  const [focusSiteId, setFocusSiteId] = useState(null);
  const [mapSiteId, setMapSiteId] = useState(null);

  return (
    <SfxProvider>
      <LocationProvider>
      <BackgroundMusic />
      <div id="top" className="App min-h-screen bg-[#F9F5EC] text-[#2C1810] font-sans overflow-x-hidden">
        <Navigation />
        <main>
          <HeroMap
            selectedId={mapSiteId}
            onSelect={setMapSiteId}
            onOpenFullDetail={(id) => setFocusSiteId(id)}
          />
          <SitesGrid
            focusId={focusSiteId}
            onFocusHandled={() => setFocusSiteId(null)}
            onShowOnMap={(id) => {
              setMapSiteId(id);
              document.querySelector("#peta")?.scrollIntoView({ behavior: "smooth" });
            }}
          />
          <TeamSection />
          <ReportSection />
        </main>
        <Footer />
        <AiChatWidget />
      </div>
      </LocationProvider>
    </SfxProvider>
  );
}

export default App;
