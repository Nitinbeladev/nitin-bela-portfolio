"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Magnetic } from "@/components/ui/Magnetic";

const TECH_BADGES = [
  { name: "React", delay: 0 },
  { name: "Node.js", delay: 0.2 },
  { name: "AWS", delay: 0.4 },
  { name: "Next.js", delay: 0.6 },
];

export function Hero() {
  const nameRef = useRef<HTMLHeadingElement>(null);
  const shouldReduceMotion = useReducedMotion();
  
  // Parallax scroll effects
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 500], [0, 150]);
  const yImage = useTransform(scrollY, [0, 500], [0, -50]);
  const opacityHero = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    if (shouldReduceMotion || !nameRef.current) return;

    const chars = nameRef.current.querySelectorAll(".char");
    
    // Deeper, silkier GSAP animation
    gsap.fromTo(chars, 
      { y: 150, opacity: 0, rotateX: -90, scale: 0.8 }, 
      { 
        y: 0, 
        opacity: 1, 
        rotateX: 0,
        scale: 1,
        stagger: 0.05, 
        duration: 1.2, 
        ease: "expo.out", 
        delay: 0.2 
      }
    );
  }, [shouldReduceMotion]);

  return (
    <section id="home" className="min-h-screen flex items-center pt-24 pb-12 relative overflow-hidden">
      {/* Background Floating Orbs */}
      <motion.div 
        className="absolute top-20 right-[10%] w-[500px] h-[500px] rounded-full bg-accent/20 blur-[120px] pointer-events-none -z-10"
        animate={{ x: [0, 30, 0], y: [0, -40, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      <motion.div 
        className="absolute bottom-10 left-[5%] w-[400px] h-[400px] rounded-full bg-accent-alt/10 blur-[100px] pointer-events-none -z-10"
        animate={{ x: [0, -30, 0], y: [0, 40, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear", delay: 2 }}
      />

      <motion.div 
        className="max-w-[1280px] w-full mx-auto px-6 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-12 lg:gap-20 items-center z-10"
        style={shouldReduceMotion ? {} : { opacity: opacityHero }}
      >
        
        {/* Left Col: Text Content */}
        <motion.div 
          className="flex flex-col items-start"
          style={shouldReduceMotion ? {} : { y: yText }}
        >
          
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2 mb-8 bg-surface-elevated/50 px-4 py-2 rounded-full border border-white/10 text-text-primary font-medium text-sm tracking-wide shadow-lg backdrop-blur-md"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
            </span>
            Available for freelance & consulting
          </motion.div>

          {/* GSAP 3D Reveal */}
          <div className="perspective-[1000px] mb-4">
            <h1 
              ref={nameRef}
              className="font-clash font-semibold text-6xl md:text-7xl lg:text-[100px] leading-[0.9] tracking-tight flex flex-wrap overflow-hidden pb-4"
            >
              {"Nitin".split("").map((char, index) => (
                <span key={`n-${index}`} className="char inline-block">{char}</span>
              ))}
              <span className="char inline-block">&nbsp;</span>
              {"Bela".split("").map((char, index) => (
                <span key={`b-${index}`} className="char inline-block premium-gradient-text">{char}</span>
              ))}
            </h1>
          </div>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-2xl md:text-3xl font-medium text-text-primary mb-6">
              Web Developer Consultant
            </h2>
            
            <p className="text-text-secondary text-lg md:text-xl leading-relaxed mb-10 max-w-[600px] text-balance">
              I build scalable full-stack web applications, performance-optimized user experiences, and growth-focused digital solutions — combining engineering precision with marketing-aware product thinking.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-16">
              <Magnetic strength={0.3}>
                <Button size="lg" asChild>
                   <a href="#projects">View Projects</a>
                </Button>
              </Magnetic>
              <Magnetic strength={0.3}>
                <Button size="lg" variant="outline" asChild>
                   <a href="#contact">Get in Touch</a>
                </Button>
              </Magnetic>
            </div>

            {/* Tech Badges */}
            <div className="flex flex-wrap gap-4">
              {TECH_BADGES.map((tech) => (
                <motion.div
                  key={tech.name}
                  animate={shouldReduceMotion ? undefined : {
                    y: [-3, 3, -3],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 4,
                    ease: "easeInOut",
                    delay: tech.delay,
                  }}
                >
                  <GlassCard hoverEffect className="px-5 py-2.5 rounded-full !p-0 flex items-center justify-center">
                    <span className="text-sm font-medium text-text-primary px-5 py-2.5 opacity-90 tracking-wide">
                      {tech.name}
                    </span>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right Col: Image Area */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9, rotateY: 15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={shouldReduceMotion ? {} : { y: yImage }}
          className="relative w-full aspect-[4/5] max-w-[500px] mx-auto lg:ml-auto group perspective-[1000px]"
        >
          {/* Subtle Glow */}
          <div className="absolute inset-0 bg-accent/30 blur-[100px] rounded-full transition-all duration-700 group-hover:bg-accent/40 group-hover:scale-110" />
          
          <div className="absolute inset-0 rounded-[32px] bg-gradient-to-b from-surface-elevated to-surface border border-white/10 overflow-hidden flex items-center justify-center z-10 shadow-2xl transition-transform duration-500 group-hover:rotate-1 group-hover:scale-[1.02]">
            
            {/* Noise overlay */}
            <div 
              className="absolute inset-0 opacity-[0.05] z-30 pointer-events-none mix-blend-overlay" 
              style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
            />

            {/* Actual headshot — sits behind the 3D canvas */}
            <Image
              src="/nitin.png"
              alt="Nitin Bela — Web Developer Consultant"
              fill
              priority
              className="object-cover object-top z-10"
              sizes="(max-width: 1024px) 100vw, 500px"
            />

            {/* Bottom gradient: fades white photo bg into the dark card */}
            <div className="absolute bottom-0 left-0 right-0 h-1/3 z-20 pointer-events-none"
              style={{ background: "linear-gradient(to top, var(--color-surface-elevated) 0%, transparent 100%)" }}
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator overlay */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-[10px] uppercase tracking-widest text-text-muted font-bold">Scroll</span>
        <motion.div 
          animate={{ y: [0, 10, 0], opacity: [0.2, 1, 0.2] }} 
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-[2px] h-12 bg-gradient-to-b from-accent to-transparent rounded-full"
        />
      </motion.div>
    </section>
  );
}
