"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { fadeIn } from "@/lib/motion";
import { useReducedMotion } from "@/lib/hooks";
import { Button } from "./Button";
import { GlassCard } from "./GlassCard";

interface ProjectCardProps {
  title: string;
  category: string;
  description: string;
  features: string[];
  tags: string[];
  featured?: boolean;
  accentColor?: string;
}

// Unique browser screen content per project — styled with indigo/cyan theme
function BrowserMockup({ title, accentColor = "#6366F1" }: { title: string; accentColor?: string }) {
  const lines = [4, 7, 5, 8, 6, 3]; // fake line width pattern
  return (
    <div className="w-full h-full flex flex-col bg-[#080810] rounded-b-lg overflow-hidden">
      {/* Fake sidebar */}
      <div className="flex flex-1 overflow-hidden">
        <div className="w-14 bg-[#0d0d18] border-r border-white/5 flex flex-col items-center py-3 gap-3 shrink-0">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-7 h-7 rounded-lg bg-white/5" style={{ opacity: 1 - i * 0.15 }} />
          ))}
        </div>
        {/* Main content area */}
        <div className="flex-1 p-4 flex flex-col gap-3">
          {/* Top header bar */}
          <div className="flex items-center gap-2 mb-1">
            <div className="h-6 w-24 rounded-md" style={{ background: accentColor + "30" }} />
            <div className="h-6 w-16 rounded-md bg-white/5" />
          </div>
          {/* Fake stat cards */}
          <div className="grid grid-cols-3 gap-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="rounded-lg p-2.5 border border-white/5 bg-white/[0.03]">
                <div className="h-2 w-10 rounded-full bg-white/10 mb-2" />
                <div className="h-5 w-14 rounded-md" style={{ background: accentColor + "40" }} />
              </div>
            ))}
          </div>
          {/* Fake table rows */}
          <div className="flex-1 flex flex-col gap-1.5 mt-1">
            {lines.map((w, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-white/[0.04] shrink-0" />
                <div className="h-2.5 rounded-full bg-white/[0.06]" style={{ width: `${w * 10}%` }} />
                <div className="ml-auto h-2.5 w-10 rounded-full" style={{ background: accentColor + "25" }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function BrowserFrame({ title, isVisible, accentColor }: { title: string; isVisible: boolean; accentColor?: string }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 30, rotateX: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, rotateX: -8, scale: 1 }}
          exit={{ opacity: 0, y: 20, rotateX: 15, scale: 0.93 }}
          transition={{ type: "spring", stiffness: 200, damping: 22, mass: 0.8 }}
          className="absolute -top-[190px] left-4 right-4 h-48 z-30 pointer-events-none"
          style={{ transformStyle: "preserve-3d", perspective: "800px" }}
        >
          {/* Outer glow */}
          <div 
            className="absolute -inset-2 rounded-xl blur-xl opacity-30 pointer-events-none"
            style={{ background: `radial-gradient(circle, ${accentColor ?? "#6366F1"}44, transparent 70%)` }}
          />
          {/* Browser chrome */}
          <div className="relative w-full h-full rounded-xl border border-white/10 overflow-hidden shadow-2xl"
               style={{ boxShadow: `0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)` }}>
            {/* Title bar */}
            <div className="flex items-center gap-1.5 px-3 py-2 bg-[#111118] border-b border-white/[0.06] shrink-0">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
              <div className="flex-1 mx-3 h-4 rounded-md bg-white/5 flex items-center px-2">
                <span className="text-[7px] text-white/20 font-mono truncate">localhost:3000/{title.toLowerCase().replace(/\s+/g, "-")}</span>
              </div>
            </div>
            {/* Screen */}
            <BrowserMockup title={title} accentColor={accentColor} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Project-specific accent colors
const PROJECT_COLORS: Record<string, string> = {
  "CRM for EdTech Management": "#6366F1",
  "Movie Booking App": "#EC4899",
  "Blog Publishing Platform": "#F59E0B",
  "Learning Management System (LMS)": "#10B981",
  "Job Portal": "#06B6D4",
};

export function ProjectCard({
  title,
  category,
  description,
  features,
  tags,
  featured = false,
}: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = React.useState(false);

  const accentColor = PROJECT_COLORS[title] ?? "#6366F1";

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current || shouldReduceMotion) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      variants={fadeIn}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={shouldReduceMotion ? {} : { rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`perspective-1000 relative ${featured ? "md:col-span-2" : ""}`}
    >
      {/* Floating Browser Mockup */}
      {!shouldReduceMotion && (
        <BrowserFrame title={title} isVisible={isHovered} accentColor={accentColor} />
      )}

      <GlassCard
        className="h-full flex flex-col relative overflow-hidden group shadow-xl transition-all duration-500"
        hoverEffect
        style={{ borderColor: isHovered ? `${accentColor}30` : undefined }}
      >
        {/* Accent glow line at top */}
        <div 
          className="absolute top-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: `linear-gradient(to right, transparent, ${accentColor}, transparent)` }}
        />

        <div className="flex-1 z-10 flex flex-col transform-gpu" style={{ transform: "translateZ(30px)" }}>
          <p className="text-sm font-semibold mb-2 tracking-wide uppercase" style={{ color: accentColor }}>
            {category}
          </p>
          <h3 className="text-2xl font-bold mb-3 text-text-primary group-hover:text-glow transition-all duration-300">
            {title}
          </h3>
          <p className="text-text-secondary mb-6 leading-relaxed">
            {description}
          </p>

          <ul className="mb-8 space-y-2 flex-1">
            {features.map((feature, idx) => (
              <li key={idx} className="text-text-muted text-sm flex items-start">
                <span className="mr-2 mt-1 block font-bold" style={{ color: accentColor }}>•</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 mb-8">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 text-[11px] uppercase tracking-wider font-semibold rounded bg-surface/50 text-text-secondary border border-border-default transition-colors duration-300"
                style={{ transform: "translateZ(20px)" }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-auto flex items-center gap-4" style={{ transform: "translateZ(40px)" }}>
            <Button variant="primary" size="sm" className="shadow-lg" style={{ background: `${accentColor}cc`, borderColor: `${accentColor}50` }}>
              Case Study
            </Button>
            <Button variant="ghost" size="sm" className="opacity-40 cursor-not-allowed pointer-events-none" tabIndex={-1}>
              Source
            </Button>
          </div>
        </div>

        {/* Deep Gradient Overlay */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ background: `radial-gradient(circle at top right, ${accentColor}08, transparent 60%)` }}
        />
      </GlassCard>
    </motion.div>
  );
}
