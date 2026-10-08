import { useCallback, useRef, useState } from "react";
import { sites } from "@/data/sitesData";
import { useLocation } from "@/context/LocationContext";
import { planRoute, describePlan, distanceM, fmtDist, nearestStop } from "@/lib/brtRouting";

const API = process.env.REACT_APP_BACKEND_URL;

const buildLocationContext = (loc, site) => {
  if (!loc?.origin) {
    return "\n\nVISITOR LOCATION: not shared. If asked for directions from 'here', invite the visitor to press 'Use my location' or pick a starting BRT stop in the route planner, or use the 'Share location' button in this chat.";
  }
  const { origin, originLabel, position } = loc;
  const near = nearestStop(origin);
  const lines = [
    `\n\nVISITOR LOCATION: ${originLabel} (${origin.lat.toFixed(5)}, ${origin.lng.toFixed(5)})${position && !loc.startStop ? `, GPS accuracy ±${Math.round(position.accuracy)} m` : ""}.`,
    `Nearest BRT stop to visitor: Halte ${near.stop.name} (${fmtDist(near.d)} away).`,
  ];
  const targets = site ? [site] : sites;
  targets.forEach((s) => {
    lines.push(`- ${s.name}: ${fmtDist(distanceM(origin, s.coordinates))} away. BRT plan: ${describePlan(planRoute(origin, s))}`);
  });
  lines.push("Use this to give step-by-step directions from the visitor's position. Fare IDR 3,500 (IDR 1,000 student); free transfer within 60 min; buses run ±05:30–17:45.");
  return lines.join("\n");
};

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

export const useHeritageChat = (contextBuilder, site = null) => {
  const [messages, setMessages] = useState([]);
  const [streaming, setStreaming] = useState(false);
  const sessionId = useRef(newId());
  const abortRef = useRef(null);
  const loc = useLocation();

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
          body: JSON.stringify({
            session_id: sessionId.current,
            message,
            history,
            context: contextBuilder() + buildLocationContext(loc, site),
          }),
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
    [messages, streaming, contextBuilder, loc, site]
  );

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setMessages([]);
    sessionId.current = newId();
  }, []);

  return { messages, streaming, send, reset };
};
