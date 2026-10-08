import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Send, Sparkles, RotateCcw } from "lucide-react";
import { useSfxContext } from "@/context/SfxContext";

const Bubble = ({ role, content, streaming }) => (
  <div className={`flex ${role === "user" ? "justify-end" : "justify-start"}`}>
    <div
      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed chat-md ${
        role === "user"
          ? "bg-[#7A1C1C] text-[#FDFBF7] rounded-br-sm whitespace-pre-wrap"
          : "bg-[#FFFDF9] border border-[#C5A059]/60 text-[#2C1810] rounded-bl-sm"
      }`}
    >
      {role === "user" ? content : <ReactMarkdown>{content}</ReactMarkdown>}
      {streaming && !content && (
        <span className="inline-flex gap-1 items-center h-4">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#C5A059] animate-bounce" style={{ animationDelay: `${i * 120}ms` }} />
          ))}
        </span>
      )}
    </div>
  </div>
);

export const ChatPanel = ({ chat, suggestions, placeholder, emptyTitle, emptyText, testId, className = "" }) => {
  const { play } = useSfxContext();
  const { messages, streaming, send, reset } = chat;
  const [input, setInput] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  const submit = (text) => {
    play("click");
    send(text);
    setInput("");
  };

  return (
    <div className={`flex flex-col ${className}`} data-testid={testId}>
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#F9F5EC]">
        {messages.length === 0 ? (
          <div className="text-center py-6 px-2">
            <Sparkles className="mx-auto mb-2 text-[#C5A059]" size={26} />
            <p className="font-serif font-bold text-[#5B1212]">{emptyTitle}</p>
            <p className="text-xs text-[#5A4A42] mt-1 leading-relaxed">{emptyText}</p>
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => submit(s)}
                  data-testid={`${testId}-suggestion`}
                  className="px-3 py-1.5 rounded-full border border-[#C5A059] bg-[#FFFDF9] text-[11px] text-[#5B1212] hover:bg-[#7A1C1C] hover:text-[#F4D57A] hover:border-[#7A1C1C] transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((m, i) => (
            <Bubble key={i} {...m} streaming={streaming && i === messages.length - 1} />
          ))
        )}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (input.trim()) submit(input);
        }}
        className="flex items-center gap-2 border-t-2 border-[#C5A059]/50 bg-[#FFFDF9] p-2.5"
      >
        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => {
              play("close");
              reset();
            }}
            title="New conversation"
            data-testid={`${testId}-reset`}
            className="h-9 w-9 shrink-0 rounded-full text-[#8C6D1F] hover:bg-[#F2ECE0] flex items-center justify-center"
          >
            <RotateCcw size={15} />
          </button>
        )}
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder}
          disabled={streaming}
          data-testid={`${testId}-input`}
          className="flex-1 min-w-0 rounded-full border border-[#C5A059]/60 bg-[#F9F5EC] px-4 py-2 text-sm text-[#2C1810] placeholder:text-[#8C6D1F]/70 focus:outline-none focus:ring-2 focus:ring-[#C5A059] disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={streaming || !input.trim()}
          data-testid={`${testId}-send`}
          className="h-9 w-9 shrink-0 rounded-full bg-[#7A1C1C] text-[#F4D57A] hover:bg-[#5C1313] disabled:opacity-40 flex items-center justify-center transition-colors"
        >
          <Send size={15} />
        </button>
      </form>
    </div>
  );
};
