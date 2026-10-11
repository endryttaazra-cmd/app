import { teamMembers } from "@/data/sitesData";
import { useSfxContext } from "@/context/SfxContext";
import { Mail, Instagram, Linkedin, GraduationCap, Sparkles } from "lucide-react";

export const TeamSection = () => {
  const { play } = useSfxContext();

  return (
    <section
      id="tim"
      className="relative py-20 sm:py-28 bg-[#F9F5EC]"
      data-testid="team-section"
    >
      {/* Decorative element */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(197,160,89,0.12), transparent 40%), radial-gradient(circle at 85% 80%, rgba(122,28,28,0.08), transparent 40%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#C5A059]/20 border-2 border-[#C5A059] font-mono text-[11px] uppercase tracking-[0.22em] text-[#8C6D1F] mb-4">
            <Sparkles size={13} /> SMAN 5 Semarang Research Team
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#5B1212] leading-tight mb-4">
            Academic <span className="italic text-[#7A1C1C]">& Digital Collaboration</span> — SMA N 5 Semarang
          </h2>
          <p className="text-base sm:text-lg text-[#5A4A42] leading-relaxed">
            Profile of the founders of the ODCB Ancient Sites Portal — a team that conducted on-site field research to gather real data, designed the entire website to support ODCB documentation, and raises public awareness about preserving these heritage sites.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((m, idx) => (
            <article
              key={m.id}
              data-testid={`team-card-${idx}`}
              onMouseEnter={() => play("hover")}
              className="group relative rounded-2xl overflow-hidden bg-[#FFFDF9] border-2 border-[#C5A059]/30 hover:border-[#C5A059] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(122,28,28,0.15)]"
            >
              {/* Number badge */}
              <span className="absolute top-4 left-4 z-10 h-8 w-8 rounded-full bg-[#7A1C1C] text-[#F4D57A] font-serif font-bold text-sm flex items-center justify-center border-2 border-[#C5A059]">
                {idx + 1}
              </span>

              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={m.photo}
                  alt={m.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C1810]/85 via-[#2C1810]/20 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#C5A059] mb-1">
                    {m.age ? `Age ${m.age} · ` : ""}Class X-8 · Founder
                  </p>
                  <h3 className="font-serif text-xl font-bold text-[#FDFBF7] leading-tight">
                    {m.name}
                  </h3>
                </div>
              </div>

              <div className="p-5 space-y-3">
                <p className="text-sm font-serif font-bold text-[#7A1C1C] leading-tight">
                  {m.role}
                </p>
                <p className="flex items-start gap-1.5 text-xs text-[#5A4A42] leading-relaxed">
                  <GraduationCap size={13} className="text-[#8C6D1F] mt-0.5 shrink-0" />
                  {m.school}
                </p>
                <p className="text-xs text-[#3E322B] leading-relaxed border-l-2 border-[#C5A059] pl-3 italic">
                  {m.portfolio}
                </p>

                <div className="flex gap-2 pt-2 border-t border-[#C5A059]/30">
                  <a
                    href={`mailto:${m.contact.email}`}
                    onClick={() => play("click")}
                    className="flex-1 h-9 rounded-lg bg-[#7A1C1C]/10 text-[#7A1C1C] hover:bg-[#7A1C1C] hover:text-[#F4D57A] flex items-center justify-center transition-colors"
                    data-testid={`team-mail-${idx}`}
                    title={m.contact.email}
                  >
                    <Mail size={14} />
                  </a>
                  <a
                    href={`https://instagram.com/${m.contact.instagram.replace("@", "")}`}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => play("click")}
                    className="flex-1 h-9 rounded-lg bg-[#7A1C1C]/10 text-[#7A1C1C] hover:bg-[#7A1C1C] hover:text-[#F4D57A] flex items-center justify-center transition-colors"
                    data-testid={`team-ig-${idx}`}
                    title={m.contact.instagram}
                  >
                    <Instagram size={14} />
                  </a>
                  {m.contact.linkedin && (
                    <a
                      href={`https://linkedin.com/in/${m.contact.linkedin}`}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => play("click")}
                      className="flex-1 h-9 rounded-lg bg-[#7A1C1C]/10 text-[#7A1C1C] hover:bg-[#7A1C1C] hover:text-[#F4D57A] flex items-center justify-center transition-colors"
                      data-testid={`team-linkedin-${idx}`}
                      title={m.contact.linkedin}
                    >
                      <Linkedin size={14} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
