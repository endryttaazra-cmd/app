import { useState, useEffect } from "react";
import { Volume2, VolumeX, Menu, X, Landmark } from "lucide-react";
import { useSfxContext } from "@/context/SfxContext";

const links = [
  { href: "#peta", label: "Map" },
  { href: "#situs", label: "ODCB Sites" },
  { href: "#transport", label: "BRT & Access" },
  { href: "#tim", label: "Our Team" },
  { href: "#report", label: "Report a Find" },
];

export const Navigation = () => {
  const { muted, toggleMute, play } = useSfxContext();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href) => {
    play("click");
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      data-testid="site-nav"
      className={`fixed top-0 left-0 right-0 z-[900] transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-md bg-[#F9F5EC]/90 border-b border-[#C5A059]/40 shadow-[0_2px_20px_rgba(122,28,28,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3 sm:py-4 flex items-center justify-between">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            play("click");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-3 group"
          data-testid="nav-brand"
        >
          <span className="inline-flex items-center justify-center h-11 w-11 rounded-full bg-[#2C1212] p-1 shadow-[0_0_0_2px_#C5A059] group-hover:rotate-6 transition-transform overflow-hidden">
            <img
              src="/images/logo-odcb.jpeg"
              alt="Logo ODCB Explorers Semarang"
              className="h-full w-full object-cover rounded-full"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-serif font-bold text-lg sm:text-xl text-[#5B1212] tracking-tight">
              Path-Finder
            </span>
            <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.12em] text-[#8C6D1F] max-w-[260px] sm:max-w-none">
              Web-Based Archaeological Navigation System for Temple Sites in Semarang City
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => handleNav(l.href)}
              onMouseEnter={() => play("hover")}
              className="text-sm font-medium text-[#3E322B] hover:text-[#7A1C1C] relative group transition-colors"
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-[2px] w-0 bg-[#C5A059] group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              toggleMute();
            }}
            aria-label={muted ? "Enable sound" : "Mute sound"}
            data-testid="sfx-mute-toggle"
            className="relative h-10 w-10 rounded-full border-2 border-[#C5A059]/60 bg-[#FFFDF9] text-[#7A1C1C] hover:bg-[#7A1C1C] hover:text-[#F4D57A] hover:border-[#7A1C1C] transition-all duration-300 flex items-center justify-center shadow-sm"
          >
            {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
            {!muted && (
              <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-[#C5A059] animate-pulse" />
            )}
          </button>

          <button
            className="lg:hidden h-10 w-10 rounded-full border-2 border-[#7A1C1C]/40 bg-[#FFFDF9] text-[#7A1C1C] flex items-center justify-center"
            onClick={() => {
              play("click");
              setOpen((o) => !o);
            }}
            aria-label="Menu"
            data-testid="mobile-menu-toggle"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[#C5A059]/40 bg-[#F9F5EC]/95 backdrop-blur">
          <div className="px-6 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => handleNav(l.href)}
                className="text-left px-3 py-3 rounded-lg text-[#3E322B] hover:bg-[#7A1C1C]/10 hover:text-[#7A1C1C] font-medium transition-colors"
                data-testid={`nav-mobile-${l.label.toLowerCase()}`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
