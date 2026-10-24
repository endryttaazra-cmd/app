import { useEffect, useMemo, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import L from "leaflet";
import {
  MapPin,
  Bus,
  Navigation as NavIcon,
  ExternalLink,
  ScrollText,
  ArrowRight,
  X,
  Compass,
  Route,
  LocateFixed,
} from "lucide-react";
import {
  sites,
  buildGrabLink,
  buildGojekLink,
  buildGoogleMapsLink,
} from "@/data/sitesData";
import { useSfxContext } from "@/context/SfxContext";
import { useLocation } from "@/context/LocationContext";
import { BrtMapOverlay, AllCorridorsLayer, buildOverlay } from "@/components/BrtMapOverlay";
import { corridors } from "@/data/brtData";

// ---------- Custom Divicon Pin ----------
const createPinIcon = (active = false) =>
  L.divIcon({
    className: "custom-signal-pin",
    html: `
      <div class="pin-wrapper ${active ? "pin-active" : ""}">
        <div class="pin-pulse"></div>
        <div class="pin-core">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
        </div>
      </div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 34],
  });

// ---------- Intro zoom animation ----------
const IntroZoom = () => {
  const map = useMap();
  useEffect(() => {
    // Start zoomed on Java (broad), then zoom to Semarang region.
    map.setView([-7.5, 110.5], 7, { animate: false });
    const t = setTimeout(() => {
      map.flyTo([-7.05, 110.42], 11, { duration: 3.4, easeLinearity: 0.2 });
    }, 500);
    return () => clearTimeout(t);
  }, [map]);
  return null;
};

// ---------- Drawer ----------
const SiteDrawer = ({ site, onClose, onFullDetail, onShowRoute }) => {
  const { play } = useSfxContext();
  if (!site) return null;

  return (
    <div
      data-testid="site-detail-drawer"
      className="fixed inset-0 z-[1200] flex justify-end"
      onClick={() => {
        play("close");
        onClose();
      }}
    >
      <div
        className="absolute inset-0 bg-[#2C1810]/70 backdrop-blur-sm"
        aria-hidden
      />
      <aside
        onClick={(e) => e.stopPropagation()}
        className="relative w-full sm:w-[440px] lg:w-[500px] h-full overflow-y-auto backdrop-blur-xl bg-[#FFFDF9]/97 border-l-2 border-[#C5A059] shadow-[-20px_0_60px_rgba(122,28,28,0.25)] animate-slide-in"
      >
        <button
          onClick={() => {
            play("close");
            onClose();
          }}
          data-testid="drawer-close"
          className="absolute top-5 right-5 z-10 h-10 w-10 rounded-full bg-[#7A1C1C] text-[#F4D57A] hover:bg-[#5C1313] flex items-center justify-center transition-colors"
        >
          <X size={17} />
        </button>

        {/* Hero image */}
        <div
          className="h-56 w-full bg-cover bg-center relative"
          style={{ backgroundImage: `url(${site.photos[0].src})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/95 via-[#2C1810]/40 to-transparent" />
          <div className="absolute bottom-4 left-6 right-16">
            <span className="inline-block px-3 py-1 rounded-full font-mono text-[10px] tracking-widest uppercase bg-[#C5A059] text-[#2C1810] mb-2">
              {site.classification}
            </span>
            <h3 className="font-serif text-2xl font-bold text-[#FDFBF7] leading-tight">
              {site.name}
            </h3>
          </div>
        </div>

        <div className="px-6 py-6 space-y-6">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-[#C5A059]/40 bg-[#F9F5EC]/60 p-3">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#8C6D1F] mb-1">
                Era
              </p>
              <p className="font-serif font-bold text-[#5B1212]">{site.era}</p>
            </div>
            <div className="rounded-lg border border-[#C5A059]/40 bg-[#F9F5EC]/60 p-3">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#8C6D1F] mb-1">
                Kingdom
              </p>
              <p className="font-serif font-bold text-[#5B1212] text-sm leading-tight">
                {site.kingdom}
              </p>
            </div>
          </div>

          <div>
            <h4 className="flex items-center gap-2 font-serif font-bold text-[#5B1212] mb-2">
              <ScrollText size={16} /> Site Overview
            </h4>
            <p className="text-sm text-[#3E322B] leading-relaxed line-clamp-6">
              {site.history}
            </p>
          </div>

          <div className="rounded-xl border-2 border-[#7A1C1C]/20 bg-[#7A1C1C]/5 p-4">
            <h4 className="flex items-center gap-2 font-serif font-bold text-[#5B1212] mb-3">
              <Bus size={16} /> Trans Semarang BRT Route
            </h4>
            <ul className="space-y-1.5 text-sm text-[#3E322B]">
              <li>
                <span className="font-mono text-xs text-[#8C6D1F]">CORRIDOR</span>{" "}
                — {site.brt.corridor}
              </li>
              <li>
                <span className="font-mono text-xs text-[#8C6D1F]">STOP</span>{" "}
                — {site.brt.nearestStop}
              </li>
              <li>
                <span className="font-mono text-xs text-[#8C6D1F]">DISTANCE</span>{" "}
                — {site.brt.walkDistance}
              </li>
              <li>
                <span className="font-mono text-xs text-[#8C6D1F]">FARE</span>{" "}
                — {site.brt.fare}
              </li>
            </ul>
            <button
              onClick={() => {
                play("click");
                onShowRoute();
              }}
              data-testid={`btn-show-route-${site.id}`}
              className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[#7A1C1C]/40 text-[#7A1C1C] font-semibold text-sm py-2 hover:bg-[#7A1C1C] hover:text-[#F4D57A] transition-colors"
            >
              <Route size={14} /> Show BRT route on the map
            </button>
          </div>

          <div>
            <h4 className="flex items-center gap-2 font-serif font-bold text-[#5B1212] mb-3">
              <NavIcon size={16} /> Ride-Hailing Booking
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={buildGrabLink(site.coordinates.lat, site.coordinates.lng, site.name)}
                target="_blank"
                rel="noreferrer"
                data-testid={`btn-grab-deeplink-${site.id}`}
                onClick={() => play("click")}
                className="group flex items-center justify-center gap-2 rounded-lg bg-[#00B14F] text-white font-semibold text-sm py-2.5 hover:bg-[#008F3F] transition-all shadow-md hover:shadow-lg"
              >
                Grab <ExternalLink size={13} />
              </a>
              <a
                href={buildGojekLink(site.coordinates.lat, site.coordinates.lng, site.name)}
                target="_blank"
                rel="noreferrer"
                data-testid={`btn-gojek-deeplink-${site.id}`}
                onClick={() => play("click")}
                className="group flex items-center justify-center gap-2 rounded-lg bg-[#0C6B39] text-white font-semibold text-sm py-2.5 hover:bg-[#075027] transition-all shadow-md hover:shadow-lg"
              >
                Gojek <ExternalLink size={13} />
              </a>
              <a
                href={buildGoogleMapsLink(site.coordinates.lat, site.coordinates.lng)}
                target="_blank"
                rel="noreferrer"
                data-testid={`btn-gmaps-${site.id}`}
                onClick={() => play("click")}
                className="col-span-2 flex items-center justify-center gap-2 rounded-lg border-2 border-[#7A1C1C]/30 text-[#7A1C1C] font-semibold text-sm py-2.5 hover:bg-[#7A1C1C] hover:text-[#F4D57A] hover:border-[#7A1C1C] transition-all"
              >
                Open in Google Maps <ExternalLink size={13} />
              </a>
            </div>
          </div>

          <button
            onClick={() => {
              play("open");
              onClose();
              onFullDetail(site.id);
            }}
            data-testid={`btn-full-detail-${site.id}`}
            className="group w-full rounded-full bg-[#7A1C1C] text-[#F4D57A] font-serif font-bold py-3.5 tracking-wide flex items-center justify-center gap-2 hover:bg-[#5C1313] transition-all shadow-[0_6px_20px_rgba(122,28,28,0.35)]"
          >
            Full Site Details
            <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </aside>
    </div>
  );
};

// ---------- Main HeroMap ----------
export const HeroMap = ({ selectedId, onSelect, onOpenFullDetail }) => {
  const { play } = useSfxContext();
  const { origin, originLabel, status, request } = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [highlightCorridor, setHighlightCorridor] = useState(null);
  const mapRef = useRef(null);

  const selectedSite = useMemo(
    () => sites.find((s) => s.id === selectedId) || null,
    [selectedId]
  );
  const overlay = useMemo(() => buildOverlay(selectedSite, origin), [selectedSite, origin]);

  return (
    <section id="peta" className="relative pt-24 sm:pt-28 pb-14 overflow-hidden" data-testid="hero-section">
      {/* Parchment texture background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(197,160,89,0.08) 0px, rgba(197,160,89,0.08) 2px, transparent 2px, transparent 10px)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Text side */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border-2 border-[#C5A059] bg-[#C5A059]/15 font-mono text-[11px] uppercase tracking-[0.22em] text-[#8C6D1F]">
              <Compass size={13} /> Digital Visualization of ODCB Across Semarang
            </span>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#4A0E0E] leading-[1.05] tracking-tight">
              Traces of{" "}
              <span className="text-[#7A1C1C] italic">Hindu-Buddhist</span>
              <br />
              Civilization in <span className="underline decoration-[#C5A059] decoration-4 underline-offset-4">Semarang</span>
            </h1>

            <p className="text-base sm:text-lg text-[#5A4A42] leading-relaxed max-w-lg">
              An interactive exploration of <b className="text-[#7A1C1C]">Suspected Cultural Heritage Objects (ODCB)</b>{" "}
              from the 8th to 15th century CE. Click a gold pin on the map to open
              a site summary, Trans Semarang BRT routing, and instant Grab/Gojek booking.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => {
                  play("click");
                  document.querySelector("#situs")?.scrollIntoView({ behavior: "smooth" });
                }}
                data-testid="hero-cta-explore-sites"
                className="rounded-full bg-[#7A1C1C] text-[#F4D57A] font-serif font-bold px-6 py-3 hover:bg-[#5C1313] transition-all shadow-[0_6px_18px_rgba(122,28,28,0.3)] flex items-center gap-2"
              >
                Explore Site Catalog <ArrowRight size={16} />
              </button>
              <button
                onClick={() => {
                  play("click");
                  document.querySelector("#tim")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="rounded-full border-2 border-[#7A1C1C]/40 text-[#7A1C1C] font-serif font-bold px-6 py-3 hover:border-[#7A1C1C] hover:bg-[#7A1C1C]/5 transition-all"
                data-testid="hero-cta-team"
              >
                SMA 5 Research Team
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#C5A059]/40">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#8C6D1F]">Sites</p>
                <p className="font-serif text-3xl font-bold text-[#5B1212]">{sites.length}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#8C6D1F]">Era</p>
                <p className="font-serif text-3xl font-bold text-[#5B1212]">8–15c</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#8C6D1F]">Institution</p>
                <p className="font-serif text-xl sm:text-2xl font-bold text-[#5B1212] leading-tight">SMAN 5 SEMARANG</p>
              </div>
            </div>
          </div>

          {/* Map side */}
          <div className="lg:col-span-7">
            <div
              className="relative rounded-3xl overflow-hidden border-2 border-[#C5A059] shadow-[0_20px_60px_rgba(122,28,28,0.2)] bg-[#F2ECE0]"
              data-testid="interactive-leaflet-map"
            >
              <div className="absolute top-4 left-4 z-[500] px-3 py-1.5 rounded-full bg-[#7A1C1C] text-[#F4D57A] font-mono text-[10px] uppercase tracking-widest shadow-lg flex items-center gap-1.5">
                <MapPin size={12} /> Semarang Region
              </div>
              <div className="absolute top-4 right-4 z-[500] flex flex-col items-end gap-2">
                <div className="px-3 py-1.5 rounded-full bg-[#FFFDF9]/90 backdrop-blur border border-[#C5A059] font-mono text-[10px] uppercase tracking-widest text-[#5B1212]">
                  Click pin for details
                </div>
                <button
                  onClick={() => {
                    play(showAll ? "close" : "open");
                    setShowAll((v) => !v);
                    setHighlightCorridor(null);
                  }}
                  aria-pressed={showAll}
                  data-testid="toggle-all-corridors"
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 font-mono text-[10px] uppercase tracking-widest shadow-md transition-colors ${
                    showAll
                      ? "bg-[#7A1C1C] text-[#F4D57A] border-[#7A1C1C]"
                      : "bg-[#FFFDF9]/95 text-[#5B1212] border-[#2C1810] hover:bg-[#F2ECE0]"
                  }`}
                >
                  <Bus size={12} /> {showAll ? "Hide BRT corridors" : "Show all BRT corridors"}
                </button>
                {showAll && (
                  <div className="sm:hidden flex flex-wrap justify-end gap-1 max-w-[230px]" data-testid="corridor-legend-mobile">
                    {corridors.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => {
                          play("click");
                          setHighlightCorridor(highlightCorridor === c.id ? null : c.id);
                        }}
                        className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold text-white border-2 ${
                          highlightCorridor === c.id ? "border-[#2C1810]" : "border-transparent"
                        } ${highlightCorridor && highlightCorridor !== c.id ? "opacity-40" : ""}`}
                        style={{ backgroundColor: c.color }}
                      >
                        K{c.id}
                      </button>
                    ))}
                  </div>
                )}
                {showAll && (
                  <div
                    className="hidden sm:block w-[200px] rounded-xl border-2 border-[#2C1810] bg-[#FFFDF9]/95 backdrop-blur shadow-[4px_4px_0_#2C1810] p-2.5"
                    data-testid="corridor-legend"
                  >
                    <p className="font-mono text-[9px] uppercase tracking-widest text-[#8C6D1F] mb-1.5">
                      Trans Semarang · tap to highlight
                    </p>
                    <ul className="space-y-1">
                      {corridors.map((c) => {
                        const name = c.name.split(" · ")[1];
                        const active = highlightCorridor === c.id;
                        return (
                          <li key={c.id}>
                            <button
                              onClick={() => {
                                play("click");
                                setHighlightCorridor(active ? null : c.id);
                              }}
                              data-testid={`legend-corridor-${c.id}`}
                              className={`w-full flex items-center gap-2 rounded-md px-1.5 py-1 text-left transition-colors ${
                                active ? "bg-[#F2ECE0]" : "hover:bg-[#F2ECE0]/60"
                              } ${highlightCorridor && !active ? "opacity-40" : ""}`}
                            >
                              <span className="h-2.5 w-5 rounded-full shrink-0" style={{ backgroundColor: c.color }} />
                              <span className="text-[10px] leading-tight text-[#2C1810]">
                                <b className="font-mono">K{c.id}</b> {name}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>

              {selectedSite && overlay && (
                <div
                  className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-[360px] z-[500] rounded-xl border-2 border-[#2C1810] bg-[#FFFDF9]/95 backdrop-blur shadow-[4px_4px_0_#2C1810] p-3 text-[#2C1810]"
                  data-testid="map-route-legend"
                >
                  <div className="flex items-start gap-2">
                    <Bus size={15} className="text-[#7A1C1C] mt-0.5 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="font-serif font-bold text-sm leading-tight truncate">{selectedSite.name}</p>
                      <p className="font-mono text-[10px] text-[#8C6D1F] mt-0.5" data-testid="map-route-summary">
                        {overlay.personalised ? `Route from ${originLabel}: ` : "Nearest corridor: "}
                        {overlay.summary}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        play("close");
                        onSelect(null);
                      }}
                      aria-label="Clear route"
                      data-testid="map-route-clear"
                      className="h-7 w-7 shrink-0 rounded-full bg-[#F2ECE0] hover:bg-[#7A1C1C] hover:text-[#F4D57A] flex items-center justify-center transition-colors"
                    >
                      <X size={13} />
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                    {overlay.legs.map((l) => (
                      <span key={l.corridor.id} className="px-2 py-0.5 rounded-full font-mono text-[10px] font-bold text-white" style={{ backgroundColor: l.corridor.color }}>
                        K{l.corridor.id}
                      </span>
                    ))}
                    <span className="inline-flex items-center gap-1 font-mono text-[9px] text-[#5A4A42]">
                      <span className="inline-block w-5 border-t-2 border-dashed border-[#7A1C1C]" /> walk
                    </span>
                    {!overlay.personalised && (
                      <button
                        onClick={() => {
                          play("click");
                          request();
                        }}
                        disabled={status === "locating"}
                        data-testid="map-locate-btn"
                        className="ml-auto inline-flex items-center gap-1 rounded-full bg-[#7A1C1C] text-[#F4D57A] px-2.5 py-1 text-[10px] font-bold hover:bg-[#5C1313] disabled:opacity-60"
                      >
                        <LocateFixed size={11} /> {status === "locating" ? "Locating…" : "Route from me"}
                      </button>
                    )}
                    <button
                      onClick={() => {
                        play("open");
                        setDrawerOpen(true);
                      }}
                      data-testid="map-open-drawer"
                      className="ml-auto inline-flex items-center gap-1 rounded-full border border-[#7A1C1C]/40 text-[#7A1C1C] px-2.5 py-1 text-[10px] font-bold hover:bg-[#7A1C1C]/10"
                    >
                      Details <ArrowRight size={11} />
                    </button>
                  </div>
                </div>
              )}

              <MapContainer
                center={[-7.05, 110.42]}
                zoom={11}
                scrollWheelZoom={true}
                style={{ height: "560px", width: "100%" }}
                whenCreated={(m) => (mapRef.current = m)}
              >
                <IntroZoom />
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {sites.map((s) => (
                  <Marker
                    key={s.id}
                    position={[s.coordinates.lat, s.coordinates.lng]}
                    icon={createPinIcon(selectedId === s.id)}
                    eventHandlers={{
                      click: () => {
                        play("pin");
                        onSelect(s.id);
                        setDrawerOpen(true);
                      },
                      mouseover: () => play("hover"),
                    }}
                  />
                ))}
                {showAll && <AllCorridorsLayer highlightId={highlightCorridor} />}
                <BrtMapOverlay site={selectedSite} />
              </MapContainer>
            </div>
            <p className="mt-3 text-center font-mono text-[11px] uppercase tracking-widest text-[#8C6D1F]">
              Interactive Map · BRT (Bus Rapid Transit — Trans Semarang) corridors drawn when a site is selected
            </p>
          </div>
        </div>
      </div>

      <SiteDrawer
        site={drawerOpen ? selectedSite : null}
        onClose={() => setDrawerOpen(false)}
        onShowRoute={() => {
          setDrawerOpen(false);
          document.querySelector("#peta")?.scrollIntoView({ behavior: "smooth" });
        }}
        onFullDetail={onOpenFullDetail}
      />
    </section>
  );
};
