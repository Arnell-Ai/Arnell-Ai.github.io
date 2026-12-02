import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Reveal, CountUp } from "@/components/case-study/motion";
import { CaseTopBar, CaseFooter, PrototypeLink } from "@/components/case-study/chrome";
import work from "@/assets/bs/work.png.asset.json";
import eat from "@/assets/bs/eat.png.asset.json";
import rest from "@/assets/bs/rest.png.asset.json";
import overview from "@/assets/bs/overview.png.asset.json";
import activitySchedule from "@/assets/bs/activity-schedule.png.asset.json";
import spaceEditor from "@/assets/bs/space-editor.png.asset.json";
import overlapAnalysis from "@/assets/bs/overlap-analysis.png.asset.json";
import adaptiveLayout from "@/assets/bs/adaptive-layout.png.asset.json";
import uiComponents from "@/assets/bs/ui-components.png.asset.json";
import logoGif from "@/assets/bs/logo-crop.gif";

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
    links: [
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&display=swap" },
      { rel: "stylesheet", href: "https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap" },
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
    <div className={`relative w-[260px] rounded-[2.9rem] bg-bs-ink p-[8px] shadow-2xl ring-1 ring-foreground/10 transition-transform duration-500 hover:-translate-y-2 md:w-[280px] ${className}`}>
      <div className="absolute left-1/2 top-[8px] z-10 h-[25px] w-[92px] -translate-x-1/2 rounded-b-[18px] bg-bs-ink" />
      <div className="aspect-[390/844] overflow-hidden rounded-[2.35rem] bg-bs-paper">
        <img src={src} alt={alt} className="h-full w-full object-contain" loading="lazy" />
      </div>
    </div>
  );
}

const steps = [
  { n: "01", t: "Map Your Activities", d: "Define your daily activities and when they happen, making your routines the starting point for space planning.", img: activitySchedule.url, alt: "Map Your Activities screen" },
  { n: "02", t: "Shape Your Space", d: "Place, move, and resize activity zones to reflect how you actually use your room.", img: spaceEditor.url, alt: "Shape Your Space screen" },
  { n: "03", t: "Understand Overlaps", d: "Distinguish shared spaces from potential conflicts by analyzing where and when activities overlap.", img: overlapAnalysis.url, alt: "Understand Overlaps screen" },
  { n: "04", t: "Explore Adaptive Layouts", d: "Explore zoning suggestions informed by your activities, schedules, and spatial arrangements, with practical guidance for everyday living.", img: adaptiveLayout.url, alt: "Explore Adaptive Layouts screen" },
];

