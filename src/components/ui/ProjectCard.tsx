"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { hoverLift, fadeIn } from "@/lib/motion";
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
}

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
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current || shouldReduceMotion) return;
    
    const rect = ref.current.getBoundingClientRect();
    
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      variants={fadeIn}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={shouldReduceMotion ? {} : { rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`perspective-1000 ${featured ? "md:col-span-2" : ""}`}
    >
      <GlassCard
        className="h-full flex flex-col relative overflow-hidden group shadow-xl"
        hoverEffect
      >
        <div className="flex-1 z-10 flex flex-col transform-gpu" style={{ transform: "translateZ(30px)" }}>
          <p className="text-accent text-sm font-semibold mb-2 tracking-wide uppercase">
            {category}
          </p>
          <h3 className="text-2xl font-bold mb-3 text-text-primary group-hover:text-glow transition-all duration-300">
            {title}
          </h3>
          <p className="text-text-secondary mb-6 leading-relax">
            {description}
          </p>

          <ul className="mb-8 space-y-2 flex-1">
            {features.map((feature, idx) => (
              <li
                key={idx}
                className="text-text-muted text-sm flex items-start"
              >
                <span className="text-accent mr-2 mt-1 block font-bold">•</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 mb-8">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 text-[11px] uppercase tracking-wider font-semibold rounded bg-surface/50 text-text-secondary border border-border-default shadow-sm group-hover:border-accent/30 transition-colors"
                style={{ transform: "translateZ(20px)" }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-auto flex items-center gap-4" style={{ transform: "translateZ(40px)" }}>
            <Button variant="primary" size="sm" className="shadow-lg">
              Case Study
            </Button>
            <div className="relative group/btn">
              <Button
                variant="ghost"
                size="sm"
                className="opacity-50 cursor-not-allowed pointer-events-none"
                tabIndex={-1}
              >
                Source
              </Button>
            </div>
          </div>
        </div>

        {/* Deep Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </GlassCard>
    </motion.div>
  );
}
