import { useCallback } from "react";
import { Sparkles } from "lucide-react";
import { useHeritageChat, buildSiteContext } from "@/hooks/useHeritageChat";
import { ChatPanel } from "@/components/ChatPanel";

export const SiteAiBox = ({ site }) => {
  const contextBuilder = useCallback(() => buildSiteContext(site), [site]);
  const chat = useHeritageChat(contextBuilder, site);
  const short = site.name.split(" at ")[0];

  return (
    <div
      className="rounded-xl border-2 border-[#2C1810] bg-[#FFFDF9] shadow-[4px_4px_0_#2C1810] overflow-hidden"
      data-testid="modal-ai-box"
    >
      <div className="flex items-center gap-2 px-4 sm:px-5 py-3 bg-[#2C1810] text-[#F4D57A]">
        <Sparkles size={15} />
        <h4 className="font-serif font-bold text-sm uppercase tracking-wider">Ask AI about this site</h4>
        <span className="ml-auto font-mono text-[9px] uppercase tracking-widest text-[#F4D57A]/70">Claude Sonnet 5.5</span>
      </div>
      <ChatPanel
        chat={chat}
        suggestions={[
          `Summarize ${short} in 3 sentences`,
          "How do I get there from here by BRT?",
          "What did the interview reveal?",
          "How big is it compared to a person?",
        ]}
        placeholder={`Ask about ${short}…`}
        emptyTitle={`Curious about ${short}?`}
        emptyText="The guide has this site's full dossier — history, research, measurements, and routes."
        testId="site-ai"
        className="h-[340px]"
      />
    </div>
  );
};