function CaseStudy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <CaseTopBar sections={sections} dot="bg-bs-coral" />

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
          <Reveal from="scale" delay={150}><Phone src={overview.url} alt="Adaptive layout recommendations screen" className="bs-float" /></Reveal>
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
          <p className="mt-4 max-w-lg text-muted-foreground">BetweenSpaces connects daily activities, editable micro-zones, and dynamic spatial analysis to help users explore layouts that adapt to their routines.</p>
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
          <PrototypeLink href="https://www.figma.com/proto/lDRIN836OhbUzeLlmuLkeM/Untitled?node-id=163-207&t=kQK59MPhja4iawaC-0&scaling=min-zoom&content-scaling=fixed&page-id=163%3A206" />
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
              ["02 — Create zones without creating rooms.", "Flexible, movable, and resizable micro-zones help users define different activities without requiring physical walls or additional space."],
              ["03 — Suggest, then let users adjust.", "Layout suggestions respond to users' activities, schedules, and spatial arrangements, offering flexible alternatives rather than one fixed solution."],
              ["04 — Not every overlap is a conflict.", "Activities can share the same physical space at different times. By distinguishing shared spaces from potential conflicts, BetweenSpaces helps users make better use of limited space without unnecessary separation."],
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
            <Reveal><h2 className="font-serif text-5xl leading-tight">A balance between spatial clarity and everyday warmth.</h2></Reveal>
            <p className="text-sm leading-relaxed md:pt-4">I refined the visual system with warm neutrals, muted colors, and expressive typography to balance the precision of spatial planning with the softness of everyday living.</p>
          </div>

          <div className="mt-16 border-t border-border pt-10">
            <p className="flex items-baseline gap-3 font-serif text-2xl"><span className="text-3xl text-bs-coral">01</span>Brand Identity &amp; Motion</p>
            <div className="mt-8 grid items-center gap-10 md:grid-cols-2 md:gap-16">
              <Reveal from="left">
                <img src={logoGif} alt="BetweenSpaces animated logo" className="mx-auto w-full max-w-[386px]" loading="lazy" />
              </Reveal>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">The logo explores overlapping shapes as a visual reference to activities sharing the same space.</p>
            </div>
          </div>

          <div className="mt-16 border-t border-border pt-10">
            <p className="flex items-baseline gap-3 font-serif text-2xl"><span className="text-3xl text-bs-coral">02</span>Color System</p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
              {[
                ["Warm White", "#F7F5F0", "bg-bs-app-warm-white"],
                ["Soft Stone", "#E8E5DE", "bg-bs-app-soft-stone"],
                ["Muted Sage", "#789384", "bg-bs-app-muted-sage"],
                ["Warm Clay", "#BD987D", "bg-bs-app-warm-clay"],
                ["Charcoal", "#292F2C", "bg-bs-app-charcoal"],
              ].map(([name, hex, color], i) => (
                <Reveal key={name} delay={i * 80} className="group">
                  <div className={`aspect-[9/10] border border-border/60 transition-transform duration-500 group-hover:-translate-y-1.5 ${color}`} />
                  <p className="mt-3 font-serif text-lg">{name}</p>
                  <p className="text-[10px] text-muted-foreground">{hex}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-16 border-t border-border pt-10">
            <p className="flex items-baseline gap-3 font-serif text-2xl"><span className="text-3xl text-bs-coral">03</span>Typography</p>
            <div className="mt-8 grid gap-10 md:grid-cols-2">
              <div className="border-t border-foreground pt-5">
                <Label>Display Typeface</Label>
                <p className="mt-6 font-bs-display text-6xl leading-none">Fraunces</p>
                <p className="mt-6 text-sm">Warm, organic, and expressive.</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Used for brand titles, major headings, and zoning strategy names.</p>
              </div>
              <div className="border-t border-foreground pt-5">
                <Label>Functional Typeface</Label>
                <p className="mt-6 font-bs-functional text-6xl leading-none">Satoshi</p>
                <p className="mt-6 font-bs-functional text-sm">Clear, modern, and approachable.</p>
                <p className="mt-2 font-bs-functional text-xs leading-relaxed text-muted-foreground">Used for body text, buttons, labels, and interface elements.</p>
              </div>
            </div>
          </div>

          <div className="mt-16 border-t border-border pt-10">
            <p className="flex items-baseline gap-3 font-serif text-2xl"><span className="text-3xl text-bs-coral">04</span>Selected UI Components</p>
            <Reveal className="mt-8 rounded-2xl bg-bs-paper p-4 md:p-8">
              <img src={uiComponents.url} alt="Activity selection cards, input fields, action buttons, recommendation cards, and activity scheduling matrix" className="h-auto w-full object-contain" loading="lazy" />
            </Reveal>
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
              <p className="mt-6 text-sm leading-relaxed">The refined prototype connects room setup, activity mapping, editable micro-zones, and dynamic overlap analysis in one planning flow.</p>
              <p className="mt-4 text-sm leading-relaxed">Users can explore adaptive layout suggestions based on their own activities, schedules, and spatial arrangements, making the planning experience more personal and flexible.</p>
            </div>
            <div>
              <Label className="text-muted-foreground">Reflection</Label>
              <h3 className="mt-3 font-serif text-4xl leading-tight">Designing for behavior changed how I approached space.</h3>
              <p className="mt-6 text-sm leading-relaxed">This project taught me to look beyond furniture placement and focus on the activities a space needs to support. Moving from a home inspiration concept to an activity-first planning tool helped me define a more specific design problem.</p>
              <p className="mt-4 text-sm leading-relaxed">Refining the prototype also showed me the importance of connecting user inputs to meaningful design outcomes. I moved beyond static layout suggestions to explore how spatial and temporal relationships could inform more personalized recommendations.</p>
              <p className="mt-4 text-sm leading-relaxed">The current prototype uses rule-based analysis. If I continued developing BetweenSpaces, I would improve the recommendation logic and test the proposed micro-zones with people living in small apartments.</p>
            </div>
          </div>
          <CaseFooter meta="BetweenSpaces · Interaction + UX Design · Spring 2026" prev={null} next={{ to: "/work/kitchin", title: "KitchIN" }} />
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
