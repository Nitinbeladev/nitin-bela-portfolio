"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const STAGES = [
  {
    q: "Who is actually buying?",
    name: "Research",
    metric: { label: "Audience defined", from: "2.4M", to: "180K", note: "broad → qualified" },
    bars: [9, 8, 8, 7, 6, 5, 4, 4],
    learn: ["Buyer personas & intent", "Competitor research in Meta Ad Library", "Keyword intent with Keyword Planner"],
  },
  {
    q: "Where do they scroll?",
    name: "Target",
    metric: { label: "CPM", from: "₹168", to: "₹92", note: "cheaper reach" },
    bars: [8, 9, 7, 7, 6, 5, 5, 4],
    learn: ["Interests, lookalikes & custom audiences", "Search match types & negatives", "Placement & device choices"],
  },
  {
    q: "Why would they stop?",
    name: "Creative",
    metric: { label: "CTR", from: "0.9%", to: "2.8%", note: "hooks that land" },
    bars: [3, 4, 4, 5, 6, 7, 8, 9],
    learn: ["Hooks in the first 3 seconds", "Copy frameworks: AIDA, PAS", "Static, carousel, Reels & UGC"],
  },
  {
    q: "Does the page close the deal?",
    name: "Convert",
    metric: { label: "Conversion rate", from: "2.1%", to: "7.4%", note: "better landing pages" },
    bars: [2, 3, 3, 4, 5, 6, 7, 8],
    learn: ["Landing pages & lead forms", "Offers that make the click worth it", "Pixel, CAPI & GA4 conversion tracking"],
  },
  {
    q: "What's leaking money?",
    name: "Optimise",
    metric: { label: "Cost per lead", from: "₹310", to: "₹148", note: "cut what doesn't work" },
    bars: [9, 8, 7, 6, 5, 5, 4, 3],
    learn: ["Reading Ads Manager & Google Ads reports", "A/B tests that give clear answers", "Bid strategies & killing losers"],
  },
  {
    q: "What do we double?",
    name: "Scale",
    metric: { label: "ROAS", from: "1.6×", to: "4.1×", note: "profitable growth" },
    bars: [2, 3, 4, 4, 5, 6, 8, 9],
    learn: ["Vertical & horizontal scaling", "Retargeting & lookalike expansion", "Budget rules that protect profit"],
  },
];

export function Funnel() {
  const [active, setActive] = useState(0);
  const s = STAGES[active];

  return (
    <section id="funnel" className="bg-ink px-5 py-24 text-white md:py-32">
      <div className="mx-auto max-w-[1180px]">
        <div className="mx-auto mb-14 max-w-[820px] text-center md:mb-20">
          <p className="eyebrow mb-5 !text-white/50">How I think about ads</p>
          <h2 className="section-title text-[40px] sm:text-6xl md:text-[68px]">
            Performance marketing, <span className="text-white/40">end to end.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[640px] text-lg text-white/70 md:text-xl">
            Every campaign answers six questions. Students learn each one inside a live ad account, so the
            theory turns into a skill.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          {/* Funnel */}
          <div className="flex flex-col items-center gap-2" role="tablist" aria-label="Funnel stages">
            {STAGES.map((st, i) => {
              const width = 100 - i * 9;
              const on = i === active;
              return (
                <button
                  key={st.name}
                  role="tab"
                  aria-selected={on}
                  aria-controls="funnel-panel"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  style={{ width: `${width}%` }}
                  className={cn(
                    "group flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-300 md:px-5 md:py-4",
                    on
                      ? "border-blue bg-blue text-white shadow-[0_8px_30px_-6px_rgba(47,91,255,0.6)]"
                      : "border-white/10 bg-white/[0.04] text-white/80 hover:border-white/30 hover:bg-white/[0.08]",
                  )}
                >
                  <span className="flex min-w-0 items-baseline gap-3">
                    <span className="font-mono text-xs opacity-60">0{i + 1}</span>
                    <span className="truncate font-display text-[15px] font-semibold md:text-lg">{st.name}</span>
                  </span>
                  <span className="hidden truncate text-sm opacity-70 sm:inline">“{st.q}”</span>
                </button>
              );
            })}
            <p className="mt-3 font-hand text-2xl text-lime">every stage has a leak. we find it.</p>
          </div>

          {/* Demo dashboard */}
          <div
            id="funnel-panel"
            role="tabpanel"
            className="relative rounded-[28px] border border-white/10 bg-white p-6 text-ink md:p-8"
          >
            <div className="flex items-center justify-between">
              <span className="eyebrow">Demo account · sample numbers</span>
              <span className="flex items-center gap-1.5 text-xs font-medium text-google">
                <span className="size-2 animate-pulse rounded-full bg-google" /> Live lesson
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="mt-6 font-display text-3xl font-bold tracking-tight md:text-4xl">
                  0{active + 1} · {s.name}
                </h3>
                <p className="mt-1 text-lg text-muted">“{s.q}”</p>

                <div className="mt-6 flex flex-wrap items-end gap-x-5 gap-y-2 rounded-2xl bg-paper p-5">
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wider text-muted">{s.metric.label}</div>
                    <div className="mt-1 flex items-baseline gap-2 font-display font-bold tracking-tight">
                      <span className="text-2xl text-faint line-through decoration-2">{s.metric.from}</span>
                      <span className="text-5xl">{s.metric.to}</span>
                    </div>
                  </div>
                  <div className="ml-auto flex h-14 items-end gap-1" aria-hidden>
                    {s.bars.map((b, i) => (
                      <motion.span
                        key={i}
                        initial={{ height: 4 }}
                        animate={{ height: b * 6 }}
                        transition={{ delay: i * 0.03, type: "spring", stiffness: 200, damping: 20 }}
                        className={cn("w-3 rounded-sm", i === s.bars.length - 1 ? "bg-blue" : "bg-faint")}
                      />
                    ))}
                  </div>
                  <div className="w-full text-sm text-google">↗ {s.metric.note}</div>
                </div>

                <div className="mt-6">
                  <div className="text-sm font-semibold">What you&apos;ll practise</div>
                  <ul className="mt-3 space-y-2.5">
                    {s.learn.map((l) => (
                      <li key={l} className="flex items-start gap-2.5 text-[15px] text-ink-soft">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-ink text-white">
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                        {l}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

