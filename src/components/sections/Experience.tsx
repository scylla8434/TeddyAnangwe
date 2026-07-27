"use client";

import { MapPin, Calendar, Building2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionWrapper";
import { experiences } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          title="Experience"
          subtitle="A timeline of my career growth and professional contributions"
        />

        <StaggerContainer className="relative" staggerDelay={0.1}>
          {/* Vertical line */}
          <div
            className="absolute top-0 bottom-0 left-[7px] w-px lg:left-1/2 lg:-translate-x-px"
            style={{ backgroundColor: "var(--color-border)" }}
          />

          <div className="space-y-10 lg:space-y-12">
            {experiences.map((exp, index) => (
              <StaggerItem key={index}>
                <div className={`relative flex flex-col lg:flex-row lg:gap-10 ${index % 2 === 0 ? "" : "lg:flex-row-reverse"}`}>
                  {/* Timeline dot */}
                  <div
                    className="absolute left-0 top-1.5 z-10 h-3.5 w-3.5 rounded-full border-[3px] lg:left-1/2 lg:-translate-x-1/2"
                    style={{ backgroundColor: "var(--color-bg)", borderColor: "var(--color-accent)" }}
                  />

                  {/* Spacer */}
                  <div className="hidden lg:block lg:w-1/2" />

                  {/* Content card */}
                  <div className="ml-8 lg:ml-0 lg:w-1/2">
                    <div
                      className="rounded-xl border p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6"
                      style={{ backgroundColor: "var(--color-card)", borderColor: "var(--color-border)" }}
                    >
                      {/* Header */}
                      <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="text-base font-semibold" style={{ color: "var(--color-text)" }}>
                            {exp.title}
                          </h3>
                          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                            <span className="inline-flex items-center gap-1 text-sm" style={{ color: "var(--color-text-secondary)" }}>
                              <Building2 size={13} style={{ color: "var(--color-accent)" }} />
                              {exp.company}
                            </span>
                            <span className="inline-flex items-center gap-1 text-sm" style={{ color: "var(--color-text-tertiary)" }}>
                              <MapPin size={13} />
                              {exp.location}
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span
                            className="rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                            style={{
                              backgroundColor: exp.type === "Full-time" ? "rgba(16, 185, 129, 0.1)" : "rgba(79, 70, 229, 0.1)",
                              color: exp.type === "Full-time" ? "var(--color-emerald)" : "var(--color-accent)",
                            }}
                          >
                            {exp.type}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs" style={{ color: "var(--color-text-tertiary)" }}>
                            <Calendar size={11} />
                            {exp.period}
                          </span>
                        </div>
                      </div>

                      {/* Responsibilities */}
                      <ul className="space-y-1.5">
                        {exp.responsibilities.map((resp, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-sm leading-relaxed"
                            style={{ color: "var(--color-text-secondary)" }}
                          >
                            <span
                              className="mt-2 h-1 w-1 shrink-0 rounded-full"
                              style={{ backgroundColor: "var(--color-accent)" }}
                            />
                            {resp}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>
      </div>
    </section>
  );
}
