import { MapPin } from "lucide-react";

// Drawn stand-ins for project screenshots. Once you add a real
// screenshot (project.image), the card shows that instead.

function BrowserBar({ label }) {
  return (
    <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-3 py-2">
      <span className="size-2 rounded-full bg-[#ff5f57]/80" />
      <span className="size-2 rounded-full bg-[#febc2e]/80" />
      <span className="size-2 rounded-full bg-[#28c840]/80" />
      <span className="ml-2 flex-1 truncate rounded-full bg-white/[0.06] px-3 py-0.5 font-mono text-[10px] text-faint">
        {label}
      </span>
    </div>
  );
}

function MapPreview() {
  const pins = [
    ["left-[18%] top-[22%]", "text-volt-soft"],
    ["left-[46%] top-[48%]", "text-volt"],
    ["left-[72%] top-[18%]", "text-violet"],
    ["left-[80%] top-[58%]", "text-volt-soft"],
  ];
  return (
    <div className="relative flex-1 overflow-hidden bg-[#0c1426]">
      <div className="absolute inset-0 [background-image:linear-gradient(rgb(143_176_255/0.08)_1px,transparent_1px),linear-gradient(90deg,rgb(143_176_255/0.08)_1px,transparent_1px)] [background-size:18px_18px]" />
      <div className="absolute -left-6 top-[40%] h-3 w-[130%] -rotate-12 bg-white/[0.08]" />
      <div className="absolute -top-6 left-[60%] h-[140%] w-2.5 rotate-[16deg] bg-white/[0.08]" />
      <div className="absolute left-[6%] top-[74%] h-1.5 w-[55%] rotate-6 bg-white/[0.06]" />
      <div className="absolute -right-10 -top-10 size-40 rounded-full bg-volt/15 blur-2xl" />
      {pins.map(([pos, color], i) => (
        <span key={pos} className={`absolute ${pos} ${color}`}>
          {i === 1 && <span className="absolute left-1/2 top-[85%] size-6 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-volt/40" />}
          <MapPin className="relative size-6 fill-current stroke-[#0c1426]" strokeWidth={1.5} />
        </span>
      ))}
      <div className="absolute bottom-3 left-3 w-[58%] rounded-lg border border-white/10 bg-ink/80 p-2.5 backdrop-blur">
        <div className="flex items-center justify-between font-mono text-[9px] text-muted">
          <span>20L jar × 2</span>
          <span className="rounded-full bg-volt/20 px-1.5 py-0.5 text-volt-soft">on the way</span>
        </div>
        <div className="mt-2 grid grid-cols-4 gap-1">
          {[1, 1, 1, 0].map((done, i) => (
            <span key={i} className={`h-1 rounded-full ${done ? "bg-volt" : "bg-white/10"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

function LandingPreview() {
  return (
    <div className="relative flex-1 overflow-hidden bg-[#100c22] p-4">
      <div className="absolute -right-8 -top-8 size-36 rounded-full bg-violet/30 blur-2xl" />
      <div className="relative space-y-2">
        <div className="h-2 w-16 rounded-full bg-violet/60" />
        <div className="h-4 w-[78%] rounded bg-white/80" />
        <div className="h-4 w-[56%] rounded bg-white/80" />
        <div className="h-2 w-[64%] rounded-full bg-white/20" />
        <div className="mt-3 flex gap-2">
          <div className="h-5 w-20 rounded-full bg-linear-to-r from-volt to-violet" />
          <div className="h-5 w-16 rounded-full border border-white/20" />
        </div>
      </div>
      <div className="absolute inset-x-4 bottom-4 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-14 rounded-md border border-white/10 bg-white/[0.04] p-2">
            <div className="size-3 rounded bg-violet/50" />
            <div className="mt-2 h-1.5 w-[80%] rounded-full bg-white/20" />
            <div className="mt-1 h-1.5 w-[55%] rounded-full bg-white/10" />
          </div>
        ))}
      </div>
    </div>
  );
}

function AppPreview() {
  return (
    <div className="relative flex flex-1 items-end justify-center overflow-hidden bg-[#0a1220]">
      <div className="absolute left-6 top-6 size-32 rounded-full bg-volt/20 blur-2xl" />
      <div className="relative h-[86%] w-[38%] rounded-t-[1.4rem] border-x-4 border-t-4 border-white/15 bg-ink p-2.5">
        <div className="mx-auto h-1.5 w-10 rounded-full bg-white/15" />
        <div className="mt-3 h-10 rounded-lg bg-linear-to-br from-volt to-violet" />
        {[0, 1, 2].map((i) => (
          <div key={i} className="mt-2 flex items-center gap-1.5 rounded-md bg-white/[0.05] p-1.5">
            <span className="size-4 shrink-0 rounded-full bg-white/15" />
            <span className="h-1.5 flex-1 rounded-full bg-white/15" />
          </div>
        ))}
      </div>
    </div>
  );
}

function ShopPreview() {
  const products = [
    "from-volt to-violet",
    "from-amber-300 to-rose-400",
    "from-emerald-300 to-teal-500",
    "from-sky-300 to-indigo-500",
    "from-fuchsia-400 to-violet",
    "from-orange-300 to-amber-500",
    "from-slate-300 to-slate-500",
    "from-volt-soft to-volt",
  ];
  return (
    <div className="relative flex-1 overflow-hidden bg-[#0d0f1f] p-3">
      <div className="absolute -bottom-10 -left-10 size-40 rounded-full bg-violet/20 blur-2xl" />
      <div className="relative flex items-center gap-2">
        <div className="h-5 flex-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 font-mono text-[9px] leading-[18px] text-faint">
          search products…
        </div>
        <div className="h-5 rounded-full bg-violet/30 px-2 font-mono text-[9px] leading-5 text-volt-soft">✦ AI picks</div>
      </div>
      <div className="relative mt-2.5 flex gap-1.5">
        {["All", "Shoes", "Tech", "Home"].map((f, i) => (
          <span
            key={f}
            className={`rounded-full px-2 py-0.5 font-mono text-[8px] ${i === 0 ? "bg-fg text-ink" : "border border-white/10 text-muted"}`}
          >
            {f}
          </span>
        ))}
      </div>
      <div className="relative mt-2.5 grid grid-cols-4 gap-1.5">
        {products.map((gradient, i) => (
          <div key={i} className="rounded-md border border-white/10 bg-white/[0.04] p-1">
            <div className={`aspect-square rounded-sm bg-linear-to-br opacity-80 ${gradient}`} />
            <div className="mt-1 h-1 w-[80%] rounded-full bg-white/20" />
            <div className="mt-0.5 h-1 w-[45%] rounded-full bg-volt/70" />
          </div>
        ))}
      </div>
    </div>
  );
}

function TripPreview() {
  return (
    <div className="relative flex flex-1 overflow-hidden bg-[#0a1420]">
      <div className="relative w-[58%]">
        <div className="absolute inset-0 [background-image:linear-gradient(rgb(143_176_255/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(143_176_255/0.07)_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="absolute -left-6 top-4 size-28 rounded-full bg-emerald-400/10 blur-2xl" />
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
          <path
            d="M14 80 C 34 70, 18 46, 46 44 S 78 30, 84 18"
            fill="none"
            stroke="var(--color-volt-soft)"
            strokeWidth="2"
            strokeDasharray="4 4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <MapPin className="absolute left-[14%] top-[80%] size-5 -translate-x-1/2 -translate-y-full fill-emerald-400 stroke-[#0a1420]" strokeWidth={1.5} />
        <MapPin className="absolute left-[46%] top-[44%] size-4 -translate-x-1/2 -translate-y-full fill-volt-soft stroke-[#0a1420]" strokeWidth={1.5} />
        <MapPin className="absolute left-[84%] top-[18%] size-5 -translate-x-1/2 -translate-y-full fill-violet stroke-[#0a1420]" strokeWidth={1.5} />
      </div>
      <div className="flex-1 space-y-1.5 border-l border-white/10 bg-ink/40 p-2.5">
        <span className="inline-block rounded-full bg-volt/20 px-1.5 py-0.5 font-mono text-[8px] text-volt-soft">✦ AI itinerary</span>
        {["Day 1", "Day 2", "Day 3"].map((day, i) => (
          <div key={day} className="rounded-md bg-white/[0.05] p-1.5">
            <div className="font-mono text-[8px] text-muted">{day}</div>
            <div className={`mt-1 h-1.5 rounded-full bg-white/15 ${["w-[85%]", "w-[65%]", "w-[75%]"][i]}`} />
          </div>
        ))}
        <div className="h-4 rounded-full bg-linear-to-r from-volt to-violet" />
      </div>
    </div>
  );
}

const VARIANTS = { map: MapPreview, shop: ShopPreview, trip: TripPreview, landing: LandingPreview, app: AppPreview };

export default function ProjectPreview({ project }) {
  const Body = VARIANTS[project.preview] ?? LandingPreview;
  return (
    <div aria-hidden="true" className="flex size-full flex-col">
      <BrowserBar label={project.title.toLowerCase().replace(/\s+/g, "-")} />
      <Body />
    </div>
  );
}
