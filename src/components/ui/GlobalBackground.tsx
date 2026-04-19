"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/hooks";
import { useTheme } from "@/lib/theme";

export function GlobalBackground() {
  const shouldReduceMotion = useReducedMotion();
  const { theme } = useTheme();
  const isLight = theme === "light";
  
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      {/* Base Mesh Radial Gradient — adapts per theme */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-700"
        style={{
          opacity: isLight ? 0.5 : 0.6,
          backgroundImage: isLight
            ? `radial-gradient(circle at 15% 50%, rgba(79,82,217,0.08), transparent 30%),
               radial-gradient(circle at 85% 30%, rgba(8,145,178,0.06), transparent 30%)`
            : `radial-gradient(circle at 15% 50%, rgba(99,102,241,0.15), transparent 25%),
               radial-gradient(circle at 85% 30%, rgba(6,182,212,0.06), transparent 25%)`,
          backgroundSize: "100vw 100vh"
        }}
      />
      
      {/* Animated Grid / Dot Matrix — switches pattern in light mode */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 transition-all duration-700"
        style={isLight ? {
          // Light mode: subtle dot matrix
          backgroundImage: `radial-gradient(circle, rgba(0,0,0,0.08) 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
          opacity: 0.8,
          maskImage: "radial-gradient(circle at center, black 40%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(circle at center, black 40%, transparent 100%)",
          animation: (mounted && !shouldReduceMotion) ? "dot-pan 45s linear infinite" : "none"
        } : {
          // Dark mode: drifting grid lines
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
          opacity: 1,
          maskImage: "radial-gradient(circle at center, black 40%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(circle at center, black 40%, transparent 100%)",
          animation: (mounted && !shouldReduceMotion) ? "grid-pan 45s linear infinite" : "none"
        }}
      />
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes grid-pan {
          0% { background-position: 0 0; }
          100% { background-position: 50px 50px; }
        }
        @keyframes dot-pan {
          0% { background-position: 0 0; }
          100% { background-position: 28px 28px; }
        }
      `}} />
    </>
  );
}
