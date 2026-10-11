import { useEffect, useState } from "react";
import {
  X,
  MapPin,
  Bus,
  Phone,
  Users,
  BookOpen,
  ScrollText,
  Pickaxe,
  Search,
  MessageSquareQuote,
  FlaskConical,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Expand,
  Route,
} from "lucide-react";
import { buildGrabLink, buildGojekLink, buildGoogleMapsLink } from "@/data/sitesData";
import { useSfxContext } from "@/context/SfxContext";
import { MeasurementTool } from "@/components/MeasurementTool";
import { SiteAiBox } from "@/components/SiteAiBox";
import { BrtRoutePlanner } from "@/components/BrtRoutePlanner";

const Box = ({ title, icon: Icon, children, className = "", testId }) => (
  <div
    data-testid={testId}
    className={`rounded-xl border-2 border-[#2C1810] bg-[#FFFDF9] shadow-[4px_4px_0_#2C1810] p-4 sm:p-5 ${className}`}
  >
    {title && (
      <h4 className="flex items-center gap-2 font-serif font-bold text-[#5B1212] text-sm uppercase tracking-wider mb-3">
        {Icon && <Icon size={15} className="text-[#7A1C1C]" />} {title}
      </h4>
    )}
    {children}
  </div>
);

const Lightbox = ({ photos, index, onClose, onNav }) => {
  const p = photos[index];
  return (
    <div
      className="fixed inset-0 z-[1400] bg-[#2C1810]/95 flex flex-col items-center justify-center p-4"
      onClick={(e) => { e.stopPropagation(); onClose(); }}
      data-testid="photo-lightbox"
    >
      <button
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        data-testid="lightbox-close"
        className="absolute top-4 right-4 h-10 w-10 rounded-full bg-[#C5A059] text-[#2C1810] flex items-center justify-center"
      >
        <X size={18} />
      </button>
      <img
        src={p.src}
        alt={p.angle}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[78vh] max-w-full rounded-xl border-4 border-[#C5A059] object-contain"
      />
      <p className="mt-4 font-mono text-xs uppercase tracking-widest text-[#F4D57A]" data-testid="lightbox-angle">
        {index + 1}/{photos.length} — {p.angle}
      </p>
      <button
        onClick={(e) => { e.stopPropagation(); onNav(-1); }}
        data-testid="lightbox-prev"
        className="absolute left-4 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-[#F9F5EC]/90 text-[#7A1C1C] flex items-center justify-center"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); onNav(1); }}
        data-testid="lightbox-next"
        className="absolute right-4 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-[#F9F5EC]/90 text-[#7A1C1C] flex items-center justify-center"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

const RESEARCH_BLOCKS = [
  { key: "excavation", label: "Excavation", Icon: Pickaxe },
  { key: "fieldResearch", label: "Field Research", Icon: Search },
  { key: "interview", label: "Interview", Icon: MessageSquareQuote },
  { key: "analysis", label: "Professional Data Analysis", Icon: FlaskConical },
];

