import { useCallback, useEffect, useRef } from "react";

// ------------------------------------------------------------
// useSfx — Web Audio API based SFX generator (gamelan-like chime,
// parchment slide, wooden click). Zero external audio assets.
// ------------------------------------------------------------

export function useSfx(muted) {
  const ctxRef = useRef(null);

  const getCtx = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      ctxRef.current = new Ctx();
    }
    if (ctxRef.current.state === "suspended") {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, []);

  const playTone = useCallback(
    (freq, duration = 0.35, type = "sine", gain = 0.12) => {
      if (muted) return;
      const ctx = getCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gainNode.gain.setValueAtTime(0.0001, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(
        gain,
        ctx.currentTime + 0.02
      );
      gainNode.gain.exponentialRampToValueAtTime(
        0.0001,
        ctx.currentTime + duration
      );
      osc.connect(gainNode).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration + 0.02);
    },
    [muted, getCtx]
  );

  const play = useCallback(
    (kind) => {
      if (muted) return;
      switch (kind) {
        case "pin":
          // Gamelan-ish chime (D5 + A5 harmonic)
          playTone(587.33, 0.5, "sine", 0.14);
          setTimeout(() => playTone(880, 0.4, "triangle", 0.08), 90);
          break;
        case "hover":
          playTone(1100, 0.08, "sine", 0.05);
          break;
        case "click":
          playTone(320, 0.09, "square", 0.06);
          break;
        case "open":
          playTone(392, 0.25, "sine", 0.1);
          setTimeout(() => playTone(523.25, 0.3, "sine", 0.09), 80);
          break;
        case "close":
          playTone(392, 0.18, "sine", 0.08);
          break;
        case "toggle":
          playTone(660, 0.12, "triangle", 0.09);
          break;
        default:
          playTone(523.25, 0.15, "sine", 0.08);
      }
    },
    [muted, playTone]
  );

  useEffect(() => {
    return () => {
      if (ctxRef.current && ctxRef.current.state !== "closed") {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return { play };
}
