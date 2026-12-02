import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Reveal, CountUp } from "@/components/case-study/motion";
import { CaseTopBar, CaseFooter, PrototypeLink } from "@/components/case-study/chrome";
import home from "@/assets/ki/home.png.asset.json";
import finder from "@/assets/ki/finder.png.asset.json";
import guide from "@/assets/ki/guide.png.asset.json";
import persona from "@/assets/ki/persona.png.asset.json";
import logo from "@/assets/ki/logo.png.asset.json";
import components from "@/assets/ki/components.png.asset.json";
import substitution from "@/assets/ki/ingredient-substitution.png.asset.json";
import cooking from "@/assets/ki/guided-cooking.png.asset.json";

export const Route = createFileRoute("/work/kitchin")({
  head: () => ({
    meta: [
      { title: "KitchIN — Case Study · Xi Ai" },
      { name: "description", content: "KitchIN: a little guidance, a more confident cook. An Interaction + UX design group project." },
      { property: "og:title", content: "KitchIN — Case Study · Xi Ai" },
      { property: "og:description", content: "A little guidance. A more confident cook." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: KitchIN,
});

const wrap = "mx-auto max-w-6xl px-6 md:px-10";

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

function Label({ children, className = "text-ki-coral" }: { children: ReactNode; className?: string }) {
  return <p className={`text-[11px] font-medium uppercase tracking-[0.18em] ${className}`}>{children}</p>;
}

function Phone({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative w-[260px] rounded-[2.6rem] bg-bs-ink p-[10px] shadow-2xl transition-transform duration-500 hover:-translate-y-2 md:w-[290px] ${className}`}>
      <div className="absolute left-1/2 top-[10px] z-10 h-6 w-24 -translate-x-1/2 rounded-b-2xl bg-bs-ink" />
      <div className="aspect-[780/1690] overflow-hidden rounded-[2rem] bg-ki-paper">
        <img src={src} alt={alt} className="w-full object-cover object-top" loading="lazy" />
      </div>
    </div>
  );
}

const competitors = [
  { name: "下厨房", tile: "厨", x: 30, y: 22, cls: "bg-ki-coral-dark text-ki-paper font-bold text-2xl" },
  { name: "懒饭", tile: "懒饭", x: 32, y: 60, cls: "bg-bs-sun text-foreground font-bold" },
  { name: "薄荷营养", tile: "薄荷", x: 56, y: 80, cls: "bg-bs-blue/70 text-ki-paper font-bold" },
  { name: "Uber Eats", tile: "Uber Eats", x: 72, y: 62, cls: "bg-ki-sage-dark text-ki-paper text-[10px] font-bold leading-tight" },
];

function Positioning() {
  return (
    <div className="relative aspect-[16/10] w-full bg-ki-paper">
      {/* axes */}
      <span className="absolute left-[8%] right-[8%] top-1/2 h-px bg-foreground/40" />
      <span className="absolute bottom-[10%] left-1/2 top-[10%] w-px bg-foreground/40" />
      <span className="absolute left-1/2 top-[3%] -translate-x-1/2 text-[10px] uppercase tracking-[0.15em] text-ki-coral">Communication High</span>
      <span className="absolute bottom-[3%] left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.15em] text-ki-coral">Communication Low</span>
      <span className="absolute left-[2%] top-1/2 mt-2 text-[10px] uppercase tracking-[0.15em] text-ki-coral">Planned</span>
      <span className="absolute right-[2%] top-1/2 mt-2 text-[10px] uppercase tracking-[0.15em] text-ki-coral">Flexibility</span>
      {/* opportunity zone */}
      <span className="absolute left-[54%] top-[12%] h-[34%] w-[36%] rounded-[50%] bg-ki-sage-light" />
      {competitors.map((c, i) => (
        <div key={c.name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${c.x}%`, top: `${c.y}%` }}>
          <Reveal from="scale" delay={i * 120}>
            <div className="group flex flex-col items-center gap-1">
              <span className={`flex h-11 w-11 items-center justify-center rounded-lg text-center text-xs shadow-sm transition-transform group-hover:-translate-y-1 ${c.cls}`}>{c.tile}</span>
              <span className="text-[10px] text-muted-foreground">{c.name}</span>
            </div>
          </Reveal>
        </div>
      ))}
      <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: "72%", top: "29%" }}>
        <Reveal from="scale" delay={600}>
          <div className="bs-bob flex flex-col items-center">
            <img src={logo.url} alt="KitchIN" className="w-20 drop-shadow-sm" />
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.15em] text-ki-coral">KitchIN</span>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function KitchIN() {
  return (
    <div className="min-h-screen bg-ki-paper text-foreground">
      <CaseTopBar sections={sections} dot="bg-ki-coral" />

      {/* 01 Overview */}
      <section id="overview" className={`${wrap} scroll-mt-24 grid gap-12 py-16 md:grid-cols-2 md:py-20`}>
        <div className="flex flex-col justify-between">
          <div>
            <Label>01 / Overview</Label>
            <Reveal><h1 className="mt-6 font-serif text-7xl md:text-8xl">KitchIN</h1></Reveal>
            <Reveal delay={150}><p className="mt-8 font-serif text-3xl leading-tight md:text-4xl">A little guidance.<br />A more confident cook.</p></Reveal>
          </div>
          <div className="mt-12 border-t border-border pt-4">
            <p className="text-xs font-medium text-ki-coral">Interaction + UX Design · Group Project · Spring 2025</p>
            <p className="mt-2 text-sm text-muted-foreground">Team: Yutong Wu · Xi Ai · Aiqin Ma</p>
          </div>
        </div>
        <div className="relative flex justify-center rounded-3xl bg-ki-sage-light py-12">
          <span className="bs-bob absolute right-8 top-8 h-6 w-6 rounded-full bg-ki-coral" />
          <span className="bs-bob absolute bottom-10 left-10 h-4 w-4 rounded-full bg-ki-sage [animation-delay:-2s]" />
          <Reveal from="scale" delay={150}><Phone src={home.url} alt="KitchIN home screen" className="bs-float" /></Reveal>
        </div>
      </section>

      {/* 02 Problem */}
      <section id="problem" className="scroll-mt-20 bg-bs-paper py-28">
        <div className={wrap}>
          <Label>02 / The Problem</Label>
          <Reveal><h2 className="mt-6 max-w-4xl font-serif text-5xl leading-tight md:text-6xl">Wanting to cook is not the same as knowing where to start.</h2></Reveal>
          <div className="mt-16 grid border-t border-border md:grid-cols-3 md:divide-x md:divide-border">
            {[
              ["01 / Know-how", "Unfamiliar tools and cooking techniques."],
              ["02 / Real-life limits", "Limited time, space, and equipment."],
              ["03 / Food management", "Uncertainty around portions, leftovers, and storage."],
            ].map(([l, t], i) => (
              <Reveal key={l} delay={i * 150} className="py-8 md:px-8 md:first:pl-0">
                <Label>{l}</Label>
                <p className="mt-5 font-serif text-2xl leading-snug">{t}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 Solution */}
      <section id="solution" className="scroll-mt-20 bg-bs-ink py-28 text-bs-ink-foreground">
        <div className={wrap}>
          <Label className="text-bs-sun">03 / The Solution</Label>
          <Reveal><h2 className="mt-6 max-w-3xl font-serif text-5xl leading-tight md:text-6xl">Support the first steps, not just the final dish.</h2></Reveal>
          <p className="mt-8 max-w-2xl leading-relaxed opacity-75">Rather than expecting beginners to know exactly what to cook or how to begin, KitchIN offers a clearer starting point. The experience is organized as a simple journey, helping users move from uncertainty to taking action in the kitchen.</p>
          <div className="mt-20 flex flex-wrap items-start gap-6 md:gap-12">
            {[["Learn", "Cooking basics"], ["Plan", "Recipes"], ["Share", "Community"]].map(([w, d], i) => (
              <div key={w} className="flex items-start gap-6 md:gap-12">
                {i > 0 && <Reveal delay={i * 250} from="left"><span className="font-serif text-5xl text-bs-sun md:text-6xl">→</span></Reveal>}
                <Reveal delay={i * 250}>
                  <p className="font-serif text-6xl md:text-8xl">{w}</p>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.18em] opacity-80">{w} — {d}</p>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 Final experience */}
      <section id="experience" className="scroll-mt-20 bg-ki-sage-light/60 py-28">
        <div className={wrap}>
          <Label>04 / Final Experience</Label>
          <Reveal><h2 className="mt-4 font-serif text-5xl md:text-6xl">A closer look at KitchIN.</h2></Reveal>
          <p className="mt-4 text-muted-foreground">From finding recipes to learning essential skills, here's how KitchIN comes to life.</p>
          <div className="mt-20 space-y-24">
            {[
              { n: "01", k: "Recipe finder", t: "Start with what you have.", d: "Users can select ingredients they already have and find recipes that match. This makes meal planning more practical, especially for beginners who haven't learned many recipes yet.", img: finder.url },
              { n: "02", k: "Ingredient Substitution", t: "Make the most of what's available.", d: "Ingredient substitutions help users adapt recipes to what they already have, making cooking more flexible and reducing the need for extra ingredients.", img: substitution.url },
              { n: "03", k: "Guided Cooking", t: "Guide, don't just instruct.", d: "Step-by-step guidance, timers, heat instructions, and contextual tips help beginners understand what to do and what to look for while cooking.", img: cooking.url },
              { n: "04", k: "Kitchen guide", t: "Learn one skill at a time.", d: "Short, focused lessons introduce essential cooking techniques and everyday kitchen knowledge. Users can explore these guides at their own pace and build confidence through practice.", img: guide.url },
            ].map((s, i) => (
              <div key={s.n} className={`flex flex-col items-center gap-10 md:flex-row md:justify-between md:gap-16 ${i % 2 ? "md:flex-row-reverse" : ""}`}>
                <Reveal from={i % 2 ? "right" : "left"} className="max-w-md">
                  <p className="font-serif text-7xl text-ki-coral">{s.n}</p>
                  <Label className="mt-3 text-ki-coral">{s.n} — {s.k}</Label>
                  <h3 className="mt-5 font-serif text-4xl">{s.t}</h3>
                  <p className="mt-5 text-muted-foreground">{s.d}</p>
                </Reveal>
                <Reveal from="up" delay={150}><Phone src={s.img} alt={`${s.k} screen`} /></Reveal>
              </div>
            ))}
          </div>
          <PrototypeLink href="https://patent-nebula-40362362.figma.site" />
        </div>
      </section>

      {/* 05 Research */}
      <section id="research" className="scroll-mt-20 bg-bs-paper py-28">
        <div className={wrap}>
          <Label>05 / Research &amp; Insights</Label>
          <Reveal><h2 className="mt-4 max-w-3xl font-serif text-5xl leading-tight">Understanding the challenges of beginner cooking</h2></Reveal>
          <p className="mt-5 max-w-xl text-sm text-muted-foreground">Through secondary research, interviews, persona development, and competitive analysis, we explored what makes everyday cooking difficult for beginners—and where KitchIN could help.</p>

          {/* 01 */}
          <div className="mt-24">
            <div className="flex items-baseline gap-3"><span className="font-serif text-4xl text-ki-coral">01</span><Label>Secondary research</Label></div>
            <h3 className="mt-3 max-w-sm font-serif text-3xl">Why aren't people cooking at home?</h3>
            <div className="mt-12 grid items-center gap-12 md:grid-cols-2">
              <div className="relative mx-auto aspect-[4/3] w-full max-w-md">
                <Reveal from="left" className="absolute left-0 top-0 w-[62%]">
                  <div className="flex aspect-square flex-col items-center justify-center rounded-full bg-ki-coral/80 text-ki-paper transition-transform duration-500 hover:scale-[1.03]">
                    <span className="font-serif text-6xl"><CountUp to={64} />.9%</span>
                    <span className="mt-2 max-w-[60%] text-center text-xs">People eat mainly from takeaways</span>
                  </div>
                </Reveal>
                <Reveal from="right" delay={200} className="absolute bottom-0 right-[4%] w-[40%]">
                  <div className="flex aspect-square flex-col items-center justify-center rounded-full bg-ki-slate/80 text-ki-paper transition-transform duration-500 hover:scale-[1.05]">
                    <span className="font-serif text-4xl"><CountUp to={35} />.1%</span>
                    <span className="mt-1 max-w-[70%] text-center text-[11px]">People cook by themselves</span>
                  </div>
                </Reveal>
              </div>
              <Reveal delay={300} className="border-l border-ki-coral pl-6">
                <ol className="space-y-4 text-lg">
                  <li>1. Not much time.</li>
                  <li>2. The kitchen in the shared house was cramped and there was no room to cook.</li>
                  <li>3. Too lazy to cook.</li>
                </ol>
                <p className="mt-8 text-sm text-muted-foreground">—Source: China Youth Daily</p>
              </Reveal>
            </div>
          </div>

          {/* 02 */}
          <div className="mt-28 grid gap-10 md:grid-cols-[1fr_2fr]">
            <div>
              <div className="flex items-baseline gap-3"><span className="font-serif text-4xl text-ki-coral">02</span><Label>User interviews</Label></div>
              <h3 className="mt-3 font-serif text-3xl leading-tight">Cooking challenges go beyond recipes.</h3>
            </div>
            <div className="grid gap-x-10 sm:grid-cols-2">
              {[
                ["Limited time", "Cooking competes with busy schedules."],
                ["Shared kitchens", "Cooking depends on shared space and availability."],
                ["Limited space", "Small kitchens make preparation difficult."],
                ["Unfamiliar techniques", "Basic cooking skills can feel intimidating."],
              ].map(([t, d], i) => (
                <Reveal key={t} delay={i * 100} className="group border-t border-border py-6">
                  <p className="font-serif text-2xl transition-colors group-hover:text-ki-coral">{t}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{d}</p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* 03 */}
          <div className="mt-28">
            <div className="flex items-baseline gap-3"><span className="font-serif text-4xl text-ki-coral">03</span><Label>Beginner persona</Label></div>
            <h3 className="mt-3 max-w-sm font-serif text-3xl leading-tight">Designing for someone just starting out.</h3>
            <div className="mt-12 grid gap-10 md:grid-cols-[240px_1fr]">
              <Reveal from="left">
                <div className="group overflow-hidden"><img src={persona.url} alt="Persona portrait" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" /></div>
                <ul className="mt-4 space-y-1 text-xs text-muted-foreground">
                  <li>Age: 20</li><li>Gender: Female</li><li>Marital Status: Single</li><li>Cooking Experience: Beginner</li>
                </ul>
              </Reveal>
              <div className="flex flex-col justify-between gap-10">
                <div className="grid gap-8 sm:grid-cols-3">
                  {[
                    ["Needs", "Simple recipes that fit a shared kitchen and busy schedule."],
                    ["Pain points", "Limited cooking experience, space, and confidence."],
                    ["Goals", "Cook independently and make better use of ingredients."],
                  ].map(([l, d], i) => (
                    <Reveal key={l} delay={i * 120} className="border-t border-border pt-4">
                      <Label>{l}</Label>
                      <p className="mt-4 text-sm">{d}</p>
                    </Reveal>
                  ))}
                </div>
                <p className="font-serif text-2xl leading-snug">The persona helped us focus on simple guidance, accessible recipes, and practical support for everyday cooking.</p>
              </div>
            </div>
          </div>

          {/* 04 */}
          <div className="mt-28 grid items-center gap-10 md:grid-cols-[3fr_2fr]">
            <Reveal from="left"><Positioning /></Reveal>
            <div>
              <div className="flex items-baseline gap-3"><span className="font-serif text-4xl text-ki-coral">04</span><Label>Competitive analysis</Label></div>
              <h3 className="mt-3 font-serif text-3xl leading-tight">Finding KitchIN's place.</h3>
              <p className="mt-5 text-sm text-muted-foreground">An opportunity emerged to bring flexible cooking support and community interaction into one experience.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 06 Decisions */}
      <section id="decisions" className="scroll-mt-20 bg-ki-paper py-28">
        <div className={wrap}>
          <Label>06 / Design Decisions</Label>
          <Reveal><h2 className="mt-4 font-serif text-5xl leading-tight md:text-6xl">Four decisions that shaped the experience.</h2></Reveal>
          <p className="mt-5 max-w-xl text-muted-foreground">These decisions define how users find recipes, learn cooking skills, and exchange experiences.</p>
          <div className="mt-16 divide-y divide-border border-y border-border">
            {[
              ["01", "Start with ingredients, not recipes.", "By starting with ingredients users already have and offering flexible substitutions, KitchIN makes recipes more accessible and adaptable to everyday cooking situations."],
              ["02", "Break cooking knowledge into short lessons.", "The guide separates cooking basics into individual lessons, such as knife handling, heat control, and food storage. Users can focus on one skill at a time instead of navigating a long tutorial."],
              ["03", "Make sharing part of the experience.", "The community includes a simple post composer, recipe sharing, and discussion spaces. These give users ways to ask specific questions and exchange experiences beyond following instructions."],
              ["04", "Guide, don't just instruct.", "Rather than simply listing recipe instructions, KitchIN provides contextual guidance, timers, heat instructions, and beginner-friendly tips to support users throughout the cooking process."],
            ].map(([n, t, d]) => (
              <Reveal key={n} className="group grid gap-4 py-12 md:grid-cols-2 md:gap-10">
                <h3 className="font-serif text-3xl leading-tight"><span className="text-ki-coral">{n} — </span>{t}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 07 Identity */}
      <section id="identity" className="scroll-mt-20 bg-bs-paper py-28">
        <div className={wrap}>
          <Label>07 / Visual Identity &amp; Design System</Label>
          <Reveal><h2 className="mt-4 font-serif text-5xl leading-tight">A visual system built around everyday cooking.</h2></Reveal>

          <div className="mt-16 border-t border-border pt-10">
            <p className="flex items-baseline gap-3 font-serif text-2xl"><span className="text-3xl text-ki-coral">01</span>Logo &amp; Identity</p>
            <div className="mt-8 grid items-center gap-10 md:grid-cols-2">
              <Reveal from="scale"><img src={logo.url} alt="KitchIN logo" className="bs-bob mx-auto w-full max-w-sm" loading="lazy" /></Reveal>
              <p className="text-sm leading-relaxed text-muted-foreground">The KitchIN logo combines a cooking pot silhouette with the project name. Placing the wordmark between the lid and the pot connects the name directly to cooking, while the rounded shapes and soft colors give the identity a casual, playful character.</p>
            </div>
          </div>

          <div className="mt-16 border-t border-border pt-10">
            <p className="flex items-baseline gap-3 font-serif text-2xl"><span className="text-3xl text-ki-coral">02</span>Color System</p>
            <div className="mt-8 grid grid-cols-3 gap-4 md:grid-cols-6">
              {[
                ["Primary Coral", "#E9643F", "bg-ki-coral"], ["Coral Dark", "#CB4E2D", "bg-ki-coral-dark"], ["Coral Soft", "#F8D6C8", "bg-ki-coral-soft"],
                ["Primary Sage", "#C9D3A5", "bg-ki-sage"], ["Sage Dark", "#63754E", "bg-ki-sage-dark"], ["Sage Light", "#E7ECD4", "bg-ki-sage-light"],
              ].map(([n, h, c], i) => (
                <Reveal key={n} delay={i * 80} className="group">
                  <div className={`aspect-[9/10] transition-transform duration-500 group-hover:-translate-y-1.5 ${c}`} />
                  <p className="mt-3 font-serif text-lg">{n}</p>
                  <p className="text-[10px] text-muted-foreground">{h}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-16 border-t border-border pt-10">
            <p className="flex items-baseline gap-3 font-serif text-2xl"><span className="text-3xl text-ki-coral">03</span>Typography</p>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {[
                ["Display / Heading", "Read the guide", "DM Sans Bold · 13 in UI", "text-3xl font-bold"],
                ["Body text", "Add your own", "DM Sans Regular · 12 in UI", "text-2xl"],
                ["Small label", "Community", "DM Sans Regular · 8 in UI", "text-base"],
              ].map(([l, s, m, c]) => (
                <div key={l} className="border-t border-foreground pt-4">
                  <Label>{l}</Label>
                  <p className={`mt-5 ${c}`}>{s}</p>
                  <p className="mt-3 text-[11px] text-muted-foreground">{m}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 border-t border-border pt-10">
            <p className="flex items-baseline gap-3 font-serif text-2xl"><span className="text-3xl text-ki-coral">04</span>UI Components</p>
            <Reveal className="mt-8 rounded-2xl bg-ki-slate p-8 md:p-12">
              <img src={components.url} alt="Ingredient chips, buttons and bottom navigation" className="w-full" loading="lazy" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 08 Outcome */}
      <section id="outcome" className="scroll-mt-20 bg-ki-linen py-28">
        <div className={wrap}>
          <Label>08 / Outcome &amp; Reflection</Label>
          <Reveal><h2 className="mt-4 max-w-4xl font-serif text-5xl leading-tight md:text-6xl">From finding recipes to cooking with confidence.</h2></Reveal>
          <div className="mt-14 max-w-2xl">
            <Label>Outcome</Label>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">KitchIN evolved from a recipe and learning platform into a more supportive cooking experience. The refined prototype introduces ingredient substitutions and contextual cooking guidance, designed to help beginners navigate everyday limitations and approach cooking with greater confidence.</p>
          </div>
          <div className="mt-24 grid gap-10 md:grid-cols-2">
            <div>
              <Label>Reflection</Label>
              <h3 className="mt-4 font-serif text-4xl leading-tight">Supporting beginners beyond the recipe.</h3>
            </div>
            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground md:pt-8">
              <p>Revisiting KitchIN helped me realize that improving an interface goes beyond visual consistency. A more meaningful improvement comes from understanding where users struggle and providing support at those moments.</p>
              <p>Rather than simply presenting recipes, I wanted to explore how design could help beginners make decisions throughout the cooking process.</p>
              <p>If I continued developing KitchIN, I would expand the ingredient substitution logic and test the guided cooking experience with beginner cooks in real kitchen environments.</p>
            </div>
          </div>
          <CaseFooter meta="KitchIN · Interaction + UX Design · Spring 2025" prev={{ to: "/work/betweenspaces", title: "BetweenSpaces" }} next={null} />
        </div>
      </section>
    </div>
  );
}
