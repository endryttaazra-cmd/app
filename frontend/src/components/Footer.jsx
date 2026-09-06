import { Landmark, ExternalLink } from "lucide-react";

const links = [
  { label: "Dinas Kebudayaan Kota Semarang", href: "https://kebudayaan.semarangkota.go.id" },
  { label: "Balai Pelestarian Kebudayaan Wilayah X", href: "https://kebudayaan.kemdikbud.go.id" },
  { label: "Peta Trans Semarang", href: "https://transsemarang.semarangkota.go.id" },
];

export const Footer = () => {
  return (
    <footer id="transport" className="relative bg-[#2C1212] text-[#F4E7C6] pt-16 pb-8 mt-8">
      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="h-10 w-10 rounded-full bg-[#7A1C1C] flex items-center justify-center border-2 border-[#C5A059]">
              <Landmark size={19} className="text-[#F4D57A]" />
            </span>
            <div>
              <p className="font-serif text-lg font-bold text-[#FDFBF7]">
                CandiSemarang.id
              </p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#C5A059]">
                ODCB Ancient Sites Portal
              </p>
            </div>
          </div>
          <p className="text-sm text-[#F2ECE0]/80 leading-relaxed">
            Disusun untuk Kompetisi Akademik Cagar Budaya Semarang 2026 oleh
            Tim Peneliti Kelas X-8, SMA Negeri 5 Semarang.
          </p>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#C5A059] mb-4">
            Panduan Transportasi
          </p>
          <ul className="space-y-2 text-sm text-[#F2ECE0]/90">
            <li>• BRT Trans Semarang — Koridor 1 s.d. 7</li>
            <li>• Trans Jateng — Semarang–Bawen / Kendal</li>
            <li>• Tarif Umum Rp 3.500 · Pelajar Rp 1.000</li>
            <li>• Deep-link Grab & Gojek per situs tersedia</li>
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#C5A059] mb-4">
            Referensi Resmi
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
        <p>© 2026 CandiSemarang.id · Karya Digital SMA N 5 Semarang Kelas X-8</p>
        <p className="font-mono uppercase tracking-widest text-[#C5A059]">Est. 2026 · Semarang, Jawa Tengah</p>
      </div>
    </footer>
  );
};
