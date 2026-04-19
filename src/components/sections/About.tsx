"use client";

import { motion } from "framer-motion";
import { User } from "lucide-react";
import { slideUp, staggerContainer } from "@/lib/motion";
import { useReducedMotion } from "@/lib/hooks";

const STATS = [
  { value: "3+", label: "Years of experience" },
  { value: "5+", label: "Full-stack projects shipped" },
  { value: "2", label: "Domains mastered (Dev + Marketing)" },
];

export function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="py-16 md:py-32 relative">
      <div className="max-w-[1280px] w-full mx-auto px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-24">
          
          {/* Left: Pull Quote */}
          <motion.div
            variants={slideUp}
            initial={shouldReduceMotion ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shadow-[0_0_15px_rgba(99,102,241,0.2)] mb-6">
              <User className="w-6 h-6" />
            </div>
            <h2 className="font-clash text-4xl md:text-5xl leading-[1.1] font-medium tracking-tight text-balance">
              <span className="text-accent block mb-2">Where</span>
              engineering meets growth strategy.
            </h2>
          </motion.div>

          {/* Right: Copy & Stats */}
          <motion.div
            variants={staggerContainer}
            initial={shouldReduceMotion ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col gap-10"
          >
            <div className="space-y-6 text-text-secondary text-lg leading-relaxed">
              <motion.p variants={slideUp}>
                I'm a full-stack web developer and consultant with 3+ years of experience building end-to-end digital products. I work across the full development lifecycle — from frontend architecture with React and Next.js, to backend systems with Node.js and PostgreSQL, to cloud deployment on AWS.
              </motion.p>
              <motion.p variants={slideUp}>
                What sets me apart is the intersection of technical depth and business thinking. My background in digital marketing gives me an instinct for conversion, SEO, and user behavior that most developers don't have. I don't just build what you ask for — I build what your users and your business actually need.
              </motion.p>
            </div>

            {/* Stats */}
            <motion.div variants={slideUp} className="pt-8 border-t border-border-default">
              <p className="text-xs font-medium text-text-muted uppercase tracking-widest mb-6">
                Portfolio Snapshot
              </p>
              <div className="flex flex-col md:flex-row gap-6 md:gap-12">
                {STATS.map((stat, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <span className="font-clash text-3xl font-semibold text-text-primary">
                      {stat.value}
                    </span>
                    <span className="text-accent/30 text-2xl font-light">/</span>
                    <span className="text-sm text-text-secondary font-medium tracking-wide max-w-[120px] leading-tight">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
