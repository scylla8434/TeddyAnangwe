"use client";

import { Monitor, Server, Database, Shield } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionWrapper";
import { skillCategories } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

const categoryIcons: Record<string, LucideIcon> = {
  "Frontend Development": Monitor,
  "Backend Development": Server,
  "Database & Tools": Database,
  Cybersecurity: Shield,
};

const colorMap: Record<string, { icon: string; bar: string; bg: string }> = {
  blue: {
    icon: "text-accent-blue",
    bar: "bg-gradient-to-r from-accent-blue to-blue-400",
    bg: "bg-accent-blue/10",
  },
  purple: {
    icon: "text-accent-purple",
    bar: "bg-gradient-to-r from-accent-purple to-purple-400",
    bg: "bg-accent-purple/10",
  },
  green: {
    icon: "text-accent-green",
    bar: "bg-gradient-to-r from-accent-green to-emerald-400",
    bg: "bg-accent-green/10",
  },
  red: {
    icon: "text-accent-red",
    bar: "bg-gradient-to-r from-accent-red to-rose-400",
    bg: "bg-accent-red/10",
  },
};

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Technical Expertise"
          subtitle="Technologies and tools I work with every day"
        />

        <StaggerContainer
          className="grid gap-6 sm:grid-cols-2"
          staggerDelay={0.15}
        >
          {skillCategories.map((category) => {
            const Icon = categoryIcons[category.name] ?? Monitor;
            const colors = colorMap[category.color];

            return (
              <StaggerItem key={category.name}>
                <GlassCard className="h-full">
                  {/* Header */}
                  <div className="mb-5 flex items-center gap-3">
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-lg",
                        colors.bg,
                        colors.icon
                      )}
                    >
                      <Icon size={20} />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {category.name}
                    </h3>
                  </div>

                  {/* Skills list */}
                  <div className="space-y-3">
                    {category.skills.map((skill, i) => {
                      const progressWidth = 75 + ((i * 7) % 20);
                      return (
                        <div key={skill} className="group">
                          <div className="mb-1.5 flex items-center justify-between">
                            <span className="text-sm text-muted transition-colors group-hover:text-foreground">
                              {skill}
                            </span>
                            <span className="text-xs text-dim">
                              {progressWidth}%
                            </span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-light">
                            <div
                              className={cn(
                                "h-full rounded-full transition-all duration-700 ease-out",
                                colors.bar
                              )}
                              style={{ width: `${progressWidth}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </GlassCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
