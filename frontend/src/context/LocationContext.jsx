import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { allStops } from "@/data/brtData";

const LocationContext = createContext(null);

export const LocationProvider = ({ children }) => {
  const [position, setPosition] = useState(null);
  const [status, setStatus] = useState("idle");
  const [startStopKey, setStartStopKey] = useState("");

  const request = useCallback(() => {
    if (!navigator.geolocation) {
      setStatus("unsupported");
      return;
    }
    setStatus("locating");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition({ lat: pos.coords.latitude, lng: pos.coords.longitude, accuracy: pos.coords.accuracy });
        setStartStopKey("");
        setStatus("granted");
      },
      () => setStatus("denied"),
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }
    );
  }, []);

  const value = useMemo(() => {
    const startStop = allStops.find((s) => s.key === startStopKey) || null;
    const origin = startStop ? { lat: startStop.lat, lng: startStop.lng } : position;
    return {
      position,
      status,
      request,
      startStop,
      setStartStopKey: (k) => {
        setStartStopKey(k);
        if (k) setStatus((s) => (s === "granted" ? "idle" : s));
      },
      origin,
      originLabel: startStop ? `Halte ${startStop.name}` : position ? "your current location" : null,
    };
  }, [position, status, request, startStopKey]);

  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
};

export const useLocation = () => useContext(LocationContext);
