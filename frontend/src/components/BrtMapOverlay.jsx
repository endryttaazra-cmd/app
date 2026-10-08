import { useEffect, useMemo } from "react";
import { Polyline, CircleMarker, Marker, Tooltip, useMap } from "react-leaflet";
import L from "leaflet";
import { corridors } from "@/data/brtData";
import { planRoute, nearestStop } from "@/lib/brtRouting";
import { useLocation } from "@/context/LocationContext";

const userIcon = L.divIcon({
  className: "custom-signal-pin",
  html: '<div class="user-dot"><div class="user-dot-pulse"></div></div>',
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

const ll = (p) => [p.lat, p.lng];

export const buildOverlay = (site, origin) => {
  if (!site) return null;
  if (origin) {
    const plan = planRoute(origin, site);
    if (plan) {
      const legs = plan.legs.map((l) => {
        const a = l.corridor.stops.indexOf(l.from);
        const b = l.corridor.stops.indexOf(l.to);
        const [s, e] = a <= b ? [a, b] : [b, a];
        return { corridor: l.corridor, stops: l.corridor.stops.slice(s, e + 1), planned: true };
      });
      return {
        legs,
        board: plan.boardStop,
        alight: plan.alightStop,
        transfer: plan.transferAt?.to || null,
        walkStart: [ll(origin), ll(plan.boardStop)],
        walkEnd: [ll(plan.alightStop), ll(site.coordinates)],
        summary: legs.map((l) => `K${l.corridor.id}`).join(" → "),
        personalised: true,
      };
    }
  }
  const near = nearestStop(site.coordinates);
  const c = corridors.find((k) => k.id === near.stop.corridorId);
  return {
    legs: [{ corridor: c, stops: c.stops, planned: false }],
    alight: near.stop,
    walkEnd: [ll(near.stop), ll(site.coordinates)],
    summary: `K${c.id} · nearest stop ${near.stop.name}`,
    personalised: false,
  };
};

const FitRoute = ({ points, trigger }) => {
  const map = useMap();
  useEffect(() => {
    if (points.length) map.fitBounds(L.latLngBounds(points), { padding: [60, 60], maxZoom: 15, animate: true });
  }, [trigger]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
};

export const AllCorridorsLayer = ({ highlightId }) => (
  <>
    {corridors.map((c) => {
      const dim = highlightId && highlightId !== c.id;
      return (
        <Polyline
          key={`all-${c.id}`}
          positions={c.stops.map(ll)}
          pathOptions={{ color: c.color, weight: dim ? 3 : 5, opacity: dim ? 0.25 : 0.8, lineCap: "round", lineJoin: "round" }}
        >
          <Tooltip sticky>{c.name}</Tooltip>
        </Polyline>
      );
    })}
    {corridors.flatMap((c) =>
      (highlightId && highlightId !== c.id ? [] : c.stops).map((s, j) => (
        <CircleMarker key={`all-stop-${c.id}-${j}`} center={ll(s)} radius={3} pathOptions={{ color: c.color, weight: 2, fillColor: "#FFFDF9", fillOpacity: 1 }}>
          <Tooltip direction="top" offset={[0, -4]}>
            <span className="font-semibold">Halte {s.name}</span> · K{c.id}
          </Tooltip>
        </CircleMarker>
      ))
    )}
  </>
);

export const BrtMapOverlay = ({ site }) => {
  const { origin, position, startStop } = useLocation();
  const overlay = useMemo(() => buildOverlay(site, origin), [site, origin]);
  if (!overlay) return null;

  const points = [
    ...(overlay.personalised ? overlay.legs.flatMap((l) => l.stops.map(ll)) : [ll(overlay.alight)]),
    ll(site.coordinates),
    ...(origin ? [ll(origin)] : []),
  ];
  const stopStyle = (c) => ({ color: c.color, weight: 2, fillColor: "#FFFDF9", fillOpacity: 1 });

  return (
    <>
      <FitRoute points={points} trigger={`${site.id}-${origin?.lat ?? ""}-${origin?.lng ?? ""}`} />
      {overlay.legs.map((l, i) => (
        <Polyline
          key={`leg-${i}`}
          positions={l.stops.map(ll)}
          pathOptions={{ color: l.corridor.color, weight: l.planned ? 6 : 4, opacity: l.planned ? 0.9 : 0.55, lineCap: "round", lineJoin: "round" }}
        />
      ))}
      {overlay.legs.flatMap((l, i) =>
        l.stops.map((s, j) => (
          <CircleMarker key={`stop-${i}-${j}`} center={ll(s)} radius={4} pathOptions={stopStyle(l.corridor)}>
            <Tooltip direction="top" offset={[0, -4]}>
              <span className="font-semibold">Halte {s.name}</span> · K{l.corridor.id}
            </Tooltip>
          </CircleMarker>
        ))
      )}
      {overlay.walkStart && (
        <Polyline positions={overlay.walkStart} pathOptions={{ color: "#2C1810", weight: 3, dashArray: "4 8", opacity: 0.8 }} />
      )}
      <Polyline positions={overlay.walkEnd} pathOptions={{ color: "#7A1C1C", weight: 3, dashArray: "4 8", opacity: 0.9 }} />
      {overlay.board && (
        <CircleMarker center={ll(overlay.board)} radius={8} pathOptions={{ color: "#2C1810", weight: 3, fillColor: "#C5A059", fillOpacity: 1 }}>
          <Tooltip permanent direction="right" offset={[10, 0]} className="brt-label">Board · {overlay.board.name}</Tooltip>
        </CircleMarker>
      )}
      {overlay.transfer && (
        <CircleMarker center={ll(overlay.transfer)} radius={8} pathOptions={{ color: "#7A1C1C", weight: 3, fillColor: "#FFFDF9", fillOpacity: 1 }}>
          <Tooltip permanent direction="right" offset={[10, 0]} className="brt-label">Transfer · {overlay.transfer.name}</Tooltip>
        </CircleMarker>
      )}
      <CircleMarker center={ll(overlay.alight)} radius={8} pathOptions={{ color: "#2C1810", weight: 3, fillColor: "#C5A059", fillOpacity: 1 }}>
        <Tooltip permanent direction="right" offset={[10, 0]} className="brt-label">
          {overlay.personalised ? "Alight" : "Nearest stop"} · {overlay.alight.name}
        </Tooltip>
      </CircleMarker>
      {position && !startStop && (
        <Marker position={ll(position)} icon={userIcon}>
          <Tooltip direction="top" offset={[0, -10]}>You are here</Tooltip>
        </Marker>
      )}
    </>
  );
};
