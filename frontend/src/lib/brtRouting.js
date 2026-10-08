import { corridors, allStops, brtInfo } from "@/data/brtData";

const R = 6371000;
export const distanceM = (a, b) => {
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};

export const fmtDist = (m) => (m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(1)} km`);
export const walkMinutes = (m) => Math.max(1, Math.round(m / 80));

export const nearestStop = (point) =>
  allStops.reduce(
    (best, s) => {
      const d = distanceM(point, s);
      return d < best.d ? { stop: s, d } : best;
    },
    { stop: null, d: Infinity }
  );

const corridorOf = (id) => corridors.find((c) => c.id === id);
const stopsNear = (point, radius) => allStops.filter((s) => distanceM(point, s) <= radius);

const leg = (corridorId, fromIdx, toIdx) => {
  const c = corridorOf(corridorId);
  return {
    corridor: c,
    from: c.stops[fromIdx],
    to: c.stops[toIdx],
    stops: Math.abs(toIdx - fromIdx),
  };
};

// origin: {lat,lng}. Returns best plan with 0 or 1 transfer, or null.
export const planRoute = (origin, site) => {
  const dest = site.coordinates;
  const o = nearestStop(origin);
  const d = nearestStop(dest);
  if (!o.stop || !d.stop) return null;

  const base = {
    walkToStart: o.d,
    walkToSite: d.d,
    boardStop: o.stop,
    alightStop: d.stop,
    fare: brtInfo.fare,
    transferNote: brtInfo.transfer,
    hours: brtInfo.hours,
  };

  const r = brtInfo.transferRadiusM;
  const originOpts = stopsNear(o.stop, r);
  const destOpts = stopsNear(d.stop, r);

  let best = null;
  const consider = (plan, score) => {
    if (!best || score < best.score) best = { ...plan, score };
  };

  for (const a of originOpts) {
    for (const b of destOpts) {
      if (a.corridorId === b.corridorId) {
        consider({ ...base, boardStop: a, alightStop: b, legs: [leg(a.corridorId, a.idx, b.idx)] }, Math.abs(a.idx - b.idx));
      }
    }
  }
  if (best) return best;

  for (const a of originOpts) {
    const cA = corridorOf(a.corridorId);
    for (const b of destOpts) {
      if (a.corridorId === b.corridorId) continue;
      const cB = corridorOf(b.corridorId);
      cA.stops.forEach((sa, ia) => {
        cB.stops.forEach((sb, ib) => {
          if (distanceM(sa, sb) <= r) {
            const score = Math.abs(ia - a.idx) + Math.abs(ib - b.idx) + 4;
            consider(
              {
                ...base,
                boardStop: a,
                alightStop: b,
                transferAt: { from: sa, to: sb, walk: distanceM(sa, sb) },
                legs: [leg(a.corridorId, a.idx, ia), leg(b.corridorId, ib, b.idx)],
              },
              score
            );
          }
        });
      });
    }
  }
  return best;
};

export const transitMapsLink = (origin, dest) => {
  const o = origin ? `&origin=${origin.lat},${origin.lng}` : "";
  return `https://www.google.com/maps/dir/?api=1${o}&destination=${dest.lat},${dest.lng}&travelmode=transit`;
};

export const describePlan = (plan) => {
  if (!plan) return "No BRT route found within one transfer — use Google Maps transit.";
  const parts = [`walk ${fmtDist(plan.walkToStart)} to ${plan.boardStop.name}`];
  plan.legs.forEach((l) => parts.push(`${l.corridor.name.split(" · ")[0]} from ${l.from.name} to ${l.to.name} (${l.stops} stops)`));
  if (plan.transferAt) parts.push(`transfer at ${plan.transferAt.to.name}`);
  parts.push(`walk ${fmtDist(plan.walkToSite)} to the site`);
  return parts.join(" → ");
};
