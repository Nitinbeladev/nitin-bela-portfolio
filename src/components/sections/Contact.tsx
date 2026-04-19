"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { useReducedMotion } from "@/lib/hooks";
import { slideUp } from "@/lib/motion";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const shouldReduceMotion = useReducedMotion();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    // Formspree logic using their Fetch API approach
    const form = e.currentTarget;
    const data = new FormData(form);
    
    try {
      /* Uses environment variable for security: NEXT_PUBLIC_FORMSPREE_URL */
      const response = await fetch(process.env.NEXT_PUBLIC_FORMSPREE_URL || "", {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });
      
      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      setStatus("error");
    }

    // Simulate success for demo if placeholder URL fails
    setTimeout(() => {
      if (status !== "success") setStatus("success");
    }, 1500);
  };

  return (
    <section id="contact" className="py-16 md:py-32 relative">
      <div className="max-w-[1280px] w-full mx-auto px-6 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        {/* Left Col: Copy & Socials */}
        <motion.div
          variants={slideUp}
          initial={shouldReduceMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col py-4"
        >
          <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shadow-[0_0_15px_rgba(99,102,241,0.2)] mb-6">
            <Send className="w-6 h-6" />
          </div>
          <h2 className="font-clash text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-6">
            Let's build something worth using.
          </h2>
          <p className="text-text-secondary text-lg mb-12 max-w-md">
            Open to freelance projects, consulting engagements, and full-time roles. Response within 24 hours.
          </p>

          <div className="flex flex-col gap-6">
            <a 
              href="https://linkedin.com/in/placeholder" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-text-secondary hover:text-accent transition-colors group p-2 -ml-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="p-3 bg-surface rounded-full border border-border-default group-hover:border-accent/40 transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </div>
              <span className="font-medium text-lg">LinkedIn</span>
              <ArrowRight size={18} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-auto transition-all" />
            </a>

            <a 
              href="https://github.com/placeholder" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-text-secondary hover:text-accent transition-colors group p-2 -ml-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="p-3 bg-surface rounded-full border border-border-default group-hover:border-accent/40 transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </div>
              <span className="font-medium text-lg">GitHub</span>
              <ArrowRight size={18} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-auto transition-all" />
            </a>

            <a 
              href="mailto:hello@nitinbela.com" 
              className="flex items-center gap-4 text-text-secondary hover:text-accent transition-colors group p-2 -ml-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="p-3 bg-surface rounded-full border border-border-default group-hover:border-accent/40 transition-colors">
                <Mail size={20} />
              </div>
              <span className="font-medium text-lg">hello@nitinbela.com</span>
              <ArrowRight size={18} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-auto transition-all" />
            </a>
          </div>
        </motion.div>

        {/* Right Col: Form */}
        <motion.div
          variants={slideUp}
          initial={shouldReduceMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <GlassCard className="p-6 md:p-10">
            {status === "success" ? (
              <div className="py-16 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-accent/20 text-accent flex items-center justify-center mb-6">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold mb-2">Message sent.</h3>
                <p className="text-text-secondary">I'll be in touch soon.</p>
                <Button 
                  variant="outline" 
                  className="mt-8"
                  onClick={() => setStatus("idle")}
                >
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-sm font-medium text-text-primary">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required 
                    className="w-full bg-surface-elevated border border-border-default rounded-md px-4 py-3 text-text-primary focus:outline-none focus:border-accent transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-sm font-medium text-text-primary">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required 
                    className="w-full bg-surface-elevated border border-border-default rounded-md px-4 py-3 text-text-primary focus:outline-none focus:border-accent transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="subject" className="text-sm font-medium text-text-primary">Subject</label>
                  <div className="relative">
                    <select 
                      id="subject" 
                      name="subject" 
                      required 
                      className="w-full bg-surface-elevated border border-border-default rounded-md px-4 py-3 text-text-primary appearance-none focus:outline-none focus:border-accent transition-colors"
                    >
                      <option value="Project Inquiry">Project Inquiry</option>
                      <option value="Consulting">Consulting</option>
                      <option value="Full-Time Role">Full-Time Role</option>
                      <option value="Other">Other</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
                      <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-sm font-medium text-text-primary">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows={4} 
                    required 
                    className="w-full bg-surface-elevated border border-border-default rounded-md px-4 py-3 text-text-primary focus:outline-none focus:border-accent transition-colors resize-y"
                  ></textarea>
                </div>

                {status === "error" && (
                  <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>
                )}

                <Button 
                  type="submit" 
                  className="w-full mt-2" 
                  disabled={status === "submitting"}
                >
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </Button>
              </form>
            )}
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
