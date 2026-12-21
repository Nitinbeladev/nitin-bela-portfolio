import { SectionHead } from "./SectionHead";
import { Reveal } from "./Reveal";

const STEPS = [
  {
    n: "01",
    title: "Understand the why",
    body: "Short, clear concepts first. How auctions, algorithms and buyers actually behave, so nothing feels like magic buttons.",
    visual: <ConceptVisual />,
  },
  {
    n: "02",
    title: "Build it with your hands",
    body: "Set up campaigns, audiences, pixels and reports yourself inside Ads Manager, Google Ads and GA4.",
    visual: <BuildVisual />,
  },
  {
    n: "03",
    title: "Run a real campaign",
    body: "Launch for a real or practice business, read the numbers each day and fix what's leaking.",
    visual: <LaunchVisual />,
  },
  {
    n: "04",
    title: "Leave with proof",
    body: "Finish with a case study and a portfolio you can show to an employer, a client or your own business.",
    visual: <ProofVisual />,
  },
];

export function Method() {
  return (
    <section id="method" className="px-5 py-24 md:py-32">
      <SectionHead
        eyebrow="How I train"
        title={
          <>
            Less theory. <span className="text-muted">More campaigns.</span>
          </>
        }
        sub="I've trained students in a classroom every week for 4+ years. This is the format that turns them into people who can run ads, not just talk about them."
      />

      <div className="mx-auto grid max-w-[1180px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.06} className="card flex flex-col p-6">
            <div className="grid h-36 place-items-center rounded-2xl bg-paper">{s.visual}</div>
            <span className="mt-6 font-mono text-xs text-muted">{s.n}</span>
            <h3 className="mt-1 font-display text-2xl font-bold tracking-tight">{s.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{s.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ConceptVisual() {
  return (
    <div aria-hidden className="flex items-center gap-2 font-display text-sm font-bold">
      <span className="pill px-3 py-1">Click</span>
      <span className="text-muted">→</span>
      <span className="pill px-3 py-1">Lead</span>
      <span className="text-muted">→</span>
      <span className="pill bg-lime px-3 py-1">₹</span>
    </div>
  );
}

function BuildVisual() {
  return (
    <div aria-hidden className="w-40 space-y-1.5">
      {["Campaign", "Ad set", "Ad"].map((t, i) => (
        <div
          key={t}
          style={{ marginLeft: i * 14 }}
          className="rounded-lg border-2 border-ink bg-card px-2.5 py-1 text-xs font-semibold shadow-[0_2px_0_0_var(--color-ink)]"
        >
          {t}
        </div>
      ))}
    </div>
  );
}

function LaunchVisual() {
  return (
    <div aria-hidden className="flex flex-col items-center gap-2">
      <div className="flex gap-1.5">
        {["10%", "50%", "100%"].map((t, i) => (
          <span
            key={t}
            className={`rounded-full px-2.5 py-1 text-xs font-bold ${i === 2 ? "bg-blue text-white" : "border border-line bg-card"}`}
          >
            {t}
          </span>
        ))}
      </div>
      <span className="text-xs text-muted">budget rollout</span>
    </div>
  );
}

function ProofVisual() {
  return (
    <div aria-hidden className="relative h-24 w-32">
      <div className="absolute left-2 top-2 h-20 w-24 rotate-[-6deg] rounded-lg border border-line bg-card" />
      <div className="absolute left-5 top-1 flex h-20 w-24 rotate-[4deg] flex-col justify-end rounded-lg border-2 border-ink bg-card p-2 shadow-[0_3px_0_0_var(--color-ink)]">
        <div className="text-[9px] font-semibold uppercase text-muted">Case study</div>
        <div className="font-display text-lg font-extrabold leading-none text-google">+3.1×</div>
      </div>
    </div>
  );
}
