"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionWrapper";
import { skillCategories } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          title="Technical Expertise"
          subtitle="Technologies and architectural patterns I use to build production-grade systems"
        />

        <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.08}>
          {skillCategories.map((category) => (
            <StaggerItem key={category.name}>
              <div
                className="group rounded-xl border p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6"
                style={{ backgroundColor: "var(--color-card)", borderColor: "var(--color-border)" }}
              >
                {/* Category header */}
                <h3 className="text-sm font-bold" style={{ color: "var(--color-text)" }}>
                  {category.name}
                </h3>
                <p className="mt-0.5 text-xs" style={{ color: "var(--color-text-tertiary)" }}>
                  {category.description}
                </p>

                {/* Skills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors duration-150 group-hover:border-[var(--color-border-hover)]"
                      style={{
                        borderColor: "var(--color-border)",
                        color: "var(--color-text-secondary)",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
