import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal, useScrollSpy } from "@/components/case-study/motion";
import { useEffect, useState } from "react";
import betweenSpaces from "@/assets/betweenspaces-v2.png.asset.json";
import kitchinPromo from "@/assets/ki/promo.png.asset.json";
import portrait from "@/assets/xi-portrait.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Xi Ai — Interaction Design Portfolio" },
      { name: "description", content: "Xi Ai is an Interaction Design student at ArtCenter College of Design." },
      { property: "og:title", content: "Xi Ai — Interaction Design Portfolio" },
      { property: "og:description", content: "Interaction Design student at ArtCenter College of Design." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function SectionLabel({ n, title }: { n: string; title: string }) {
  return (
    <Reveal className="mb-12 flex items-baseline gap-4 border-b border-border pb-4">
      <span className="text-xs tracking-[0.2em] text-muted-foreground">{n}</span>
      <h2 className="font-serif text-4xl md:text-5xl">{title}</h2>
    </Reveal>
  );
}

const NAV_IDS = ["top", "work", "about", "contact"];
function SiteHeader() {
  const { active } = useScrollSpy(NAV_IDS);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 12);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`sticky top-0 z-50 transition-all duration-500 ${scrolled ? "border-b border-border bg-background/85 backdrop-blur-md" : "border-b border-transparent bg-background"}`}>
      <div className={`mx-auto flex max-w-6xl items-center justify-between px-6 text-sm transition-all duration-500 md:px-10 ${scrolled ? "py-4" : "py-6"}`}>
        <a href="#top" className="font-serif text-xl transition-opacity hover:opacity-70">Xi Ai</a>
        <nav className="flex gap-6">
          {[["Work", "work"], ["About", "about"], ["Contact", "contact"]].map(([l, id]) => (
            <a key={id} href={`#${id}`} className={`group relative pb-1 transition-colors ${active === id ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {l}
              <span className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-foreground transition-transform duration-500 ${active === id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function HeroOrnament() {
  return (
    <div aria-hidden className="pointer-events-none relative hidden h-[420px] md:block">
      <div className="absolute right-1 top-0 h-full w-px bg-border">
        <span className="hero-travel absolute -left-[3px] top-0 h-1.5 w-1.5 rounded-full bg-secondary-foreground/60" />
      </div>
      <div className="hero-drift-a absolute right-14 top-8 h-56 w-56 rounded-full bg-blush/45 blur-2xl" />
      <div className="hero-drift-b absolute right-0 bottom-14 h-40 w-40 rounded-full bg-sage/50 blur-2xl" />
      <div className="hero-breathe absolute right-36 bottom-28 h-20 w-20 rounded-full bg-stone/70 blur-xl" />
      <div className="hero-spin absolute right-6 top-20 h-52 w-52 rounded-full border border-dashed border-border" />
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section id="top" className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-28 pt-16 md:px-10 md:pt-28">
          <div className="grid gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
          <Reveal><p className="mb-6 text-xs uppercase tracking-[0.25em] text-muted-foreground">Portfolio · 2026</p></Reveal>
          <Reveal delay={120}>
          <h1 className="max-w-4xl font-serif text-6xl leading-[0.95] md:text-8xl">
            Hi, I'm <em className="text-secondary-foreground/80">Xi Ai.</em>
          </h1></Reveal>
          <Reveal delay={260}><p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
            I'm an Interaction Design student at ArtCenter College of Design.
          </p></Reveal>
          <Reveal delay={380}>
            <a href="#work" className="group mt-12 inline-flex items-center gap-2 border-b border-foreground pb-1 text-sm">
              See my work <span className="transition-transform group-hover:translate-y-0.5">↓</span>
            </a>
          </Reveal>
            </div>
            <div className="md:col-span-5"><HeroOrnament /></div>
          </div>
        </section>

        {/* Selected Work */}
        <section id="work" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24 md:px-10">
          <SectionLabel n="01" title="Selected Work" />

          <Reveal><Link to="/work/betweenspaces" className="group grid gap-8 md:grid-cols-12 md:items-end">
            <div className="overflow-hidden md:col-span-8">
              <img
                src={betweenSpaces.url}
                alt="BetweenSpaces app shown on two phones on a sunlit desk"
                className="aspect-[16/10] w-full object-cover object-[70%_center] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <div className="md:col-span-4 md:pb-2">
              <p className="text-xs tracking-[0.2em] text-muted-foreground">01 — Spring 2026</p>
              <h3 className="mt-3 font-serif text-5xl leading-none">BetweenSpaces</h3>
              <p className="mt-4 text-muted-foreground">Making small spaces work for everyday life.</p>
              <p className="mt-6 text-sm">Interaction + UX Design</p>
              <span className="mt-8 inline-flex items-center gap-2 border-b border-foreground pb-1 text-sm">
                View case study <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </div>
          </Link></Reveal>

          <div className="mt-20 grid gap-8 md:grid-cols-2">
            <Reveal><Link to="/work/kitchin" className="group flex flex-col">
              <div className="overflow-hidden">
                <img
                  src={kitchinPromo.url}
                  alt="KitchIN app showing a creamy tomato pasta recipe on a phone in a warm kitchen"
                  className="aspect-[16/10] w-full object-cover object-[88%_center] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
              <p className="mt-6 text-xs tracking-[0.2em] text-muted-foreground">02 — Spring 2025</p>
              <h3 className="mt-2 font-serif text-4xl leading-none">KitchIN</h3>
              <p className="mt-3 text-muted-foreground">A little guidance. A more confident cook.</p>
              <span className="mt-5 inline-flex w-fit items-center gap-2 border-b border-foreground pb-1 text-sm">
                View case study <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link></Reveal>
            {["03"].map((n, i) => (
              <Reveal key={n} delay={150 + i * 150}><div className="flex aspect-[16/10] flex-col justify-between border border-dashed border-border p-6">
                <span className="text-xs tracking-[0.2em] text-muted-foreground">{n}</span>
                <span className="font-serif text-2xl italic text-muted-foreground/70">Still steeping…</span>
              </div></Reveal>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24 md:px-10">
          <SectionLabel n="02" title="About Me" />
          <div className="grid gap-12 md:grid-cols-12 md:items-center">
            <Reveal from="left" className="md:col-span-5">
              <div className="group relative">
                <div className="absolute -bottom-4 -right-4 h-full w-full bg-blush/60 transition-transform duration-700 group-hover:translate-x-2 group-hover:translate-y-2" />
                <img src={portrait.url} alt="Portrait of Xi Ai" className="relative aspect-[4/5] w-full object-cover" loading="lazy" />
              </div>
            </Reveal>
            <Reveal from="right" delay={150} className="space-y-6 text-lg leading-relaxed md:col-span-6 md:col-start-7">
              <p>Outside of class, I like collecting visual references, trying out different creative tools, and turning random ideas into little experiments.</p>
              <p className="text-muted-foreground">I'm usually a quiet person, but I enjoy exploring possibilities through design.</p>
            </Reveal>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24 md:px-10">
          <SectionLabel n="03" title="Contact" />
          <div className="grid gap-10 md:grid-cols-2 md:items-end">
            <Reveal>
              <h3 className="font-serif text-6xl md:text-7xl">Let's talk!</h3>
              <p className="mt-6 max-w-sm text-muted-foreground">Feel free to reach out if you'd like to connect, collaborate, or just say hi.</p>
            </Reveal>
            <Reveal delay={150}><ul className="divide-y divide-border border-y border-border">
              {[
                ["Email", "xai1@inside.artcenter.edu", "mailto:xai1@inside.artcenter.edu", false],
                ["LinkedIn", "in/anell1", "https://www.linkedin.com/in/anell1", true],
                ["GitHub", "Arnell-Ai", "https://github.com/Arnell-Ai", true],
              ].map(([l, v, h, ext]) => (
                <li key={l as string}>
                  <a
                    href={h as string}
                    {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center justify-between py-4 transition-colors hover:text-secondary-foreground"
                  >
                    <span className="text-sm text-muted-foreground">{l}</span>
                    <span className="flex items-center gap-3">
                      {v}
                      <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul></Reveal>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-6 py-10 text-sm text-muted-foreground md:px-10">© 2026 Xi Ai</footer>
    </div>
  );
}
