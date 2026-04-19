"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Home, User, Code2, FolderGit2, Mail, ExternalLink } from "lucide-react";

export function CommandMenu() {
  const [open, setOpen] = useState(false);

  // Toggle the menu when ⌘K is pressed
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const navigateTo = (href: string) => {
    setOpen(false);
    window.location.href = href;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
          animate={{ opacity: 1, backdropFilter: "blur(16px)" }}
          exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[999] flex items-start justify-center pt-[15vh] px-4 bg-background/60"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl"
          >
            <Command className="w-full bg-surface-elevated border border-white/10 rounded-2xl shadow-2xl overflow-hidden glass-dark text-text-primary">
              <div className="flex items-center px-4 border-b border-white/5">
                <Search className="w-5 h-5 text-accent" />
                <Command.Input 
                  placeholder="Type a command or search..." 
                  className="flex-1 px-4 py-4 bg-transparent focus:outline-none text-text-primary placeholder:text-text-muted"
                />
              </div>

              <Command.List className="max-h-[300px] overflow-y-auto p-2 scrollbar-hide">
                <Command.Empty className="py-6 text-center text-sm text-text-muted">No results found.</Command.Empty>

                <Command.Group heading={<span className="text-xs font-semibold text-text-muted px-2 py-2 block">Navigation</span>}>
                  <Command.Item onSelect={() => navigateTo("#home")} className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-white/5 cursor-pointer aria-selected:bg-accent/10 aria-selected:text-accent transition-colors">
                    <Home className="w-4 h-4" /> Go to Home
                  </Command.Item>
                  <Command.Item onSelect={() => navigateTo("#about")} className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-white/5 cursor-pointer aria-selected:bg-accent/10 aria-selected:text-accent transition-colors">
                    <User className="w-4 h-4" /> View About
                  </Command.Item>
                  <Command.Item onSelect={() => navigateTo("#skills")} className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-white/5 cursor-pointer aria-selected:bg-accent/10 aria-selected:text-accent transition-colors">
                    <Code2 className="w-4 h-4" /> Technical Arsenal
                  </Command.Item>
                  <Command.Item onSelect={() => navigateTo("#projects")} className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-white/5 cursor-pointer aria-selected:bg-accent/10 aria-selected:text-accent transition-colors">
                    <FolderGit2 className="w-4 h-4" /> Selected Work
                  </Command.Item>
                  <Command.Item onSelect={() => navigateTo("#contact")} className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-white/5 cursor-pointer aria-selected:bg-accent/10 aria-selected:text-accent transition-colors">
                    <Mail className="w-4 h-4" /> Contact Me
                  </Command.Item>
                </Command.Group>

                <Command.Separator className="h-px bg-white/5 my-1" />

                <Command.Group heading={<span className="text-xs font-semibold text-text-muted px-2 py-2 block">Socials</span>}>
                  <Command.Item onSelect={() => window.open("https://github.com/placeholder", "_blank")} className="flex items-center justify-between px-3 py-3 rounded-lg hover:bg-white/5 cursor-pointer aria-selected:bg-accent/10 aria-selected:text-accent transition-colors">
                    <div className="flex items-center gap-3">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                      GitHub Profile
                    </div>
                    <ExternalLink className="w-3 h-3 text-text-muted" />
                  </Command.Item>
                  <Command.Item onSelect={() => window.open("https://linkedin.com/in/placeholder", "_blank")} className="flex items-center justify-between px-3 py-3 rounded-lg hover:bg-white/5 cursor-pointer aria-selected:bg-accent/10 aria-selected:text-accent transition-colors">
                    <div className="flex items-center gap-3">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                      LinkedIn Profile
                    </div>
                    <ExternalLink className="w-3 h-3 text-text-muted" />
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
