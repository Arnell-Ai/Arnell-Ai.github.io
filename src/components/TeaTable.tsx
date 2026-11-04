import { useState } from "react";
import { cn } from "@/lib/utils";

type Cup = {
  id: string;
  title: string;
  note: string;
  href?: string;
  color: string; // css var name
  x: number; // percent across the table
  scale: number;
};

const cups: Cup[] = [
  { id: "01", title: "BetweenSpaces", note: "Making small spaces work for everyday life.", href: "/work/betweenspaces", color: "var(--blush)", x: 16, scale: 1 },
  { id: "02", title: "KitchIN", note: "A little guidance. A more confident cook.", href: "/work/kitchin", color: "var(--sage)", x: 39, scale: 0.86 },
  { id: "03", title: "Brewing", note: "Case study coming soon.", color: "var(--stone)", x: 61, scale: 0.94 },
  { id: "04", title: "Brewing", note: "Case study coming soon.", color: "var(--card)", x: 84, scale: 0.8 },
];

function CupSvg({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 120 90" className="w-full overflow-visible" aria-hidden>
      {/* saucer */}
      <ellipse cx="56" cy="82" rx="52" ry="7" fill="var(--muted)" stroke="var(--foreground)" strokeOpacity="0.35" />
      {/* handle */}
      <path d="M92 34 c18 0 18 26 -2 26" fill="none" stroke="var(--foreground)" strokeOpacity="0.55" strokeWidth="3" />
      {/* body */}
      <path d="M14 24 h84 c0 34 -14 54 -42 54 s-42 -20 -42 -54z" fill={color} stroke="var(--foreground)" strokeOpacity="0.55" strokeWidth="1.5" />
      {/* tea surface */}
      <ellipse cx="56" cy="24" rx="42" ry="6" fill="var(--wood)" stroke="var(--foreground)" strokeOpacity="0.55" strokeWidth="1.5" />
    </svg>
  );
}

export function TeaTable() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-xl select-none">
      {/* wall shadow / window light */}
      <div className="absolute inset-x-6 top-4 h-2/3 border border-border/70" />
      <div className="absolute right-12 top-10 font-serif text-sm italic text-muted-foreground">
        pick a cup ↓
      </div>

      {/* table */}
      <div className="absolute inset-x-0 bottom-[14%] h-[3px] bg-foreground/60" />
      <div className="absolute inset-x-0 bottom-[14%] h-[16%] translate-y-full bg-wood/60" />
      <div className="absolute bottom-0 left-[10%] h-[14%] w-[3px] bg-foreground/50" />
      <div className="absolute bottom-0 right-[10%] h-[14%] w-[3px] bg-foreground/50" />

      {cups.map((c) => {
        const on = active === c.id;
        const Wrapper = c.href ? "a" : "button";
        return (
          <Wrapper
            key={c.id}
            {...(c.href ? { href: c.href } : { type: "button" as const })}
            onMouseEnter={() => setActive(c.id)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(c.id)}
            onBlur={() => setActive(null)}
            aria-label={`${c.id} ${c.title}: ${c.note}`}
            className="group absolute bottom-[14%] -translate-x-1/2 outline-none"
            style={{ left: `${c.x}%`, width: `${20 * c.scale}%` }}
          >
            {/* steam */}
            <div className="pointer-events-none absolute bottom-full left-[46%] flex -translate-x-1/2 gap-1.5 pb-1">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={cn(
                    "block h-6 w-1.5 rounded-full bg-muted-foreground/40 blur-[2px] transition-opacity duration-500",
                    on ? "steam opacity-100" : "opacity-0",
                  )}
                  style={{ animationDelay: `${i * 0.5}s` }}
                />
              ))}
            </div>

            {/* label in the mist */}
            <div
              className={cn(
                "pointer-events-none absolute bottom-full left-1/2 mb-14 w-44 -translate-x-1/2 text-center transition-all duration-500 ease-out",
                on ? "translate-y-0 opacity-100 blur-0" : "translate-y-3 opacity-0 blur-sm",
              )}
            >
              <div className="bg-background/70 px-3 py-2 backdrop-blur-sm">
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Case {c.id}</p>
                <p className="font-serif text-xl leading-tight text-foreground">{c.title}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{c.note}</p>
              </div>
            </div>

            <div className={cn("transition-transform duration-300 ease-out", on && "-translate-y-1 -rotate-2")}>
              <CupSvg color={c.color} />
            </div>
          </Wrapper>
        );
      })}
    </div>
  );
}
