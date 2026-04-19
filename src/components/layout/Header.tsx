"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useActiveSection, useReducedMotion } from "@/lib/hooks";
import { Menu, X, Command } from "lucide-react"; 

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  
  const sectionIds = navLinks.map(link => link.href.replace('#', ''));
  const activeSection = useActiveSection(sectionIds);
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  return (
    <>
      <motion.header
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-[100] transition-all duration-500 border-b",
          isScrolled 
            ? "glass-dark py-4 shadow-[0_4px_30px_rgba(0,0,0,0.5)] border-white/10" 
            : "bg-transparent py-8 border-transparent"
        )}
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-8 lg:px-12 flex items-center justify-between">
          
          <Magnetic strength={0.15}>
            <a href="#home" className="flex items-center gap-2 group outline-none">
              <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center border border-accent/20 group-hover:bg-accent/20 transition-all shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                <Command className="w-4 h-4 text-accent" />
              </div>
              <span className="font-clash font-semibold text-xl tracking-tight text-text-primary group-hover:text-white transition-colors">
                Nitin Bela
              </span>
            </a>
          </Magnetic>

          <nav className="hidden md:flex items-center gap-1 p-1.5 rounded-full bg-surface-elevated/50 border border-white/5 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <Magnetic key={link.name} strength={0.2}>
                  <a
                    href={link.href}
                    className={cn(
                      "relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors outline-none inline-block",
                      isActive ? "text-white" : "text-text-secondary hover:text-white"
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="headerActiveBg"
                        className="absolute inset-0 bg-white/10 rounded-full border border-white/5"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </a>
                </Magnetic>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {/* CMD+K hint */}
            <button
              onClick={() => document.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true }))}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-default bg-surface-elevated/40 text-text-muted text-xs font-medium hover:border-accent/30 hover:text-accent transition-all"
              title="Open Command Menu"
            >
              <Command className="w-3 h-3" />
              <span>K</span>
            </button>
            <ThemeToggle />
            <Magnetic strength={0.3}>
              <Button size="sm" className="rounded-full px-6 shadow-lg shadow-accent/20 hover:shadow-accent/40" asChild>
                 <a href="#contact">Hire Me</a>
              </Button>
            </Magnetic>
          </div>

          <div className="flex items-center gap-4 md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 -mr-2 text-white outline-none bg-surface-elevated rounded-lg border border-white/10"
              aria-label="Toggle menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(24px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[200] bg-background/80 flex flex-col md:hidden"
          >
            <div className="flex items-center justify-between px-6 py-6 border-b border-border-default">
              <span className="font-clash font-semibold text-2xl tracking-tight text-text-primary">
                Nitin Bela
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 -mr-2 text-text-primary bg-surface-elevated rounded-lg border border-white/10"
              >
                <X size={20} />
              </button>
            </div>
            
            <nav className="flex flex-col gap-6 p-8 flex-1 overflow-y-auto">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.05 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-3xl font-clash font-semibold text-text-primary hover:text-accent transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="pt-8 mt-auto"
              >
                <Button className="w-full text-lg h-14 rounded-xl" asChild onClick={() => setMobileMenuOpen(false)}>
                  <a href="#contact">Compile Your Next Project</a>
                </Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
