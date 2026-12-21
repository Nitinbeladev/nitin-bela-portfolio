"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const WORDS = ["Meta Ads", "Google Ads", "SEO", "Lead Gen", "Paid Social"];

export function Hero() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2200);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <section id="top" className="relative overflow-hidden pt-32 md:pt-36">
      <div className="mx-auto flex max-w-[1240px] flex-col items-center px-5 text-center">
        <p className="eyebrow mb-6">Performance &amp; Digital Marketing Trainer · Dehradun</p>

        <h1 className="section-title w-full text-[44px] sm:text-6xl md:text-7xl lg:text-[88px]">
          <span className="block">I teach</span>
          <span className="relative block h-[1.05em] overflow-hidden" aria-live="off">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={WORDS[i]}
                className="absolute inset-x-0 block text-blue"
                initial={{ y: "60%", opacity: 0, filter: "blur(12px)" }}
                animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                exit={{ y: "-60%", opacity: 0, filter: "blur(12px)" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                {WORDS[i]}
              </motion.span>
            </AnimatePresence>
            <span className="sr-only">Meta Ads, Google Ads, SEO and performance marketing</span>
          </span>
        </h1>

        <div className="relative mt-4 w-full max-w-[560px]">
          {/* Handwritten annotation */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[-8%] top-[44%] hidden -rotate-[8deg] text-left font-hand text-[26px] leading-[0.95] text-blue md:block lg:left-[-28%]"
          >
            Nitin Bela,
            <br />
            Meta certified &amp; caffeinated
            <svg width="140" height="46" viewBox="0 0 140 46" fill="none" className="ml-16 mt-1">
              <path
                d="M2 6c20 26 58 36 118 30"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path d="M110 27l12 9-13 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <Image
              src="/nitin-halftone.png"
              alt="Portrait of Nitin Bela"
              width={1040}
              height={1040}
              preload
              className="mx-auto h-auto w-full select-none"
            />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-paper via-paper/80 to-transparent" />
          </motion.div>

          {/* Hi chip */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: 20, rotate: 0 }}
            animate={{ opacity: 1, x: 0, rotate: -4 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 180, damping: 14 }}
            className="absolute right-[2%] top-[52%] md:right-[-6%] md:top-[34%]"
          >
            <span className="pill font-display text-lg font-bold md:text-xl">
              Hi, I&apos;m Nitin <span className="inline-block origin-[70%_70%] animate-[wave_2.4s_ease-in-out_infinite]">👋</span>
            </span>
          </motion.div>

          {/* Floating skill chips */}
          <FloatChip className="left-[4%] top-[14%] bg-meta text-white" delay={0.7}>
            Meta Ads
          </FloatChip>
          <FloatChip className="right-[10%] top-[6%] bg-lime" delay={0.85}>
            Google Ads
          </FloatChip>
          <FloatChip className="bottom-[26%] left-[0%] bg-pink text-white md:left-[-4%]" delay={1}>
            SEO
          </FloatChip>
        </div>

        <div className="relative z-10 -mt-4 flex flex-col items-center gap-5 pb-20 md:-mt-8">
          <p className="max-w-[560px] text-lg text-ink-soft md:text-xl">
            Senior Digital Marketing Trainer at Brillica. I help students, founders and teams run ads that
            actually bring customers, not just clicks.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="#contact" className="pill pill-press h-12 bg-ink px-6 text-white">
              Join the next batch
            </a>
            <a href="#teach" className="pill pill-press h-12 px-6">
              See what I teach
            </a>
          </div>
        </div>
      </div>

      <style>{`@keyframes wave{0%,60%,100%{transform:rotate(0)}10%,30%{transform:rotate(14deg)}20%{transform:rotate(-8deg)}40%{transform:rotate(-4deg)}50%{transform:rotate(10deg)}}`}</style>
    </section>
  );
}

function FloatChip({
  children,
  className,
  delay,
}: {
  children: React.ReactNode;
  className: string;
  delay: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, y: [0, -8, 0] }}
      transition={
        reduce
          ? undefined
          : { opacity: { delay, duration: 0.4 }, y: { delay, duration: 4, repeat: Infinity, ease: "easeInOut" } }
      }
      className={`pill absolute hidden px-3.5 py-1 text-sm sm:inline-flex ${className}`}
    >
      {children}
    </motion.span>
  );
}
