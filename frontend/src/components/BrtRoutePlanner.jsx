import { Fragment, useMemo } from "react";
import { Bus, LocateFixed, Loader2, Footprints, ArrowRightLeft, ExternalLink, AlertTriangle, MapPinned } from "lucide-react";
import { corridors } from "@/data/brtData";
import { planRoute, fmtDist, walkMinutes, distanceM, transitMapsLink } from "@/lib/brtRouting";
import { useLocation } from "@/context/LocationContext";
import { useSfxContext } from "@/context/SfxContext";

const CorridorChip = ({ corridor }) => (
  <span
    className="inline-flex items-center px-2 py-0.5 rounded-full font-mono text-[10px] font-bold text-white"
    style={{ backgroundColor: corridor.color }}
  >
    K{corridor.id}
  </span>
);

const Step = ({ icon: Icon, children, testId }) => (
  <li className="flex gap-3 text-sm text-[#3E322B]" data-testid={testId}>
    <span className="mt-0.5 h-6 w-6 shrink-0 rounded-full bg-[#F2ECE0] border border-[#C5A059] text-[#7A1C1C] flex items-center justify-center">
      <Icon size={13} />
    </span>
    <span className="leading-snug">{children}</span>
  </li>
);

const PlanSteps = ({ plan }) => (
  <ol className="space-y-2.5">
    <Step icon={Footprints} testId="plan-walk-start">
      Walk <b>{fmtDist(plan.walkToStart)}</b> (~{walkMinutes(plan.walkToStart)} min) to <b>Halte {plan.boardStop.name}</b>
    </Step>
    {plan.legs.map((l, i) => (
      <Fragment key={i}>
        {i > 0 && plan.transferAt && (
          <Step icon={ArrowRightLeft} testId="plan-transfer">
            Transfer at <b>{plan.transferAt.to.name}</b>
            {plan.transferAt.walk > 60 && <> (walk {fmtDist(plan.transferAt.walk)})</>} — free within 60 min
          </Step>
        )}
        <Step icon={Bus} testId={`plan-leg-${i}`}>
          <CorridorChip corridor={l.corridor} /> <b>{l.corridor.name.split(" · ")[1]}</b>
          <br />
          {l.from.name} → <b>{l.to.name}</b>{" "}
          <span className="font-mono text-[10px] text-[#8C6D1F]">({l.stops} {l.stops === 1 ? "stop" : "stops"})</span>
        </Step>
      </Fragment>
    ))}
    <Step icon={MapPinned} testId="plan-walk-site">
      Alight at <b>{plan.alightStop.name}</b>, then walk <b>{fmtDist(plan.walkToSite)}</b> (~{walkMinutes(plan.walkToSite)} min)
      {plan.walkToSite > 1500 && <span className="text-[#7A1C1C]"> — consider Gojek/Grab for the last stretch</span>}
    </Step>
  </ol>
);

export const BrtRoutePlanner = ({ site }) => {
  const { play } = useSfxContext();
  const { position, status, request, startStop, setStartStopKey, origin, originLabel } = useLocation();

  const plan = useMemo(() => (origin ? planRoute(origin, site) : null), [origin, site]);
  const userDist = position ? distanceM(position, site.coordinates) : null;

  return (
    <div className="space-y-4" data-testid="brt-route-planner">
      <div className="flex flex-col sm:flex-row gap-2">
        <button
          onClick={() => {
            play("click");
            request();
          }}
          disabled={status === "locating"}
          data-testid="use-my-location-btn"
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[#2C1810] bg-[#7A1C1C] text-[#F4D57A] font-bold text-xs py-2.5 shadow-[3px_3px_0_#2C1810] hover:translate-y-0.5 hover:shadow-[1px_1px_0_#2C1810] transition-all disabled:opacity-60"
        >
          {status === "locating" ? <Loader2 size={14} className="animate-spin" /> : <LocateFixed size={14} />}
          {status === "granted" && !startStop ? "Location on · refresh" : "Use my location"}
        </button>
        <select
          value={startStop?.key || ""}
          onChange={(e) => {
            play("click");
            setStartStopKey(e.target.value);
          }}
          data-testid="start-stop-select"
          className="flex-1 rounded-lg border-2 border-[#2C1810] bg-[#FFFDF9] px-2 py-2 text-xs font-semibold text-[#2C1810] focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
        >
          <option value="">Start from… (choose a BRT stop)</option>
          {corridors.map((c) => (
            <optgroup key={c.id} label={c.name}>
              {c.stops.map((s, idx) => (
                <option key={`${c.id}-${idx}`} value={`${c.id}-${idx}`}>
                  {s.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      {(status === "denied" || status === "unsupported") && !startStop && (
        <p className="flex items-start gap-2 text-[11px] text-[#7A1C1C] bg-[#7A1C1C]/5 border border-[#7A1C1C]/20 rounded-lg p-2.5" data-testid="location-denied-msg">
          <AlertTriangle size={13} className="mt-0.5 shrink-0" />
          {status === "denied"
            ? "Location access was denied. Pick a starting BRT stop above, or open Google Maps for live transit directions."
            : "Your browser does not support geolocation. Pick a starting BRT stop above."}
        </p>
      )}

      {userDist !== null && !startStop && (
        <p className="text-xs text-[#3E322B]" data-testid="user-distance">
          You are <b className="text-[#7A1C1C]">{fmtDist(userDist)}</b> from this site (GPS ±{Math.round(position.accuracy)} m).
        </p>
      )}

      {plan ? (
        <div className="rounded-lg bg-[#F2ECE0] border border-[#C5A059]/60 p-3" data-testid="route-plan">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#8C6D1F] mb-2">
            Route from {originLabel}
          </p>
          <PlanSteps plan={plan} />
          <p className="mt-3 text-[10px] text-[#5A4A42] border-t border-dashed border-[#C5A059]/60 pt-2">
            Fare {plan.fare} · {plan.hours}
          </p>
        </div>
      ) : origin ? (
        <p className="text-xs text-[#7A1C1C]" data-testid="route-none">
          No BRT route within one transfer from {originLabel}. Use Google Maps transit below.
        </p>
      ) : (
        <ul className="space-y-2 text-sm text-[#3E322B]" data-testid="brt-static-info">
          {[
            ["Corridor", site.brt.corridor],
            ["Stop", site.brt.nearestStop],
            ["Distance", site.brt.walkDistance],
            ["Fare", site.brt.fare],
          ].map(([k, v]) => (
            <li key={k} className="flex gap-3 border-b border-dashed border-[#C5A059]/60 pb-1.5 last:border-0">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#8C6D1F] w-20 shrink-0 pt-0.5">{k}</span>
              <span className="font-medium">{v}</span>
            </li>
          ))}
        </ul>
      )}

      <a
        href={transitMapsLink(origin, site.coordinates)}
        target="_blank"
        rel="noreferrer"
        onClick={() => play("click")}
        data-testid="gmaps-transit-link"
        className="flex items-center justify-center gap-2 rounded-lg border-2 border-[#2C1810] bg-[#FFFDF9] text-[#2C1810] font-bold text-xs py-2.5 shadow-[3px_3px_0_#2C1810] hover:translate-y-0.5 hover:shadow-[1px_1px_0_#2C1810] transition-all"
      >
        <Bus size={14} /> Live transit directions in Google Maps <ExternalLink size={12} />
      </a>
      <p className="text-[9px] italic text-[#5A4A42]">
        Stop positions are approximate; live bus times are provided by Google Maps. Trans Semarang does not publish a public real-time API.
      </p>
    </div>
  );
};
