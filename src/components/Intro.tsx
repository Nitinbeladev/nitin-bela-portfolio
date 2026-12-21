"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

type Part = string | { chip: string; cls: string };

const LINES: Part[][] = [
  ["I ", { chip: "teach", cls: "bg-blue text-white" }, " the strategy,"],
  [{ chip: "run", cls: "bg-pink text-white" }, " the campaigns,"],
  ["and show people how to turn"],
  ["ad spend into ", { chip: "customers.", cls: "border-[3px] border-current" }],
];

const STATS = [
  { value: "4+", label: "years training marketers & developers" },
  { value: "5+", label: "years hands-on in digital marketing" },
  { value: "Meta", label: "Certified Digital Marketing Associate" },
  { value: "2", label: "tracks: Marketing and MERN stack" },
];

export function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });

  return (
    <section id="about" className="px-5 pb-12 pt-24 md:pb-16 md:pt-36">
      <div ref={ref} className="mx-auto max-w-[1000px] text-center">
        <p className="mx-auto mb-8 max-w-[760px] font-display text-2xl font-semibold tracking-tight text-muted md:text-[34px] md:leading-[1.15]">
          Senior Digital Marketing Trainer at{" "}
          <span className="pill align-middle text-base md:text-lg">Brillica Services</span>, previously growing
          brands at <span className="pill align-middle text-base md:text-lg">adahbespoke</span>.
        </p>

        <h2 className="section-title text-[40px] sm:text-6xl md:text-7xl">
          {LINES.map((parts, idx) => (
            <Line key={idx} parts={parts} idx={idx} total={LINES.length} progress={scrollYProgress} />
          ))}
        </h2>
      </div>

      <div className="mx-auto mt-20 grid max-w-[1100px] grid-cols-2 gap-3 md:mt-28 md:grid-cols-4 md:gap-4">
        {STATS.map((s) => (
          <div key={s.label} className="card p-6 text-left md:p-7">
            <div className="font-display text-4xl font-bold tracking-tight md:text-5xl">{s.value}</div>
            <div className="mt-2 text-sm leading-snug text-ink-soft md:text-[15px]">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Line({
  parts,
  idx,
  total,
  progress,
}: {
  parts: Part[];
  idx: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = idx / total;
  const end = (idx + 0.8) / total;
  const color = useTransform(progress, [start, end], ["#cfcfc8", "#121212"]);
  const chipOpacity = useTransform(progress, [start, end], [0.35, 1]);

  return (
    <motion.span style={{ color }} className="block pb-1">
      {parts.map((p, i) =>
        typeof p === "string" ? (
          <span key={i}>{p}</span>
        ) : (
          <motion.span key={i} style={{ opacity: chipOpacity }} className={`word-chip ${p.cls}`}>
            {p.chip}
          </motion.span>
        ),
      )}
    </motion.span>
  );
}
