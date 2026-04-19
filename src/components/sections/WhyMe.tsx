"use client";

import { motion } from "framer-motion";
import { 
  Code2, 
  Layers, 
  Cloud, 
  Zap, 
  TrendingUp, 
  LineChart,
  Target
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { staggerContainer, fadeIn } from "@/lib/motion";
import { useReducedMotion } from "@/lib/hooks";

const VALUE_PROPS = [
  {
    title: "Full-Stack Execution",
    description: "Frontend to backend to deployment, built and shipped by one focused engineer.",
    icon: Code2,
  },
  {
    title: "Scalable Architecture",
    description: "Systems designed to grow — modular, maintainable, and production-ready from day one.",
    icon: Layers,
  },
  {
    title: "Cloud-Native Deployment",
    description: "AWS infrastructure, CI/CD pipelines, and deployment workflows handled with confidence.",
    icon: Cloud,
  },
  {
    title: "Performance-First",
    description: "Core Web Vitals, lazy loading, code splitting, and image optimization built in by default.",
    icon: Zap,
  },
  {
    title: "SEO & Growth-Aware",
    description: "Technical SEO, structured data, and performance optimizations that support real business growth.",
    icon: TrendingUp,
  },
  {
    title: "Marketing-Integrated Thinking",
    description: "A developer who understands funnels, conversion, and what it actually takes to grow a product online.",
    icon: LineChart,
  },
];

export function WhyMe() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-16 md:py-32 bg-surface/30">
      <div className="max-w-[1280px] w-full mx-auto px-6 md:px-8 lg:px-12">
        <SectionHeading 
          title="End-to-end ownership. From code to conversion." 
          icon={<Target className="w-6 h-6" />}
        />

        <motion.div
          variants={staggerContainer}
          initial={shouldReduceMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {VALUE_PROPS.map((prop, idx) => (
            <motion.div key={idx} variants={fadeIn}>
              <GlassCard className="h-full flex flex-col items-start gap-4 hoverEffect group">
                <div className="p-3 bg-surface-elevated rounded-lg border border-border-default group-hover:border-accent/40 group-hover:bg-accent/5 transition-colors">
                  <prop.icon className="w-6 h-6 text-accent" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-semibold text-text-primary">
                  {prop.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {prop.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
