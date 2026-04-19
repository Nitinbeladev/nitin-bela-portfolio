"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  
  // Apply a gentle spring so the bar feels organic and fluid
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="fixed top-0 left-0 bottom-0 w-1 md:w-1.5 z-[100] bg-surface pointer-events-none border-r border-border-default/50">
      <motion.div
        className="absolute top-0 left-0 w-full bg-accent origin-top shadow-[0_0_20px_rgba(99,102,241,1)]"
        style={{ 
          height: "100%", 
          scaleY 
        }}
      />
      {/* Add a glowing tip to the top of the scroll bar progress */}
      <motion.div
        className="absolute left-0 w-[200%] h-[150px] -translate-x-1/4 bg-gradient-to-b from-transparent to-accent rounded-full blur-[8px] opacity-60"
        style={{ 
          top: 0,
          scaleY,
          transformOrigin: 'top',
        }}
      />
    </div>
  );
}
