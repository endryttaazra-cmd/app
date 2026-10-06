import { Landmark, ExternalLink } from "lucide-react";

const links = [
  { label: "Semarang Cultural Office", href: "https://kebudayaan.semarangkota.go.id" },
  { label: "Heritage Preservation Bureau (BPK) Region X", href: "https://kebudayaan.kemdikbud.go.id" },
  { label: "Trans Semarang Map", href: "https://transsemarang.semarangkota.go.id" },
];

export const Footer = () => {
  return (
    <footer id="transport" className="relative bg-[#2C1212] text-[#F4E7C6] pt-16 pb-8 mt-8">
      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="h-11 w-11 rounded-full bg-[#2C1212] p-1 border-2 border-[#C5A059] overflow-hidden">
              <img src="/images/logo-odcb.jpeg" alt="ODCB Explorers Semarang" className="w-full h-full object-cover rounded-full" />
            </span>
            <div>
              <p className="font-serif text-lg font-bold text-[#FDFBF7]">
                ODCB Explorers Semarang
              </p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#C5A059]">
                Ancient Sites Portal
              </p>
            </div>
          </div>
          <p className="text-sm text-[#F2ECE0]/80 leading-relaxed">
            Developed by the Research Team of SMA Negeri 5 Semarang to document and
            preserve Suspected Cultural Heritage Objects (ODCB) across Semarang City.
          </p>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#C5A059] mb-4">
            Transportation Guide
          </p>
          <ul className="space-y-2 text-sm text-[#F2ECE0]/90">
            <li>• Trans Semarang BRT — Corridors 1 through 7</li>
            <li>• Trans Jateng — Semarang–Bawen / Kendal</li>
            <li>• Fare: IDR 3,500 (public) · IDR 1,000 (student)</li>
            <li>• Grab & Gojek deep-links available per site</li>
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#C5A059] mb-4">
            Official References
          </p>
          <ul className="space-y-2 text-sm">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-[#F2ECE0]/90 hover:text-[#C5A059] transition-colors"
                >
                  {l.label} <ExternalLink size={11} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-12 pt-6 border-t border-[#C5A059]/30 flex flex-col sm:flex-row justify-between gap-2 text-xs text-[#F2ECE0]/70">
        <p>© 2026 ODCB Explorers Semarang · A Digital Research Project by SMA N 5 Semarang</p>
        <p className="font-mono uppercase tracking-widest text-[#C5A059]">Est. 2026 · Semarang, Central Java</p>
      </div>
    </footer>
  );
};
