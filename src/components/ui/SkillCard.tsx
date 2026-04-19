"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { useInteractionSounds } from "@/lib/useAudio";

interface SkillCardProps {
  name: string;
  level?: number;
  className?: string;
  icon?: React.ReactNode;
}

export function SkillCard({ name, icon, className }: SkillCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const { playTick } = useInteractionSounds();

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => playTick()}
      className={cn(
        "group relative flex flex-col justify-center items-center gap-3 p-6 rounded-2xl bg-surface-elevated/40 border border-white/5 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-accent/5",
        className
      )}
    >
      {/* Animated glowing border effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              250px circle at ${mouseX}px ${mouseY}px,
              rgba(99, 102, 241, 0.4),
              transparent 80%
            )
          `,
        }}
      />
      {/* Inner Mask to hollow out the gradient to a border */}
      <div className="absolute inset-[1px] bg-surface-elevated/90 rounded-[15px] z-10 transition-colors duration-500 group-hover:bg-surface-elevated/60" />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center">
        {/* Icon / Placeholder Slot */}
        <div className="w-12 h-12 mb-4 rounded-xl bg-surface-elevated flex items-center justify-center border border-white/5 shadow-inner group-hover:scale-110 group-hover:border-accent/40 transition-all duration-300">
          {icon ? (
            icon
          ) : (
            /* <!-- REPLACE THIS SVG WITH YOUR ACTUAL TECH LOGO --> */
            <svg className="w-6 h-6 text-text-secondary group-hover:text-accent transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
              <polyline strokeLinecap="round" strokeLinejoin="round" points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
              <line strokeLinecap="round" strokeLinejoin="round" x1="12" y1="22.08" x2="12" y2="12"></line>
            </svg>
          )}
        </div>

        <span className="font-semibold text-base text-text-primary mb-1 group-hover:text-glow transition-all duration-300 text-center">
          {name}
        </span>
        <span className="text-[10px] uppercase tracking-widest text-accent font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Tag
        </span>
      </div>
    </div>
  );
}
