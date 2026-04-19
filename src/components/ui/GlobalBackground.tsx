"use client";

import { useReducedMotion } from "@/lib/hooks";

export function GlobalBackground() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      {/* Base Mesh Radial Gradient */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-60 z-0"
        style={{
          background: `radial-gradient(circle at 15% 50%, rgba(99,102,241,0.15), transparent 25%),
                       radial-gradient(circle at 85% 30%, rgba(6,182,212,0.06), transparent 25%)`,
          backgroundSize: "100vw 100vh"
        }}
      />
      
      {/* Animated Grid Overlay */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-100 z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
          maskImage: "radial-gradient(circle at center, black 40%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(circle at center, black 40%, transparent 100%)",
          animation: shouldReduceMotion ? "none" : "grid-pan 45s linear infinite"
        }}
      />
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes grid-pan {
          0% { background-position: 0 0; }
          100% { background-position: 50px 50px; }
        }
      `}} />
    </>
  );
}
