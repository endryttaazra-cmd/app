import { useEffect, useRef } from "react";
import { useSfxContext } from "@/context/SfxContext";

// ---------------------------------------------------------
// BackgroundMusic — Looping gamelan BGM tied to the SFX mute
// toggle. Attempts autoplay first; falls back to first-user-
// interaction unlock (click/touch/scroll).
// ---------------------------------------------------------
export const BackgroundMusic = ({ src = "/audio/gambang-semarang.mp3" }) => {
  const { muted } = useSfxContext();
  const audioRef = useRef(null);

  useEffect(() => {
    if (!audioRef.current) {
      const a = new Audio(src);
      a.loop = true;
      a.volume = 0.35;
      a.preload = "auto";
      audioRef.current = a;
    }
    const audio = audioRef.current;

    const tryPlay = () => {
      if (muted) return;
      audio.play().catch(() => {
        // Autoplay blocked — unlock on next interaction
        const unlock = () => {
          audio.play().catch(() => {});
          window.removeEventListener("click", unlock);
          window.removeEventListener("touchstart", unlock);
          window.removeEventListener("scroll", unlock);
          window.removeEventListener("keydown", unlock);
        };
        window.addEventListener("click", unlock, { once: true });
        window.addEventListener("touchstart", unlock, { once: true });
        window.addEventListener("scroll", unlock, { once: true });
        window.addEventListener("keydown", unlock, { once: true });
      });
    };

    if (muted) {
      audio.pause();
    } else {
      tryPlay();
    }

    return () => {
      // keep instance for lifetime of app
    };
  }, [muted, src]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
      }
    };
  }, []);

  return null;
};
