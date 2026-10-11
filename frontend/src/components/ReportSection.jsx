import { Phone, MessageCircle, Camera, MapPin, Ban, Megaphone, LocateFixed, ShieldCheck } from "lucide-react";
import { useSfxContext } from "@/context/SfxContext";
import { useLocation } from "@/context/LocationContext";

export const REPORT_HOTLINE = "0851 7329 6133";
const digits = REPORT_HOTLINE.replace(/\D/g, "");
const waNumber = "62" + digits.slice(1);

const STEPS = [
  { Icon: Ban, title: "Do not move or clean it", text: "Leave the object exactly where you found it — position and soil layers are archaeological evidence." },
  { Icon: Camera, title: "Photograph it", text: "Take photos from several angles with an everyday object (coin, pen) for scale." },
  { Icon: MapPin, title: "Note the location", text: "Record the address or share your GPS coordinates and any local stories about the stone." },
  { Icon: Megaphone, title: "Report it", text: "Call or WhatsApp the hotline below. We forward verified reports to BPK Wilayah X Jawa Tengah." },
];

export const ReportSection = () => {
  const { play } = useSfxContext();
  const { position, status, request } = useLocation();

  const coords = position ? `${position.lat.toFixed(5)}, ${position.lng.toFixed(5)}` : "(add location)";
  const waText = encodeURIComponent(
    `Hello Path-Finder / SMAN 5 Semarang, I would like to report a suspected cultural heritage object (ODCB).\nLocation: ${coords}\nDescription: \nPhotos attached.`
  );

  return (
    <section id="report" className="relative py-20 sm:py-28 bg-[#2C1212] text-[#F4E7C6] overflow-hidden" data-testid="report-section">
      <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "radial-gradient(#F4D57A 1px, transparent 1px)", backgroundSize: "26px 26px" }} />
      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#C5A059] text-[#2C1810] font-mono text-[11px] uppercase tracking-[0.22em] mb-5">
            <ShieldCheck size={13} /> Community Reporting
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FDFBF7] leading-tight mb-5">
            Found an Ancient Stone? <span className="italic text-[#F4D57A]">Help Us Protect It.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#F4E7C6]/85 leading-relaxed mb-8">
            Many of Semarang's heritage objects were discovered by ordinary residents — in cemeteries, rice fields, and
            backyards. If you find a stone that looks like a lingga, yoni, mortar stone, or carved temple block, report it.
            Every report helps preserve the city's history.
          </p>

          <div className="rounded-2xl border-2 border-[#C5A059] bg-[#3A1818] p-5 sm:p-6 shadow-[6px_6px_0_#C5A059]" data-testid="report-hotline-card">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#C5A059] mb-2">ODCB Report Hotline · SMAN 5 Semarang</p>
            <p className="font-serif text-3xl sm:text-4xl font-extrabold text-[#F4D57A] tracking-wide" data-testid="report-hotline-number">
              {REPORT_HOTLINE}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mt-5">
              <a
                href={`tel:${digits}`}
                onClick={() => play("click")}
                data-testid="report-call-btn"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#7A1C1C] text-[#F4D57A] border-2 border-[#F4D57A]/40 font-bold py-3 hover:bg-[#5C1313] transition-colors"
              >
                <Phone size={16} /> Call now
              </a>
              <a
                href={`https://wa.me/${waNumber}?text=${waText}`}
                target="_blank"
                rel="noreferrer"
                onClick={() => play("click")}
                data-testid="report-wa-btn"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] text-[#0B2A17] font-bold py-3 hover:bg-[#1EBE5B] transition-colors"
              >
                <MessageCircle size={16} /> Report via WhatsApp
              </a>
            </div>
            <button
              onClick={() => {
                play("click");
                request();
              }}
              disabled={status === "locating"}
              data-testid="report-attach-location"
              className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#C5A059]/50 text-[#F4E7C6] text-xs py-2 hover:bg-[#C5A059]/10 disabled:opacity-60"
            >
              <LocateFixed size={13} />
              {position ? `GPS attached to message: ${coords}` : status === "locating" ? "Locating…" : status === "denied" ? "Location denied — type the address in the message" : "Attach my GPS location to the report"}
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4 lg:pt-6" data-testid="report-steps">
          {STEPS.map(({ Icon, title, text }, i) => (
            <div
              key={title}
              className="group rounded-2xl border border-[#C5A059]/40 bg-[#FFFDF9]/[0.04] backdrop-blur p-5 hover:border-[#F4D57A] hover:bg-[#FFFDF9]/[0.08] transition-colors"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="h-10 w-10 rounded-full bg-[#C5A059] text-[#2C1810] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Icon size={18} />
                </span>
                <span className="font-mono text-[10px] text-[#C5A059]">STEP 0{i + 1}</span>
              </div>
              <h3 className="font-serif font-bold text-lg text-[#FDFBF7] mb-1.5">{title}</h3>
              <p className="text-sm text-[#F4E7C6]/80 leading-relaxed">{text}</p>
            </div>
          ))}
          <p className="sm:col-span-2 text-xs text-[#F4E7C6]/60 leading-relaxed border-t border-[#C5A059]/30 pt-4">
            Under Indonesian Law No. 11/2010 on Cultural Heritage, anyone who finds a suspected heritage object is obliged
            to report it to the local government or cultural heritage authority within 30 days.
          </p>
        </div>
      </div>
    </section>
  );
};
