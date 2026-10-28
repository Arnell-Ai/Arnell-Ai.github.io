import { createFileRoute, Link } from "@tanstack/react-router";
import { TeaTable } from "@/components/TeaTable";
import betweenSpaces from "@/assets/betweenspaces.png.asset.json";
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
    <div className="mb-12 flex items-baseline gap-4 border-b border-border pb-4">
      <span className="text-xs tracking-[0.2em] text-muted-foreground">{n}</span>
      <h2 className="font-serif text-4xl md:text-5xl">{title}</h2>
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-sm md:px-10">
        <a href="#top" className="font-serif text-xl">Xi Ai</a>
        <nav className="flex gap-6 text-muted-foreground">
          {[["Work", "#work"], ["About", "#about"], ["Contact", "#contact"]].map(([l, h]) => (
            <a key={h} href={h} className="transition-colors hover:text-foreground">{l}</a>
          ))}
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 pt-12 md:grid-cols-[1fr_1.1fr] md:px-10 md:pt-20">
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.25em] text-muted-foreground">Portfolio · 2026</p>
            <h1 className="font-serif text-6xl leading-[0.95] md:text-8xl">
              Hi, I'm <em className="text-secondary-foreground/80">Xi Ai.</em>
            </h1>
            <p className="mt-8 max-w-sm text-lg leading-relaxed text-muted-foreground">
              I'm an Interaction Design student at ArtCenter College of Design.
            </p>
          </div>
          <TeaTable />
        </section>

        {/* Selected Work */}
        <section id="work" className="mx-auto max-w-6xl scroll-mt-8 px-6 py-24 md:px-10">
          <SectionLabel n="01" title="Selected Work" />

          <Link to="/work/betweenspaces" className="group grid gap-8 md:grid-cols-12 md:items-end">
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
          </Link>

          <div className="mt-20 grid gap-8 md:grid-cols-2">
            {["02", "03"].map((n) => (
              <div key={n} className="flex aspect-[16/10] flex-col justify-between border border-dashed border-border p-6">
                <span className="text-xs tracking-[0.2em] text-muted-foreground">{n}</span>
                <span className="font-serif text-2xl italic text-muted-foreground/70">Still steeping…</span>
              </div>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="mx-auto max-w-6xl scroll-mt-8 px-6 py-24 md:px-10">
          <SectionLabel n="02" title="About Me" />
          <div className="grid gap-12 md:grid-cols-12 md:items-center">
            <div className="md:col-span-5">
              <div className="relative">
                <div className="absolute -bottom-4 -right-4 h-full w-full bg-blush/60" />
                <img src={portrait.url} alt="Portrait of Xi Ai" className="relative aspect-[4/5] w-full object-cover" loading="lazy" />
              </div>
            </div>
            <div className="space-y-6 text-lg leading-relaxed md:col-span-6 md:col-start-7">
              <p>Outside of class, I like collecting visual references, trying out different creative tools, and turning random ideas into little experiments.</p>
              <p className="text-muted-foreground">I'm usually a quiet person, but I enjoy exploring possibilities through design.</p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-6xl scroll-mt-8 px-6 py-24 md:px-10">
          <SectionLabel n="03" title="Contact" />
          <div className="grid gap-10 md:grid-cols-2 md:items-end">
            <div>
              <h3 className="font-serif text-6xl md:text-7xl">Let's talk!</h3>
              <p className="mt-6 max-w-sm text-muted-foreground">Feel free to reach out if you'd like to connect, collaborate, or just say hi.</p>
            </div>
            <ul className="divide-y divide-border border-y border-border">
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
            </ul>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-6 py-10 text-sm text-muted-foreground md:px-10">© 2026 Xi Ai</footer>
    </div>
  );
}
