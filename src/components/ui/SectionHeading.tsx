"use client";

import { motion } from "framer-motion";
import { slideUp } from "@/lib/motion";
import { useReducedMotion } from "@/lib/hooks";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
}

export function SectionHeading({ title, subtitle, icon }: SectionHeadingProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={slideUp}
      initial={shouldReduceMotion ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="mb-12 md:mb-16"
    >
      <div className="flex items-center gap-4 mb-4">
        {icon && (
          <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shadow-[0_0_15px_rgba(99,102,241,0.2)]">
            {icon}
          </div>
        )}
        <h2 className="font-clash text-4xl md:text-5xl font-medium tracking-tight">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="text-text-secondary text-lg max-w-2xl text-balance">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
