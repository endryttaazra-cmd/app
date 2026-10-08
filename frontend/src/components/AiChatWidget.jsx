import { useState } from "react";
import { MessageCircle, X, Sparkles } from "lucide-react";
import { useSfxContext } from "@/context/SfxContext";
import { useHeritageChat, buildAllSitesContext } from "@/hooks/useHeritageChat";
import { ChatPanel } from "@/components/ChatPanel";

const SUGGESTIONS = [
  "Which sites are from the Majapahit era?",
  "What is a lingga and why are they used as headstones?",
  "How do I reach the Yoni at SMA Don Bosco by BRT?",
  "Which site is the largest?",
];

export const AiChatWidget = () => {
  const { play } = useSfxContext();
  const [open, setOpen] = useState(false);
  const chat = useHeritageChat(buildAllSitesContext);

  return (
    <>
      <button
        onClick={() => {
          play(open ? "close" : "open");
          setOpen((o) => !o);
        }}
        aria-label="Heritage Guide AI"
        data-testid="ai-chat-toggle"
        className="fixed bottom-5 right-5 z-[1100] h-14 w-14 rounded-full bg-[#7A1C1C] text-[#F4D57A] border-2 border-[#C5A059] shadow-[0_10px_30px_rgba(122,28,28,0.45)] hover:bg-[#5C1313] hover:scale-105 transition-all flex items-center justify-center"
      >
        {open ? <X size={22} /> : <MessageCircle size={24} />}
        {!open && <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-[#C5A059] animate-pulse" />}
      </button>

      {open && (
        <div
          data-testid="ai-chat-window"
          className="fixed bottom-24 right-4 left-4 sm:left-auto sm:right-5 sm:w-[380px] z-[1100] h-[min(560px,calc(100vh-7.5rem))] rounded-2xl border-2 border-[#2C1810] bg-[#F9F5EC] shadow-[8px_8px_0_#2C1810] overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-300"
        >
          <div className="flex items-center gap-3 px-4 py-3 bg-[#7A1C1C] text-[#F4D57A] border-b-2 border-[#2C1810]">
            <span className="h-9 w-9 rounded-full bg-[#C5A059] text-[#2C1810] flex items-center justify-center">
              <Sparkles size={17} />
            </span>
            <div className="leading-tight">
              <p className="font-serif font-bold">Heritage Guide</p>
              <p className="font-mono text-[9px] uppercase tracking-widest text-[#F4D57A]/80">Powered by Claude Sonnet 5.5</p>
            </div>
          </div>
          <ChatPanel
            chat={chat}
            suggestions={SUGGESTIONS}
            placeholder="Ask about any ODCB site…"
            emptyTitle="Ask the Heritage Guide"
            emptyText="I know all nine ODCB sites — their history, dimensions, research notes, and how to get there."
            testId="ai-chat"
            className="flex-1 min-h-0"
          />
        </div>
      )}
    </>
  );
};
