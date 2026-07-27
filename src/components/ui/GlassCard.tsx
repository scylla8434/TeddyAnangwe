"use client";

import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className, hover = true }: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/5 bg-surface/60 p-6 backdrop-blur-md",
        hover && "transition-all duration-300 hover:border-accent-blue/20 hover:bg-surface-light/60 hover:shadow-lg hover:shadow-accent-blue/5",
        className
      )}
    >
      {children}
    </div>
  );
}
