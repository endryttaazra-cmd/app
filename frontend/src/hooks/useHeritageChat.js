import { useCallback, useRef, useState } from "react";
import { sites } from "@/data/sitesData";

const API = process.env.REACT_APP_BACKEND_URL;

export const buildSiteContext = (site) =>
  [
    `## ${site.name}`,
    `Classification: ${site.classification} | Era: ${site.era} | Kingdom: ${site.kingdom}`,
    `Location: ${site.address} (${site.coordinates.lat}, ${site.coordinates.lng}). ${site.locationNote}`,
    `Dimensions (cm): H ${site.dimensions.height} × W ${site.dimensions.width} × L ${site.dimensions.length}${site.dimensions.estimated ? " (estimated)" : " (measured)"}. ${site.dimensions.note || ""}`,
    `History: ${site.history}`,
    `Significance: ${site.significance}`,
    `Excavation: ${site.research.excavation}`,
    `Field research: ${site.research.fieldResearch}`,
    `Interview: ${site.research.interview}`,
    `Analysis: ${site.research.analysis}`,
    `BRT: ${site.brt.corridor}; stop ${site.brt.nearestStop}; ${site.brt.walkDistance}; fare ${site.brt.fare}`,
    `Community contact: ${site.community.name} (${site.community.role})`,
  ].join("\n");

export const buildAllSitesContext = () => sites.map(buildSiteContext).join("\n\n");

const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export const useHeritageChat = (contextBuilder) => {
  const [messages, setMessages] = useState([]);
  const [streaming, setStreaming] = useState(false);
  const sessionId = useRef(newId());
  const abortRef = useRef(null);

  const send = useCallback(
    async (text) => {
      const message = text.trim();
      if (!message || streaming) return;
      const history = messages.map(({ role, content }) => ({ role, content }));
      setMessages((m) => [...m, { role: "user", content: message }, { role: "assistant", content: "" }]);
      setStreaming(true);
      const controller = new AbortController();
      abortRef.current = controller;

      const append = (chunk) =>
        setMessages((m) => {
          const copy = [...m];
          const last = copy[copy.length - 1];
          copy[copy.length - 1] = { ...last, content: last.content + chunk };
          return copy;
        });

      try {
        const res = await fetch(`${API}/api/chat/stream`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({ session_id: sessionId.current, message, history, context: contextBuilder() }),
        });
        if (!res.ok || !res.body) throw new Error(`Request failed (${res.status})`);
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buf = "";
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buf += decoder.decode(value, { stream: true });
          const parts = buf.split("\n\n");
          buf = parts.pop();
          for (const part of parts) {
            const line = part.replace(/^data: /, "").trim();
            if (!line || line === "[DONE]") continue;
            const evt = JSON.parse(line);
            if (evt.delta) append(evt.delta);
            if (evt.error) append(`\n\n⚠ ${evt.error}`);
          }
        }
      } catch (e) {
        if (e.name !== "AbortError") append(`⚠ Sorry, the guide is unavailable right now. (${e.message})`);
      } finally {
        setStreaming(false);
        abortRef.current = null;
      }
    },
    [messages, streaming, contextBuilder]
  );

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setMessages([]);
    sessionId.current = newId();
  }, []);

  return { messages, streaming, send, reset };
};
