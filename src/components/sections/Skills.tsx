"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillCard } from "@/components/ui/SkillCard";
import { cn } from "@/lib/utils";

const TABS = ["Frontend", "Backend", "Databases", "Cloud & DevOps", "Growth & Marketing"];

const SKILLS_DATA: Record<string, { name: string; level: number; icon?: React.ReactNode }[]> = {
  Frontend: [
    { name: "HTML5", level: 5 },
    { name: "CSS3 / Tailwind", level: 5 },
    { name: "JavaScript", level: 5 },
    { name: "TypeScript", level: 4 },
    { name: "React.js", level: 5 },
    { name: "Next.js", level: 4 },
  ],
  Backend: [
    { name: "Node.js", level: 4 },
    { name: "Express.js", level: 4 },
    { name: "RESTful APIs", level: 5 },
    { name: "JWT Auth", level: 4 },
    { name: "RBAC", level: 4 },
  ],
  Databases: [
    { name: "MongoDB", level: 4 },
    { name: "SQL", level: 4 },
    { name: "PostgreSQL", level: 3 },
  ],
  "Cloud & DevOps": [
    { name: "AWS EC2", level: 3 },
    { name: "Elastic Beanstalk", level: 3 },
    { name: "AWS Amplify", level: 4 },
    { name: "CI / CD", level: 3 },
    { name: "Domain & DNS", level: 5 },
  ],
  "Growth & Marketing": [
    { name: "SEO Optimization", level: 5 },
    { name: "Web Vitals", level: 5 },
    { name: "Google Ads", level: 4 },
    { name: "Meta Ads", level: 4 },
    { name: "Product Analytics", level: 4 },
  ],
};

export function Skills() {
  const [activeTab, setActiveTab] = useState(TABS[0]);

  return (
    <section id="skills" className="py-20 md:py-32 relative">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface-elevated/20 to-transparent pointer-events-none" />
      
      <div className="max-w-[1280px] w-full mx-auto px-6 md:px-8 lg:px-12 relative z-10">
        <SectionHeading 
          title="Technical Arsenal" 
          subtitle="A comprehensive toolkit spanning the complete product lifecycle." 
          icon={<Cpu className="w-6 h-6" />}
        />

        <div className="flex flex-col gap-10 md:gap-14">
          
          {/* Tabs Navigation */}
          <div 
            role="tablist" 
            aria-label="Skill categories"
            className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide -mx-6 px-6 md:mx-0 md:px-0"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.replace(/\s+/g, '-')}`}
                  id={`tab-${tab.replace(/\s+/g, '-')}`}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "relative px-6 py-3 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors outline-none",
                    isActive ? "text-white" : "text-text-secondary hover:text-white"
                  )}
                >
                  {/* Subtle border outline for active state */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabOutline"
                      className="absolute inset-0 border border-accent/40 rounded-xl bg-accent/5 backdrop-blur-sm"
                      transition={{ type: "spring", stiffness: 400, damping: 35 }}
                    />
                  )}
                  {/* Glowing line at bottom */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabBottomLine"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-[2px] bg-accent blur-[1px]"
                      transition={{ type: "spring", stiffness: 400, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content Panels */}
          <div className="min-h-[350px] relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                role="tabpanel"
                id={`panel-${activeTab.replace(/\s+/g, '-')}`}
                aria-labelledby={`tab-${activeTab.replace(/\s+/g, '-')}`}
                initial={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 1.02, filter: "blur(4px)" }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-5"
              >
                {SKILLS_DATA[activeTab].map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 + 0.1, duration: 0.5, ease: "easeOut" }}
                    className="h-full"
                  >
                    <SkillCard 
                       name={skill.name} 
                       level={skill.level} 
                       icon={skill.icon}
                       className="h-full aspect-square md:aspect-auto sm:h-40" 
                    />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
