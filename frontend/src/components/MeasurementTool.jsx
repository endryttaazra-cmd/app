import { useState } from "react";
import { Ruler, User, DoorOpen, Bike, Armchair, Baby, Milk } from "lucide-react";
import { useSfxContext } from "@/context/SfxContext";

const REFERENCES = [
  { id: "adult", label: "Adult human", height: 170, Icon: User },
  { id: "child", label: "Child (10 yrs)", height: 138, Icon: Baby },
  { id: "door", label: "Standard door", height: 200, Icon: DoorOpen },
  { id: "motorbike", label: "Motorcycle", height: 110, Icon: Bike },
  { id: "chair", label: "Chair seat", height: 45, Icon: Armchair },
  { id: "bottle", label: "Water bottle", height: 25, Icon: Milk },
];

const UNITS = [
  { id: "cm", label: "cm", factor: 1, digits: 0 },
  { id: "in", label: "in", factor: 1 / 2.54, digits: 1 },
  { id: "ft", label: "ft", factor: 1 / 30.48, digits: 2 },
];

const BAR_MAX = 190;

export const MeasurementTool = ({ dimensions, siteName }) => {
  const { play } = useSfxContext();
  const [unitId, setUnitId] = useState("cm");
  const [refId, setRefId] = useState("adult");
  const [ruler, setRuler] = useState(dimensions.height);

  const unit = UNITS.find((u) => u.id === unitId);
  const ref = REFERENCES.find((r) => r.id === refId);
  const fmt = (cm) => `${(cm * unit.factor).toFixed(unit.digits)} ${unit.label}`;

  const maxH = Math.max(dimensions.height, ref.height);
  const siteBar = (dimensions.height / maxH) * BAR_MAX;
  const refBar = (ref.height / maxH) * BAR_MAX;
  const ratio = dimensions.height / ref.height;
  const rulerMax = Math.max(300, dimensions.length, dimensions.height);

  return (
    <div className="p-5 space-y-5 text-[#2C1810]" data-testid="measurement-tool">
      <div className="flex items-center gap-2">
        <Ruler size={16} className="text-[#7A1C1C]" />
        <h4 className="font-serif font-bold text-[#5B1212] text-sm uppercase tracking-widest">
          Measurement Tools
        </h4>
      </div>

      <div className="flex rounded-full border-2 border-[#2C1810] overflow-hidden text-[11px] font-mono font-bold">
        {UNITS.map((u) => (
          <button
            key={u.id}
            onClick={() => {
              play("click");
              setUnitId(u.id);
            }}
            data-testid={`unit-${u.id}`}
            className={`flex-1 py-1.5 transition-colors ${
              unitId === u.id ? "bg-[#7A1C1C] text-[#F4D57A]" : "bg-[#FFFDF9] text-[#5B1212] hover:bg-[#F2ECE0]"
            }`}
          >
            {u.label}
          </button>
        ))}
      </div>

      <dl className="space-y-1.5 text-xs">
        {[
          ["Height", dimensions.height],
          ["Width", dimensions.width],
          ["Length", dimensions.length],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between border-b border-dashed border-[#C5A059]/60 pb-1">
            <dt className="text-[#5A4A42]">{k}</dt>
            <dd className="font-mono font-bold text-[#7A1C1C]" data-testid={`dim-${k.toLowerCase()}`}>
              {fmt(v)}
            </dd>
          </div>
        ))}
        {dimensions.estimated && (
          <p className="text-[10px] italic text-[#8C6D1F] pt-1">* Estimated field measurement</p>
        )}
        {dimensions.note && <p className="text-[10px] text-[#5A4A42]">{dimensions.note}</p>}
      </dl>

      <div>
        <label className="block font-mono text-[10px] uppercase tracking-widest text-[#8C6D1F] mb-1.5">
          Compare with
        </label>
        <select
          value={refId}
          onChange={(e) => {
            play("click");
            setRefId(e.target.value);
          }}
          data-testid="compare-select"
          className="w-full rounded-lg border-2 border-[#2C1810] bg-[#FFFDF9] px-2 py-1.5 text-xs font-semibold text-[#2C1810] focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
        >
          {REFERENCES.map((r) => (
            <option key={r.id} value={r.id}>
              {r.label} — {fmt(r.height)}
            </option>
          ))}
        </select>
      </div>

      <div className="rounded-xl border-2 border-[#2C1810] bg-[#FFFDF9] p-3">
        <div className="flex items-end justify-around gap-3" style={{ height: BAR_MAX + 30 }}>
          <div className="flex flex-col items-center justify-end h-full w-16">
            <span className="font-mono text-[10px] font-bold text-[#7A1C1C] mb-1">{fmt(dimensions.height)}</span>
            <div
              className="w-full rounded-t-md bg-[#7A1C1C] border-2 border-[#4A0E0E] transition-all duration-500"
              style={{ height: siteBar }}
              data-testid="bar-site"
            />
          </div>
          <div className="flex flex-col items-center justify-end h-full w-16">
            <span className="font-mono text-[10px] font-bold text-[#8C6D1F] mb-1">{fmt(ref.height)}</span>
            <div
              className="w-full rounded-t-md bg-[#C5A059] border-2 border-[#8C6D1F] flex items-start justify-center pt-1 text-[#2C1810] transition-all duration-500"
              style={{ height: refBar }}
              data-testid="bar-ref"
            >
              <ref.Icon size={14} />
            </div>
          </div>
        </div>
        <div className="flex justify-around text-[9px] font-mono uppercase tracking-wider text-[#5A4A42] mt-1.5">
          <span className="w-16 text-center truncate">Site</span>
          <span className="w-16 text-center truncate">{ref.label.split(" ")[0]}</span>
        </div>
        <p className="mt-3 text-[11px] text-center text-[#3E322B] leading-snug" data-testid="ratio-text">
          <b className="text-[#7A1C1C]">{siteName.split(" ")[0]}</b> stands{" "}
          <b className="font-mono">{ratio.toFixed(2)}×</b> the height of {ref.label.toLowerCase()}.
        </p>
      </div>

      <div>
        <label className="flex justify-between font-mono text-[10px] uppercase tracking-widest text-[#8C6D1F] mb-1.5">
          <span>Virtual ruler</span>
          <span className="text-[#7A1C1C] font-bold" data-testid="ruler-value">{fmt(ruler)}</span>
        </label>
        <input
          type="range"
          min={0}
          max={rulerMax}
          value={ruler}
          onChange={(e) => setRuler(Number(e.target.value))}
          data-testid="ruler-slider"
          className="w-full accent-[#7A1C1C]"
        />
        <div className="relative h-7 mt-1 rounded border-2 border-[#2C1810] bg-[#FFFDF9] overflow-hidden">
          <div className="absolute inset-y-0 left-0 bg-[#C5A059]/70 transition-all" style={{ width: `${(ruler / rulerMax) * 100}%` }} />
          {[
            ["H", dimensions.height],
            ["W", dimensions.width],
            ["L", dimensions.length],
          ].map(([k, v]) => (
            <span
              key={k}
              className="absolute top-0 bottom-0 border-l-2 border-[#7A1C1C] text-[8px] font-mono font-bold text-[#7A1C1C] pl-0.5"
              style={{ left: `${(v / rulerMax) * 100}%` }}
            >
              {k}
            </span>
          ))}
        </div>
        <p className="text-[9px] text-[#5A4A42] mt-1">Drag to match the site's H / W / L marks.</p>
      </div>
    </div>
  );
};
