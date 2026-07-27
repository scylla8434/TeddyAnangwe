"use client";

import { MapPin, Calendar, Building2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionWrapper";
import { experiences } from "@/lib/data";
import { cn } from "@/lib/utils";

const typeStyles: Record<string, string> = {
  "Full-time": "bg-accent-green/10 text-accent-green",
  Internship: "bg-accent-purple/10 text-accent-purple",
};

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Professional Experience"
          subtitle="A timeline of my career growth and contributions"
        />

        <StaggerContainer className="relative space-y-6" staggerDelay={0.15}>
          {/* Vertical line */}
          <div className="absolute top-0 bottom-0 left-4 hidden w-px bg-gradient-to-b from-accent-blue/30 via-accent-purple/30 to-transparent lg:left-1/2 lg:block" />

          {experiences.map((exp, index) => (
            <StaggerItem key={index}>
              <div
                className={cn(
                  "relative lg:flex lg:items-start lg:gap-8",
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                )}
              >
                {/* Timeline dot - desktop */}
                <div className="absolute top-8 left-4 z-10 hidden h-3 w-3 rounded-full bg-accent-blue ring-4 ring-background lg:left-1/2 lg:block lg:-translate-x-1/2" />

                {/* Spacer for alternating layout */}
                <div className="hidden lg:block lg:w-1/2" />

                {/* Card */}
                <div className="lg:w-1/2">
                  <GlassCard className="group relative overflow-hidden">
                    {/* Top accent line */}
                    <div className="absolute top-0 right-0 left-0 h-px bg-gradient-to-r from-transparent via-accent-blue/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                    <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">
                          {exp.title}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-muted">
                          <span className="inline-flex items-center gap-1.5">
                            <Building2 size={14} className="text-accent-blue" />
                            {exp.company}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin size={14} className="text-accent-purple" />
                            {exp.location}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1.5">
                        <span
                          className={cn(
                            "rounded-full px-3 py-1 text-xs font-medium",
                            typeStyles[exp.type] ?? "bg-accent-blue/10 text-accent-blue"
                          )}
                        >
                          {exp.type}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-dim">
                          <Calendar size={12} />
                          {exp.period}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {exp.responsibilities.map((resp, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-muted"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-blue/50" />
                          {resp}
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