export const SiteDetailModal = ({ site, onClose, onShowOnMap }) => {
  const { play } = useSfxContext();
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!site) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && (lightbox !== null ? setLightbox(null) : onClose());
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [site, lightbox, onClose]);

  if (!site) return null;
  const { lat, lng } = site.coordinates;
  const close = () => {
    play("close");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[1300] bg-[#2C1810]/80 backdrop-blur-sm overflow-y-auto"
      onClick={close}
      data-testid="site-detail-modal"
    >
      <div className="min-h-full flex items-start justify-center p-3 sm:p-6 lg:p-8">
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-7xl bg-[#F9F5EC] border-4 border-[#2C1810] rounded-2xl shadow-[0_30px_80px_rgba(0,0,0,0.5)] animate-in fade-in zoom-in-95 duration-300"
        >
          <button
            onClick={close}
            data-testid="modal-close"
            className="absolute -top-4 -right-4 z-20 h-11 w-11 rounded-full bg-[#7A1C1C] text-[#F4D57A] border-2 border-[#2C1810] hover:bg-[#5C1313] flex items-center justify-center shadow-lg transition-colors"
          >
            <X size={18} />
          </button>

          <div className="grid lg:grid-cols-12">
            <div className="lg:col-span-9 xl:col-span-10 p-4 sm:p-6 lg:p-8 grid md:grid-cols-2 gap-5">
              {/* LEFT COLUMN */}
              <div className="space-y-5">
                <Box testId="modal-title-box">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#8C6D1F] mb-1">
                    CandiSemarang.id · ODCB Catalog
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#4A0E0E] leading-tight" data-testid="modal-site-name">
                    {site.name}
                  </h3>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="px-2.5 py-1 rounded-full bg-[#7A1C1C] text-[#F4D57A] font-mono text-[10px] uppercase tracking-wider">
                      {site.classification}
                    </span>
                    <span className="px-2.5 py-1 rounded-full border border-[#C5A059] bg-[#C5A059]/15 font-mono text-[10px] text-[#5B1212] font-bold">
                      {site.era}
                    </span>
                    <span className="px-2.5 py-1 rounded-full border border-[#C5A059] bg-[#C5A059]/15 font-mono text-[10px] text-[#5B1212] font-bold">
                      {site.kingdom}
                    </span>
                  </div>
                </Box>

                <Box title="Background, History & Location" icon={ScrollText} testId="modal-history-box">
                  <div className="space-y-3 text-sm text-[#3E322B] leading-relaxed">
                    <p>{site.history}</p>
                    <p>{site.significance}</p>
                  </div>
                  <div className="mt-4 rounded-lg bg-[#F2ECE0] border border-[#C5A059]/60 p-3 flex gap-2">
                    <MapPin size={14} className="text-[#7A1C1C] mt-0.5 shrink-0" />
                    <div className="text-xs text-[#3E322B]">
                      <p className="font-semibold">{site.address}</p>
                      <p className="font-mono text-[10px] text-[#8C6D1F] mt-0.5">
                        {lat.toFixed(5)}° S, {lng.toFixed(5)}° E
                      </p>
                      <p className="italic text-[10px] text-[#5A4A42] mt-0.5">{site.locationNote}</p>
                    </div>
                  </div>
                </Box>

                <Box title="Excavation, Research, Interview & Analysis" icon={BookOpen} testId="modal-research-box">
                  <div className="space-y-4">
                    {RESEARCH_BLOCKS.map(({ key, label, Icon }) => (
                      <div key={key} className="border-l-4 border-[#C5A059] pl-3">
                        <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#7A1C1C] font-bold mb-1">
                          <Icon size={12} /> {label}
                        </p>
                        <p className="text-sm text-[#3E322B] leading-relaxed">{site.research[key]}</p>
                      </div>
                    ))}
                  </div>
                </Box>

                <div className="grid grid-cols-2 gap-4">
                  <Box title="Community Hub" icon={Users} className="col-span-2 sm:col-span-1" testId="modal-community-box">
                    <p className="text-sm font-semibold text-[#2C1810] leading-snug">{site.community.name}</p>
                    <p className="text-xs text-[#5A4A42] mt-1">{site.community.role}</p>
                  </Box>
                  <Box title="Call" icon={Phone} className="col-span-2 sm:col-span-1" testId="modal-call-box">
                    <a
                      href={`tel:${site.community.phone.replace(/[^+\d]/g, "")}`}
                      onClick={() => play("click")}
                      data-testid="modal-call-link"
                      className="inline-flex items-center gap-2 rounded-full bg-[#7A1C1C] text-[#F4D57A] px-4 py-2 text-sm font-bold hover:bg-[#5C1313] transition-colors"
                    >
                      <Phone size={14} /> {site.community.phone}
                    </a>
                  </Box>
                  <Box title="Credit" className="col-span-2" testId="modal-credit-box">
                    <ul className="space-y-1 text-[11px] text-[#5A4A42]">
                      {site.credits.map((c, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-[#C5A059]">◆</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </Box>
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4" data-testid="modal-photo-grid">
                  {site.photos.map((p, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        play("open");
                        setLightbox(i);
                      }}
                      data-testid={`modal-photo-${i}`}
                      className="group relative aspect-square rounded-xl border-2 border-[#2C1810] overflow-hidden shadow-[4px_4px_0_#2C1810] bg-[#2C1810]"
                    >
                      <img
                        src={p.src}
                        alt={p.angle}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/80 to-transparent opacity-80" />
                      <span className="absolute bottom-2 left-2 right-2 text-left font-mono text-[10px] uppercase tracking-wider text-[#F4D57A]">
                        Pic {i + 1} · {p.angle}
                      </span>
                      <Expand
                        size={16}
                        className="absolute top-2 right-2 text-[#F9F5EC] opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </button>
                  ))}
                </div>

                <div className="space-y-3">
                  <a
                    href={buildGojekLink(lat, lng, site.name)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => play("click")}
                    data-testid="modal-gojek-btn"
                    className="flex items-center justify-center gap-2 w-full rounded-xl border-2 border-[#2C1810] bg-[#0C6B39] text-white font-serif font-bold text-base py-3.5 shadow-[4px_4px_0_#2C1810] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#2C1810] transition-all"
                  >
                    Go to Gojek <ExternalLink size={15} />
                  </a>
                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href={buildGrabLink(lat, lng, site.name)}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => play("click")}
                      data-testid="modal-grab-btn"
                      className="flex items-center justify-center gap-1.5 rounded-xl border-2 border-[#2C1810] bg-[#00B14F] text-white font-bold text-sm py-2.5 shadow-[3px_3px_0_#2C1810] hover:translate-y-0.5 hover:shadow-[1px_1px_0_#2C1810] transition-all"
                    >
                      Grab <ExternalLink size={12} />
                    </a>
                    <a
                      href={buildGoogleMapsLink(lat, lng)}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => play("click")}
                      data-testid="modal-gmaps-btn"
                      className="flex items-center justify-center gap-1.5 rounded-xl border-2 border-[#2C1810] bg-[#FFFDF9] text-[#7A1C1C] font-bold text-sm py-2.5 shadow-[3px_3px_0_#2C1810] hover:translate-y-0.5 hover:shadow-[1px_1px_0_#2C1810] transition-all"
                    >
                      Google Maps <ExternalLink size={12} />
                    </a>
                  </div>
                </div>

                <Box title="BRT Stop Route to Location" icon={Bus} testId="modal-brt-box">
                  <BrtRoutePlanner site={site} />
                  <button
                    onClick={() => {
                      play("click");
                      onClose();
                      onShowOnMap(site.id);
                    }}
                    data-testid="modal-show-on-map"
                    className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[#2C1810] bg-[#C5A059] text-[#2C1810] font-bold text-xs py-2.5 shadow-[3px_3px_0_#2C1810] hover:translate-y-0.5 hover:shadow-[1px_1px_0_#2C1810] transition-all"
                  >
                    <Route size={14} /> Show this route on the map
                  </button>
                </Box>

                <SiteAiBox key={site.id} site={site} />
              </div>
            </div>

            {/* MEASUREMENT SIDEBAR */}
            <aside className="lg:col-span-3 xl:col-span-2 border-t-4 lg:border-t-0 lg:border-l-4 border-[#2C1810] bg-[#F2ECE0] rounded-b-xl lg:rounded-bl-none lg:rounded-r-xl">
              <MeasurementTool dimensions={site.dimensions} siteName={site.name} siteId={site.id} />
            </aside>
          </div>
        </div>
      </div>

      {lightbox !== null && (
        <Lightbox
          photos={site.photos}
          index={lightbox}
          onClose={() => {
            play("close");
            setLightbox(null);
          }}
          onNav={(d) => {
            play("click");
            setLightbox((v) => (v + d + site.photos.length) % site.photos.length);
          }}
        />
      )}
    </div>
  );
};
