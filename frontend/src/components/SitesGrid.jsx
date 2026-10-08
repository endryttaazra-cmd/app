import { useMemo, useState, useEffect } from "react";
import { sites, siteCategories, centuryFilters } from "@/data/sitesData";
import { useSfxContext } from "@/context/SfxContext";
import { ScrollText, Landmark, Images, MousePointerClick } from "lucide-react";
import { SiteDetailModal } from "@/components/SiteDetailModal";

const CATEGORY_STYLES = {
  lingga: { bg: "#7A1C1C", text: "#F4D57A" },
  yoni: { bg: "#1F5F5B", text: "#FFFFFF" },
  "watu-lumpang": { bg: "#8C6D1F", text: "#FFFFFF" },
  nisan: { bg: "#4A3B32", text: "#FFFFFF" },
};

const SiteFrame = ({ site, onOpen, index }) => {
  const { play } = useSfxContext();
  const cat = CATEGORY_STYLES[site.category];
  return (
    <button
      id={`site-${site.id}`}
      data-testid={`site-frame-${site.id}`}
      onClick={() => {
        play("open");
        onOpen(site);
      }}
      onMouseEnter={() => play("hover")}
      style={{ animationDelay: `${index * 70}ms` }}
      className="group text-left site-frame-enter focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C5A059]"
    >
      <div className="relative p-3 sm:p-4 rounded-sm frame-gold shadow-[0_18px_40px_rgba(44,24,16,0.35)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[-0.6deg]">
        <div className="frame-matte p-2 sm:p-3">
          <div className="relative aspect-[4/5] overflow-hidden bg-[#2C1810]">
            <img
              src={site.photos[0].src}
              alt={site.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/70 via-transparent to-transparent" />
            <span
              className="absolute top-3 left-3 px-2 py-1 rounded-sm font-mono text-[9px] uppercase tracking-widest"
              style={{ backgroundColor: cat.bg, color: cat.text }}
            >
              {site.category.replace("-", " ")}
            </span>
            <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-sm bg-[#2C1810]/70 text-[#F4D57A] font-mono text-[9px]">
              <Images size={10} /> {site.photos.length}
            </span>
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F9F5EC]/95 text-[#7A1C1C] font-serif font-bold text-xs px-4 py-2 shadow-lg">
                <MousePointerClick size={13} /> Open Site Data
              </span>
            </div>
          </div>
        </div>
        <div className="mt-3 mx-auto w-[88%] brass-plate px-3 py-2 text-center">
          <p className="font-serif font-bold text-[#2C1810] text-sm sm:text-base leading-tight line-clamp-2">
            {site.name}
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#4A3B32]/80 mt-1">{site.era}</p>
        </div>
      </div>
    </button>
  );
};

export const SitesGrid = ({ focusId, onFocusHandled, onShowOnMap }) => {
  const { play } = useSfxContext();
  const [category, setCategory] = useState("all");
  const [century, setCentury] = useState("all");
  const [openSite, setOpenSite] = useState(null);

  useEffect(() => {
    if (!focusId) return;
    const site = sites.find((s) => s.id === focusId);
    if (site) {
      document.getElementById("situs")?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => setOpenSite(site), 350);
    }
    onFocusHandled();
  }, [focusId, onFocusHandled]);

  const filtered = useMemo(
    () =>
      sites.filter(
        (s) => (category === "all" || s.category === category) && (century === "all" || s.century === century)
      ),
    [category, century]
  );

  return (
    <section
      id="situs"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#F9F5EC] via-[#F2ECE0] to-[#F9F5EC] gallery-wall"
      data-testid="sites-grid-section"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#7A1C1C] text-[#F4D57A] font-mono text-[11px] uppercase tracking-[0.22em] mb-4">
            <Landmark size={13} /> Semarang ODCB Catalog
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#5B1212] leading-tight mb-4">
            Looking Back Through <span className="italic text-[#7A1C1C]">the Corridor of ODCB Time</span>
          </h2>
          <p className="text-base sm:text-lg text-[#5A4A42] leading-relaxed">
            A gallery of Suspected Cultural Heritage Objects across Semarang. Click any framed photo
            to open the full site dossier — history, field research, multi-angle photos, routes, and
            interactive measurement tools.
          </p>
        </div>

        <div className="space-y-4 mb-12">
          <div className="flex flex-wrap gap-2">
            {siteCategories.map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  play("click");
                  setCategory(c.id);
                }}
                data-testid={`filter-category-${c.id}`}
                className={`px-4 py-2 rounded-full text-xs font-serif font-bold uppercase tracking-wider border-2 transition-all ${
                  category === c.id
                    ? "bg-[#7A1C1C] text-[#F4D57A] border-[#7A1C1C] shadow-md"
                    : "bg-[#FFFDF9] text-[#5B1212] border-[#C5A059]/40 hover:border-[#7A1C1C]"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {centuryFilters.map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  play("click");
                  setCentury(c.id);
                }}
                data-testid={`filter-century-${c.id}`}
                className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-widest border transition-all ${
                  century === c.id
                    ? "bg-[#C5A059] text-[#2C1810] border-[#C5A059]"
                    : "bg-transparent text-[#8C6D1F] border-[#C5A059]/50 hover:border-[#8C6D1F]"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 rounded-2xl border-2 border-dashed border-[#C5A059]/50 bg-[#FFFDF9]/50">
            <ScrollText className="mx-auto mb-3 text-[#8C6D1F]" size={32} />
            <p className="font-serif text-lg text-[#5B1212]">No sites match the selected filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-8 lg:gap-10" data-testid="site-frames-grid">
            {filtered.map((s, i) => (
              <SiteFrame key={s.id} site={s} index={i} onOpen={setOpenSite} />
            ))}
          </div>
        )}
      </div>

      <SiteDetailModal site={openSite} onClose={() => setOpenSite(null)} onShowOnMap={onShowOnMap} />
    </section>
  );
};
