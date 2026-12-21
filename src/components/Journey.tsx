import { SectionHead } from "./SectionHead";
import { Reveal } from "./Reveal";

const ROLES = [
  {
    role: "Senior Digital Marketing Trainer",
    org: "Brillica Services · Dehradun",
    body: "Training students in performance marketing (Meta Ads, Google Ads), on-page, off-page, technical and local SEO, and the MERN stack, from the first line of HTML to a deployed app.",
    highlight: true,
  },
  {
    role: "Digital Marketing Specialist",
    org: "adahbespoke · Dehradun",
    body: "Ran SEO, Google Search Console, Analytics and Keyword Planner, plus WordPress & WooCommerce, Shiprocket, content and social media for an e-commerce brand.",
  },
  {
    role: "Digital Marketer",
    org: "Freelance",
    body: "Helped businesses get found and get leads with Meta Ads, Google Ads, SEO and social media, from planning the campaign to reporting the results.",
  },
];

export function Journey() {
  return (
    <section id="journey" className="px-5 py-20 md:py-24">
      <SectionHead
        eyebrow="Journey"
        title={
          <>
            From running ads <span className="text-muted">to teaching them.</span>
          </>
        }
      />

      <ol className="relative mx-auto max-w-[860px] border-l-2 border-dashed border-faint pl-8 md:pl-12">
        {ROLES.map((r, i) => (
          <li key={r.role} className="relative list-none pb-12 last:pb-0">
            <Reveal delay={i * 0.05}>
              <span
                aria-hidden
                className={`absolute -left-[41px] top-2 size-4 rounded-full border-2 border-ink md:-left-[57px] ${r.highlight ? "bg-blue" : "bg-card"}`}
              />
              <h3 className="font-display text-2xl font-bold tracking-tight md:text-3xl">{r.role}</h3>
              <div className="mt-0.5 font-medium text-ink-soft">{r.org}</div>
              <p className="mt-3 max-w-[640px] text-[15px] leading-relaxed text-ink-soft md:text-base">{r.body}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
