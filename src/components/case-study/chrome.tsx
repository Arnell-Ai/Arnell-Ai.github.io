import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Reveal, useScrollSpy } from "@/components/case-study/motion";
import { Button } from "@/components/ui/button";

export type CaseSection = readonly [id: string, n: string, label: string];
type CaseLink = { to: "/work/betweenspaces" | "/work/kitchin"; title: string } | null;

const wrap = "mx-auto max-w-6xl px-6 md:px-10";

/** Shared sticky top bar for every case study: Back to Home + chapter dropdown. */
export function CaseTopBar({ sections, dot }: { sections: readonly CaseSection[]; dot: string }) {
  const ids = useMemo(() => sections.map((s) => s[0]), [sections]);
  const { active } = useScrollSpy(ids);
  const [open, setOpen] = useState(false);
  const cur = (sections.find((x) => x[0] === active) ?? sections[0]) as CaseSection;
  return (
    <header className="sticky top-0 z-30 bg-background/90 backdrop-blur">
      <div className={`${wrap} flex items-center justify-between gap-4 py-4`}>
        <Link to="/" className="group inline-flex items-center gap-2 rounded-full border border-foreground/30 px-4 py-2 text-sm transition-colors hover:border-foreground hover:bg-foreground hover:text-background">
          <span className="transition-transform group-hover:-translate-x-1">←</span> Back to Home
        </Link>
        <div className="relative" onMouseLeave={() => setOpen(false)}>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="inline-flex items-center gap-3 rounded-full border border-foreground/30 px-4 py-2 text-sm transition-colors hover:border-foreground">
            <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
            <span className="text-muted-foreground">{cur[1]}</span>
            <span className="hidden sm:inline">{cur[2]}</span>
            <span className={`text-xs transition-transform ${open ? "rotate-180" : ""}`}>▾</span>
          </button>
          <div className={`absolute right-0 top-full w-64 pt-2 transition-all duration-300 ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}>
            <ol className="border border-border bg-popover p-2 shadow-xl">
              {sections.map(([id, n, l]) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={() => setOpen(false)} className={`flex items-center gap-3 px-3 py-2 text-sm transition-colors hover:bg-muted ${active === id ? "text-foreground" : "text-muted-foreground"}`}>
                    <span className={`h-1.5 w-1.5 rounded-full transition-colors ${active === id ? dot : "bg-transparent"}`} />
                    <span className="w-6 text-xs">{n}</span>
                    {l}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </header>
  );
}

const btn = "group inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm transition-colors";
const on = `${btn} border-foreground/40 hover:border-foreground hover:bg-foreground hover:text-background`;

/** Shared case-study footer with previous / next work navigation. */
export function CaseFooter({ meta, prev, next }: { meta: string; prev: CaseLink; next: CaseLink }) {
  return (
    <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
      <span>{meta}</span>
      <nav aria-label="Other case studies" className="flex flex-wrap items-center gap-3">
        {prev && (
          <Button asChild variant="outline" className={`${on} h-auto whitespace-normal text-foreground shadow-none`}>
            <Link to={prev.to} title={prev.title}><span aria-hidden="true" className="transition-transform group-hover:-translate-x-1">←</span> Previous work · {prev.title}</Link>
          </Button>
        )}
        {next && (
          <Button asChild variant="outline" className={`${on} h-auto whitespace-normal text-foreground shadow-none`}>
            <Link to={next.to} title={next.title}>Next work · {next.title} <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span></Link>
          </Button>
        )}
      </nav>
    </div>
  );
}

/** Shared "try it yourself" callout closing 04 / Final Experience. */
export function PrototypeLink({ href, note = "Opens the interactive prototype in a new tab." }: { href: string; note?: string }) {
  return (
    <Reveal className="mt-24 flex flex-col items-start gap-6 border-t border-border pt-8 md:flex-row md:items-center md:justify-between md:gap-10">
      <div>
        <p className="font-serif text-2xl leading-snug md:text-3xl">Want to try it yourself?</p>
        <p className="mt-2 text-sm text-muted-foreground">{note}</p>
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex shrink-0 items-center gap-3 rounded-full border border-foreground/40 px-6 py-3 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground hover:bg-foreground hover:text-background"
      >
        Explore interactive prototype
        <span className="text-base transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
      </a>
    </Reveal>
  );
}
