import { createContext, useContext, useState, useMemo } from "react";
import { useSfx } from "@/hooks/useSfx";

const SfxContext = createContext({ muted: false, toggleMute: () => {}, play: () => {} });

export const SfxProvider = ({ children }) => {
  const [muted, setMuted] = useState(false);
  const { play } = useSfx(muted);

  const value = useMemo(
    () => ({
      muted,
      toggleMute: () => {
        setMuted((m) => !m);
        // Play toggle feedback on unmute action
        if (muted) play("toggle");
      },
      play,
    }),
    [muted, play]
  );

  return <SfxContext.Provider value={value}>{children}</SfxContext.Provider>;
};

export const useSfxContext = () => useContext(SfxContext);
