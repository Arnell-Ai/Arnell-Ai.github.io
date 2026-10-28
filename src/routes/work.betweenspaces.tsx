import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Reveal, CountUp, useScrollSpy } from "@/components/case-study/motion";
import work from "@/assets/bs/work.png.asset.json";
import eat from "@/assets/bs/eat.png.asset.json";
import rest from "@/assets/bs/rest.png.asset.json";
import suggestions from "@/assets/bs/suggestions.png.asset.json";
import mapping from "@/assets/bs/mapping.png.asset.json";
import conflict from "@/assets/bs/conflict.png.asset.json";
import zoning from "@/assets/bs/zoning.png.asset.json";
import guide from "@/assets/bs/guide.png.asset.json";
import logoGif from "@/assets/bs/logo.gif.asset.json";

export const Route = createFileRoute("/work/betweenspaces")({
  head: () => ({
    meta: [
      { title: "BetweenSpaces — Case Study · Xi Ai" },
      { name: "description", content: "BetweenSpaces: making small spaces work for everyday life. An Interaction + UX design case study by Xi Ai." },
      { property: "og:title", content: "BetweenSpaces — Case Study · Xi Ai" },
      { property: "og:description", content: "Making small spaces work for everyday life." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CaseStudy,
});

const wrap = "mx-auto max-w-6xl px-6 md:px-10";

function Label({ children, className = "text-bs-coral" }: { children: ReactNode; className?: string }) {
  return <p className={`text-[11px] uppercase tracking-[0.18em] ${className}`}>{children}</p>;
}

function Phone({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative w-[260px] rounded-[2.6rem] bg-bs-ink p-[10px] shadow-2xl transition-transform duration-500 hover:-translate-y-2 md:w-[280px] ${className}`}>
      <div className="absolute left-1/2 top-[10px] z-10 h-6 w-24 -translate-x-1/2 rounded-b-2xl bg-bs-ink" />
      <div className="aspect-[440/900] overflow-hidden rounded-[2rem] bg-bs-paper">
        <img src={src} alt={alt} className="w-full object-cover object-top" loading="lazy" />
      </div>
    </div>
  );
}

const steps = [
  { n: "01", t: "Map Your Activities", d: "Choose your daily activities and mark when they happen in your space.", img: mapping.url, alt: "Activity Mapping screen" },
  { n: "02", t: "Find Overlaps", d: "See where different activities compete for the same area.", img: conflict.url, alt: "Conflict Detection screen" },
  { n: "03", t: "Explore a Layout", d: "Explore micro-zone layouts based on your activity patterns.", img: zoning.url, alt: "Behavior-Based Zoning screen" },
  { n: "04", t: "Adjust", d: "Refine the suggested layout to fit your own routines.", img: guide.url, alt: "Implementation Guide screen" },
];

function CaseStudy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar />

      {/* Hero */}
      <section id="overview" className={`${wrap} scroll-mt-24 grid gap-12 py-16 md:grid-cols-2 md:py-24`}>
        <div className="flex flex-col justify-between">
          <Reveal>
            <h1 className="font-serif text-6xl md:text-7xl">BetweenSpaces</h1>
            <p className="mt-8 max-w-md text-2xl leading-snug text-muted-foreground">Making small spaces work for everyday life.</p>
          </Reveal>
          <p className="mt-12 text-xs text-muted-foreground">Interaction + UX Design · Individual Project · Spring 2026</p>
        </div>
        <div className="relative flex justify-center bg-bs-mint py-10">
          <span className="bs-bob absolute right-8 top-6 h-7 w-7 rounded-full bg-bs-sun" />
          <span className="bs-bob absolute bottom-6 left-10 h-4 w-4 rounded-full bg-bs-coral [animation-delay:-2s]" />
          <Reveal from="scale" delay={150}><Phone src={suggestions.url} alt="Zone Suggestions screen" className="bs-float" /></Reveal>
        </div>
      </section>

      {/* 02 Problem */}
      <section id="problem" className="scroll-mt-20 bg-bs-paper py-24">
        <div className={wrap}>
          <Label>02 / The Problem</Label>
          <Reveal><h2 className="mt-4 font-serif text-5xl md:text-6xl">One small space. Too many purposes.</h2></Reveal>
          <p className="mt-6 max-w-md text-muted-foreground">When one space has to support working, eating, and resting, staying organized becomes a daily challenge.</p>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {[[work.url, "01 / Work"], [eat.url, "02 / Eat"], [rest.url, "03 / Rest"]].map(([src, l], i) => (
              <Reveal key={l} delay={i * 150}>
                <figure className="group overflow-hidden">
                  <div className="overflow-hidden"><img src={src} alt={l} className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" /></div>
                  <figcaption className="mt-3 text-xs uppercase tracking-[0.15em]">{l}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 Solution */}
      <section id="solution" className="scroll-mt-20 bg-bs-ink py-28 text-bs-ink-foreground">
        <div className={wrap}>
          <Label className="text-bs-sun">03 / The Solution</Label>
          <Reveal><h2 className="mt-6 max-w-3xl font-serif text-5xl leading-tight md:text-6xl">What if I organized the space around activities—not furniture?</h2></Reveal>
          <p className="mt-10 max-w-2xl text-sm leading-relaxed opacity-75">I started by mapping daily activities and identifying where they overlap. These relationships became the basis for exploring flexible micro-zones within the same room.</p>
          <Reveal className="mt-20 border-t border-bs-ink-foreground/20 pt-6">
            <Label className="opacity-70">Traditional approach</Label>
            <div className="mt-4 flex flex-wrap items-center gap-6 font-serif text-3xl md:gap-12">
              <span>Furniture</span><span className="text-bs-sun">→</span><span>Layout</span>
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-10 border-t border-bs-sun pt-6">
            <Label className="text-bs-sun">BetweenSpaces</Label>
            <div className="mt-4 flex flex-wrap items-center gap-4 font-serif text-3xl md:gap-10">
              <span>Activities</span><span className="text-bs-sun">→</span>
              <span className="text-bs-lilac">Overlap</span><span className="text-bs-sun">→</span>
              <span className="text-bs-sun">Micro-zones</span><span className="text-bs-sun">→</span>
              <span>Layout</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 04 Final experience */}
      <section id="experience" className="scroll-mt-20 py-28">
        <div className={wrap}>
          <Label>04 / Final Experience</Label>
          <Reveal><h2 className="mt-4 max-w-4xl font-serif text-5xl leading-tight md:text-6xl">From overlapping activities to a space that adapts to you.</h2></Reveal>
          <p className="mt-4 max-w-lg text-muted-foreground">BetweenSpaces brings activity mapping, overlap detection, and flexible layout suggestions into one planning flow.</p>
          <div className="mt-20 space-y-16 md:space-y-0">
            {steps.map((s, i) => (
              <div key={s.n} className={`flex flex-col items-center gap-8 md:flex-row md:justify-between md:gap-16 ${i % 2 ? "md:flex-row-reverse md:-mt-24" : i ? "md:-mt-24" : ""}`}>
                <Reveal from={i % 2 ? "right" : "left"} className="max-w-xs">
                  <h3 className="font-serif text-3xl">{s.n} / {s.t}</h3>
                  <p className="mt-4 text-sm text-muted-foreground">{s.d}</p>
                </Reveal>
                <Reveal from="up" delay={150}><Phone src={s.img} alt={s.alt} /></Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 Research */}
      <section id="research" className="scroll-mt-20 bg-bs-sand py-24">
        <div className={wrap}>
          <Label>05 / Research &amp; Insights</Label>
          <Reveal><h2 className="mt-4 font-serif text-5xl">Small-space challenges go beyond storage.</h2></Reveal>
          <div className="mt-20 grid gap-12 md:grid-cols-2">
            <div><p className="font-serif text-8xl text-bs-blue"><CountUp to={60} suffix="%" /></p><p className="mt-2 text-sm text-muted-foreground">found storing things difficult.</p></div>
            <div><p className="font-serif text-8xl text-bs-red"><CountUp to={55} suffix="%" /></p><p className="mt-2 text-sm text-muted-foreground">found hosting visitors difficult.</p></div>
          </div>
          <p className="mt-10 text-xs text-muted-foreground">Source: Houzz, October 2017, via Statista. Survey of 20 U.S. Houzz community members living in homes of 1,000 sq ft or less.</p>
          <div className="mt-14 grid gap-6 border-t border-bs-blue pt-8 md:grid-cols-[160px_1fr]">
            <Label>Finding</Label>
            <p className="font-serif text-2xl">Limited space affects both storage and how people use their homes for different activities.</p>
            <Label>Design Implication</Label>
            <p className="border-b border-bs-coral pb-6 text-muted-foreground">A planning tool should help people understand competing activities before suggesting a layout.</p>
          </div>
        </div>
      </section>

      {/* Overlap Venn */}
      <section className="bg-bs-paper py-24">
        <div className={wrap}>
          <Label>05 / Research &amp; Insights</Label>
          <Reveal><h2 className="mt-4 max-w-xl font-serif text-5xl leading-tight">So, where do these activities actually overlap?</h2></Reveal>
          <div className="relative mx-auto mt-16 aspect-[2.6/1] max-w-4xl">
            {([["WORK", "left-0 bg-[var(--bs-venn-1)]"], ["EAT", "left-[29%] bg-[var(--bs-venn-2)]"], ["RELAX", "left-[58%] bg-[var(--bs-venn-3)]"]] as [string, string][]).map(([l, c], i) => (
              <div key={l} className={`absolute top-0 w-[42%] ${c.split(" ")[0]}`}>
                <Reveal from={i === 0 ? "left" : i === 2 ? "right" : "scale"} delay={i * 120}>
                  <div className={`flex aspect-[1.1/1] items-center justify-center rounded-[50%] transition-transform duration-500 hover:scale-[1.04] ${c.split(" ")[1]}`}>
                    <span className="font-serif text-3xl text-bs-paper md:text-5xl">{l}</span>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
          <Reveal delay={400} className="mt-24 text-center">
            <p className="font-serif text-2xl">Same physical space</p>
            <p className="font-serif text-5xl text-bs-coral">Overlap</p>
          </Reveal>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-muted-foreground">Mapping work, eating, and relaxation revealed where activities could compete for the same area. These overlaps helped me explore smaller, flexible zones rather than dividing the room into fixed spaces.</p>
        </div>
      </section>

      {/* Pivot + competitive */}
      <section className="bg-bs-sand py-24">
        <div className={wrap}>
          <Reveal><h2 className="font-serif text-5xl">Why I moved beyond a home inspiration app.</h2></Reveal>
          <div className="mt-12 grid gap-10 md:grid-cols-2 md:divide-x md:divide-border">
            <div><Label>01 / Initial Direction</Label><p className="mt-6 text-sm">I originally wanted to build an app for sharing home decoration ideas and finding inspiration for personal spaces.</p></div>
            <div className="md:pl-10"><Label>02 / What I Found</Label><p className="mt-6 text-sm">Existing tools already covered inspiration, furniture placement, and shopping. I saw an opportunity to focus on how people actually use their limited space.</p></div>
          </div>
          <div className="mt-20">
            <Label>Competitive Research</Label>
            <h3 className="mt-3 font-serif text-3xl">What were existing tools already helping people do?</h3>
            <p className="mt-3 text-sm text-muted-foreground">I compared five existing products across three categories to understand how people currently find inspiration, plan rooms, and choose furniture.</p>
            <div className="mt-10 grid gap-8 bg-bs-taupe p-8 md:grid-cols-3">
              {[
                ["01 — Room Planning", "IKEA Kreativ · Planner 5D", "Furniture placement & room layouts", "Tools for visualizing furniture and exploring room arrangements."],
                ["02 — Inspiration", "Pinterest · TikTok", "Decorating ideas & visual inspiration", "Platforms for discovering ideas, trends, and real-life space transformations."],
                ["03 — Furniture Retail", "Amazon", "Furniture discovery & purchasing", "A platform for browsing and comparing furniture products."],
              ].map(([a, b, c, d], i) => (
                <Reveal key={a} delay={i * 120}>
                  <Label>{a}</Label>
                  <p className="mt-2 text-sm">{b}</p>
                  <p className="mt-4 font-serif text-xl">{c}</p>
                  <p className="mt-4 text-sm text-muted-foreground">{d}</p>
                </Reveal>
              ))}
            </div>
            <div className="mt-12 border-l-2 border-bs-coral py-6 pl-6">
              <Label>03 / The Trade-off</Label>
              <p className="mt-6 text-sm">I moved away from social and inspiration-sharing features to focus on a more specific planning problem.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 06 Decisions */}
      <section id="decisions" className="scroll-mt-20 bg-bs-sand pb-24">
        <div className={wrap}>
          <Label>06 / Design Decisions</Label>
          <div className="mt-8 divide-y divide-foreground/30">
            {[
              ["01 — Start with activities, not furniture.", "Users define what they do in their space before exploring layout suggestions."],
              ["02 — Create zones without creating rooms.", "Flexible micro-zones help distinguish activities without requiring physical walls or additional space."],
              ["03 — Suggest, then let users adjust.", "Layout suggestions provide a starting point rather than one fixed solution, allowing users to adapt the plan to their routines."],
            ].map(([t, d]) => (
              <Reveal key={t} className="grid gap-4 py-12 md:grid-cols-2">
                <h3 className="font-serif text-3xl leading-tight">{t}</h3>
                <p className="text-sm text-muted-foreground">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 07 Visual identity */}
      <section id="identity" className="scroll-mt-20 bg-bs-cream py-24">
        <div className={wrap}>
          <Label>07 / Visual Identity &amp; Design System</Label>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <Reveal><h2 className="font-serif text-5xl leading-tight">A visual system built around clarity and structure.</h2></Reveal>
            <p className="text-sm md:pt-4">I used a restrained palette and simple UI components to keep activity patterns, overlaps, and layout suggestions easy to compare.</p>
          </div>
          <Label className="mt-16 text-bs-coral">01 / Brand Identity &amp; Motion</Label>
          <div className="mt-6 grid gap-10 md:grid-cols-2">
            <div>
              <Label className="text-foreground">Static Logo</Label>
              <img src={logoStatic.url} alt="BetweenSpaces static logo" className="mt-4 w-full" loading="lazy" />
            </div>
            <div>
              <p className="text-sm">The logo explores overlapping shapes as a visual reference to activities sharing the same space.</p>
              <Label className="mt-8 text-foreground">Motion</Label>
              <img src={logoGif.url} alt="BetweenSpaces animated logo" className="mt-4 w-full" loading="lazy" />
            </div>
          </div>
          <div className="mt-20 grid gap-10 md:grid-cols-2">
            <div className="md:col-start-2">
              <Label>02 / Color System</Label>
              <div className="mt-4 flex flex-wrap gap-3 text-[10px] text-muted-foreground">
                {[["#000000", "rounded-2xl"], ["#FFFFFF", ""], ["#F9FAFB", "rounded-full"], ["#F3F4F6", ""], ["#F3F3F5", "rounded-full"], ["#E0E0E0", ""]].map(([h, r]) => (
                  <div key={h}>
                    <div className={`h-14 w-14 border border-border ${r}`} style={{ backgroundColor: h }} />
                    <p className="mt-1">{h}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <Label className="mt-16">03 / Selected UI Components</Label>
          <div className="mt-4 grid gap-6 md:grid-cols-[1fr_1fr_1fr] md:items-start">
            <div className="flex gap-3">
              <span className="flex-1 rounded-md border border-border bg-bs-paper py-3 text-center text-sm">‹ Previous</span>
              <span className="flex-1 rounded-md bg-foreground py-3 text-center text-sm text-background">Next ›</span>
            </div>
            {[["2", "Exercise + Exercise", "Low Density", "2 activities occupying the same spatial zone"], ["3", "Work + Study + Relax", "Medium Density", "3 activities occupying the same spatial zone"]].map(([n, t, d, s]) => (
              <div key={t} className="flex gap-3 rounded-md border border-border bg-bs-paper p-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-foreground/40 bg-muted text-xs">{n}</span>
                <div className="text-sm"><p>{t} <span className="text-muted-foreground">• {d}</span></p><p className="mt-1 text-xs text-muted-foreground">{s}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 08 Outcome */}
      <section id="outcome" className="scroll-mt-20 bg-bs-sand py-24">
        <div className={wrap}>
          <Label>08 / Outcome &amp; Reflection</Label>
          <div className="mt-12 grid gap-12 md:grid-cols-2">
            <div>
              <Label className="text-muted-foreground">Outcome</Label>
              <h3 className="mt-3 font-serif text-4xl leading-tight">Turning behavior into a new way to plan small spaces.</h3>
              <p className="mt-6 text-sm leading-relaxed">The final prototype connects activity mapping, overlap detection, and flexible layout suggestions in one flow. Users can explore different ways to organize a small space around their daily routines.</p>
            </div>
            <div>
              <Label className="text-muted-foreground">Reflection</Label>
              <h3 className="mt-3 font-serif text-4xl leading-tight">Designing for behavior changed how I approached space.</h3>
              <p className="mt-6 text-sm leading-relaxed">This project taught me to look beyond furniture placement and focus on the activities a space needs to support. Moving from a home inspiration concept to an activity-first planning tool helped me define a more specific design problem.</p>
              <p className="mt-4 text-sm leading-relaxed">If I continued developing BetweenSpaces, I would test the layout suggestions with people living in small apartments to see how well the proposed micro-zones fit their actual routines.</p>
            </div>
          </div>
          <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
            <span>BetweenSpaces · Interaction + UX Design · Spring 2026</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                title="Previous case study is coming soon"
                className="group inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-foreground/20 px-5 py-2.5 text-sm text-muted-foreground/60"
              >
                <span>←</span> Previous work
              </button>
              <button
                type="button"
                title="Next case study is coming soon"
                className="group inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-foreground/20 px-5 py-2.5 text-sm text-muted-foreground/60"
              >
                Next work <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const sections = [
  ["overview", "01", "Overview"],
  ["problem", "02", "The Problem"],
  ["solution", "03", "The Solution"],
  ["experience", "04", "Final Experience"],
  ["research", "05", "Research & Insights"],
  ["decisions", "06", "Design Decisions"],
  ["identity", "07", "Visual Identity"],
  ["outcome", "08", "Outcome & Reflection"],
] as const;
const sectionIds = sections.map((x) => x[0]);

function TopBar() {
  const { active } = useScrollSpy(sectionIds as unknown as string[]);
  const [open, setOpen] = useState(false);
  const cur = sections.find((x) => x[0] === active) ?? sections[0];
  return (
    <header className="sticky top-0 z-30 bg-background/90 backdrop-blur">
      <div className={`${wrap} flex items-center justify-between gap-4 py-4`}>
        <Link to="/" className="group inline-flex items-center gap-2 rounded-full border border-foreground/30 px-4 py-2 text-sm transition-colors hover:border-foreground hover:bg-foreground hover:text-background">
          <span className="transition-transform group-hover:-translate-x-1">←</span> Back to Home
        </Link>
        <div className="relative" onMouseLeave={() => setOpen(false)}>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="inline-flex items-center gap-3 rounded-full border border-foreground/30 px-4 py-2 text-sm transition-colors hover:border-foreground"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-bs-coral" />
            <span className="text-muted-foreground">{cur[1]}</span>
            <span className="hidden sm:inline">{cur[2]}</span>
            <span className={`text-xs transition-transform ${open ? "rotate-180" : ""}`}>▾</span>
          </button>
          <div className={`absolute right-0 top-full w-64 pt-2 transition-all duration-300 ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}>
            <ol className="border border-border bg-popover p-2 shadow-xl">
              {sections.map(([id, n, l]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2 text-sm transition-colors hover:bg-muted ${active === id ? "text-foreground" : "text-muted-foreground"}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full transition-colors ${active === id ? "bg-bs-coral" : "bg-transparent"}`} />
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
