import { useState } from "react";
import "@/App.css";
import "leaflet/dist/leaflet.css";
import { SfxProvider } from "@/context/SfxContext";
import { Navigation } from "@/components/Navigation";
import { HeroMap } from "@/components/HeroMap";
import { SitesGrid } from "@/components/SitesGrid";
import { TeamSection } from "@/components/TeamSection";
import { Footer } from "@/components/Footer";
import { BackgroundMusic } from "@/components/BackgroundMusic";
import { AiChatWidget } from "@/components/AiChatWidget";
import { LocationProvider } from "@/context/LocationContext";

function App() {
  const [focusSiteId, setFocusSiteId] = useState(null);

  return (
    <SfxProvider>
      <LocationProvider>
      <BackgroundMusic />
      <div id="top" className="App min-h-screen bg-[#F9F5EC] text-[#2C1810] font-sans overflow-x-hidden">
        <Navigation />
        <main>
          <HeroMap onOpenFullDetail={(id) => setFocusSiteId(id)} />
          <SitesGrid
            focusId={focusSiteId}
            onFocusHandled={() => setFocusSiteId(null)}
          />
          <TeamSection />
        </main>
        <Footer />
        <AiChatWidget />
      </div>
      </LocationProvider>
    </SfxProvider>
  );
}

export default App;
