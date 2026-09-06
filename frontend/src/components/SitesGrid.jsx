import { useMemo, useState, useEffect } from "react";
import { sites, siteCategories, centuryFilters, buildGrabLink, buildGojekLink, buildGoogleMapsLink } from "@/data/sitesData";
import { useSfxContext } from "@/context/SfxContext";
import { MapPin, Bus, ExternalLink, ChevronLeft, ChevronRight, ScrollText, Landmark } from "lucide-react";

const CATEGORY_STYLES = {
  candi: { bg: "#7A1C1C", text: "#F4D57A", border: "#D4AF37" },
  petirtaan: { bg: "#1F5F5B", text: "#FFFFFF", border: "#A3E0DC" },
  prasasti: { bg: "#4A3B32", text: "#FFFFFF", border: "#C5A059" },
  situs: { bg: "#8C6D1F", text: "#FFFFFF", border: "#F2ECE0" },
};

const PhotoCarousel = ({ images, siteId }) => {
  const [i, setI] = useState(0);
  const { play } = useSfxContext();
  return (
    <div className="relative h-56 sm:h-64 overflow-hidden bg-[#2C1810]">
      {images.map((src, idx) => (
        <img
          key={idx}
          src={src}
          alt=""
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            idx === i ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/70 via-transparent" />
      {images.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              play("click");
              setI((v) => (v - 1 + images.length) % images.length);
            }}
            className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-[#F9F5EC]/85 hover:bg-[#F9F5EC] text-[#7A1C1C] flex items-center justify-center backdrop-blur-sm"
            data-testid={`carousel-prev-${siteId}`}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              play("click");
              setI((v) => (v + 1) % images.length);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-[#F9F5EC]/85 hover:bg-[#F9F5EC] text-[#7A1C1C] flex items-center justify-center backdrop-blur-sm"
            data-testid={`carousel-next-${siteId}`}
          >
            <ChevronRight size={16} />
          </button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all ${
                  idx === i ? "w-6 bg-[#C5A059]" : "w-1.5 bg-[#F9F5EC]/60"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const SiteCard = ({ site, focused }) => {
  const { play } = useSfxContext();
  const catStyle = CATEGORY_STYLES[site.category];

  return (
    <article
      id={`site-${site.id}`}
      data-testid={`site-card-${site.id}`}
      className={`group relative rounded-2xl overflow-hidden bg-[#FFFDF9] border-2 transition-all duration-500 ${
        focused
          ? "border-[#C5A059] shadow-[0_20px_50px_rgba(197,160,89,0.4)] scale-[1.01]"
          : "border-[#7A1C1C]/15 hover:border-[#C5A059] hover:shadow-[0_20px_40px_rgba(122,28,28,0.15)] hover:-translate-y-1"
      }`}
      onMouseEnter={() => play("hover")}
    >
      <PhotoCarousel images={site.images} siteId={site.id} />

      <div className="p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <span
              className="inline-block px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest mb-2 border"
              style={{
                backgroundColor: catStyle.bg,
                color: catStyle.text,
                borderColor: catStyle.border,
              }}
            >
              {site.classification}
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2C1810] leading-tight">
              {site.name}
            </h3>
          </div>
          <span className="shrink-0 px-2.5 py-1 rounded-md bg-[#F2ECE0] border border-[#C5A059]/50 font-mono text-[10px] font-bold text-[#7A1C1C] tracking-wider">
            {site.era}
          </span>
        </div>

        <p className="text-sm text-[#3E322B] leading-relaxed line-clamp-4">
          {site.history}
        </p>

        <div className="rounded-lg bg-[#F9F5EC] border border-[#C5A059]/30 p-3 space-y-1.5">
          <div className="flex items-start gap-2">
            <MapPin size={13} className="text-[#7A1C1C] mt-0.5 shrink-0" />
            <div className="text-xs text-[#3E322B] leading-relaxed">
              <p>{site.address}</p>
              <p className="font-mono text-[10px] text-[#8C6D1F] mt-0.5">
                {site.coordinates.lat.toFixed(4)}° S, {site.coordinates.lng.toFixed(4)}° E
              </p>
              <p className="italic text-[10px] text-[#5A4A42] mt-0.5">
                {site.locationNote}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-[#7A1C1C]/5 border border-[#7A1C1C]/15 p-3">
          <div className="flex items-center gap-2 text-xs text-[#5B1212] font-semibold mb-1.5">
            <Bus size={13} /> BRT Trans Semarang
          </div>
          <p className="text-xs text-[#3E322B]">
            <span className="font-mono text-[10px] text-[#8C6D1F]">
              {site.brt.corridor}
            </span>{" "}
            — Halte terdekat: <b>{site.brt.nearestStop}</b> ({site.brt.walkDistance})
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2">
          <a
            href={buildGrabLink(site.coordinates.lat, site.coordinates.lng, site.name)}
            target="_blank"
            rel="noreferrer"
            onClick={() => play("click")}
            data-testid={`card-grab-${site.id}`}
            className="text-center text-[11px] font-bold py-2 rounded-lg bg-[#00B14F] text-white hover:bg-[#008F3F] flex items-center justify-center gap-1 transition-colors"
          >
            Grab <ExternalLink size={10} />
          </a>
          <a
            href={buildGojekLink(site.coordinates.lat, site.coordinates.lng, site.name)}
            target="_blank"
            rel="noreferrer"
            onClick={() => play("click")}
            data-testid={`card-gojek-${site.id}`}
            className="text-center text-[11px] font-bold py-2 rounded-lg bg-[#0C6B39] text-white hover:bg-[#075027] flex items-center justify-center gap-1 transition-colors"
          >
            Gojek <ExternalLink size={10} />
          </a>
          <a
            href={buildGoogleMapsLink(site.coordinates.lat, site.coordinates.lng)}
            target="_blank"
            rel="noreferrer"
            onClick={() => play("click")}
            data-testid={`card-gmaps-${site.id}`}
            className="text-center text-[11px] font-bold py-2 rounded-lg border-2 border-[#7A1C1C]/40 text-[#7A1C1C] hover:bg-[#7A1C1C] hover:text-[#F4D57A] flex items-center justify-center gap-1 transition-colors"
          >
            Maps <ExternalLink size={10} />
          </a>
        </div>
      </div>
    </article>
  );
};

export const SitesGrid = ({ focusId, onFocusHandled }) => {
  const { play } = useSfxContext();
  const [category, setCategory] = useState("all");
  const [century, setCentury] = useState("all");

  useEffect(() => {
    if (focusId) {
      const el = document.getElementById(`site-${focusId}`);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          onFocusHandled();
        }, 60);
      }
    }
  }, [focusId, onFocusHandled]);

  const filtered = useMemo(() => {
    return sites.filter((s) => {
      const okCat = category === "all" || s.category === category;
      const okCent = century === "all" || s.century === century;
      return okCat && okCent;
    });
  }, [category, century]);

  return (
    <section
      id="situs"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#F9F5EC] via-[#F2ECE0] to-[#F9F5EC]"
      data-testid="sites-grid-section"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#7A1C1C] text-[#F4D57A] font-mono text-[11px] uppercase tracking-[0.22em] mb-4">
            <Landmark size={13} /> Katalog ODCB Semarang
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#5B1212] leading-tight mb-4">
            Delapan Situs, <span className="italic text-[#7A1C1C]">Enam Abad Peradaban</span>
          </h2>
          <p className="text-base sm:text-lg text-[#5A4A42] leading-relaxed">
            Kompilasi Objek Diduga Cagar Budaya di kawasan Semarang Raya — dari
            candi Hindu-Siwa, petirtaan sakral, hingga prasasti Wangsa Syailendra.
            Filter berdasarkan tipe atau abad untuk memudahkan eksplorasi.
          </p>
        </div>

        {/* Filters */}
        <div className="space-y-4 mb-10">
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
            <p className="font-serif text-lg text-[#5B1212]">
              Tidak ada situs sesuai filter tersebut.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-7">
            {filtered.map((s) => (
              <SiteCard key={s.id} site={s} focused={focusId === s.id} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
