import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  ({ className, variant = "primary", size = "default", asChild: _asChild, ...props }, ref) => {
    
    const variants = {
      primary: "bg-accent/90 text-white shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:bg-accent hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] font-medium border border-white/10",
      outline: "border border-border-accent text-accent hover:bg-accent/10 transparent shadow-[0_0_15px_rgba(99,102,241,0.05)] hover:shadow-[0_0_20px_rgba(99,102,241,0.15)]",
      secondary: "bg-surface-elevated text-text-primary hover:bg-surface-elevated/80 border border-white/5",
      ghost: "text-text-secondary hover:text-text-primary hover:bg-surface-elevated border border-transparent",
    };

    const sizes = {
      default: "h-11 px-6 py-2 text-sm",
      sm: "h-9 px-4 text-xs",
      lg: "h-12 px-8 text-base tracking-wide",
      icon: "h-10 w-10",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-lg transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
