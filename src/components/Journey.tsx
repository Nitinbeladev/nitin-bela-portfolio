import { SectionHead } from "./SectionHead";
import { Reveal } from "./Reveal";

const ROLES = [
  {
    when: "Jul 2022 — Now",
    role: "Senior Digital Marketing Trainer",
    org: "Brillica Services · Dehradun",
    body: "Training students in performance marketing (Meta Ads, Google Ads), on-page, off-page, technical and local SEO, and the MERN stack, from the first line of HTML to a deployed app.",
    current: true,
  },
  {
    when: "Jan 2021 — Jul 2021",
    role: "Digital Marketing Specialist",
    org: "adahbespoke · Dehradun",
    body: "Ran SEO, Google Search Console, Analytics and Keyword Planner, plus WordPress & WooCommerce, Shiprocket, content and social media for an e-commerce brand.",
  },
  {
    when: "Feb 2018 — Mar 2019",
    role: "Technical Support Specialist II",
    org: "Convergys · Gurugram",
    body: "Solved Windows issues for customers every day. Where I learned patience, clear explanations and calm under pressure.",
  },
  {
    when: "2011 — 2017",
    role: "B.Tech Civil Engineering · M.Tech Geo-Informatics (A+)",
    org: "Graphic Era University · Dehradun",
    body: "An engineer's way of thinking: systems, data and maps. It turns out ad accounts are just another system to read.",
  },
];

export function Journey() {
  return (
    <section id="journey" className="px-5 py-20 md:py-24">
      <SectionHead
        eyebrow="Journey"
        title={
          <>
            From civil engineering <span className="text-muted">to ad accounts.</span>
          </>
        }
      />

      <ol className="relative mx-auto max-w-[860px] border-l-2 border-dashed border-faint pl-8 md:pl-12">
        {ROLES.map((r, i) => (
          <li key={r.role} className="relative list-none pb-12 last:pb-0">
            <Reveal delay={i * 0.05}>
              <span
                aria-hidden
                className={`absolute -left-[41px] top-1.5 size-4 rounded-full border-2 border-ink md:-left-[57px] ${r.current ? "bg-blue" : "bg-card"}`}
              />
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-muted">{r.when}</span>
                {r.current && (
                  <span className="rounded-full bg-lime px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide">
                    Current
                  </span>
                )}
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight md:text-3xl">{r.role}</h3>
              <div className="mt-0.5 font-medium text-ink-soft">{r.org}</div>
              <p className="mt-3 max-w-[640px] text-[15px] leading-relaxed text-ink-soft md:text-base">{r.body}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
