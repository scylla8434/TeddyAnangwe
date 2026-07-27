"use client";

import { Briefcase, GraduationCap, Shield, BookOpen, Award, Heart } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionWrapper, StaggerContainer, StaggerItem } from "@/components/ui/MotionWrapper";
import { aboutContent } from "@/lib/data";

const cardIcons = [BookOpen, Award, Heart] as const;

const timelineIcons = [Briefcase, GraduationCap, Shield] as const;

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          title="My Journey"
          subtitle="From foundation to innovation — building expertise through real-world challenges"
        />

        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          {/* Text content */}
          <div className="lg:col-span-3">
            <MotionWrapper>
              <h3 className="mb-6 text-xl font-semibold" style={{ color: "var(--color-text)" }}>
                {aboutContent.subtitle}
              </h3>
            </MotionWrapper>

            <div className="space-y-4">
              {aboutContent.paragraphs.map((paragraph, index) => (
                <MotionWrapper key={index} delay={index * 0.08}>
                  <p className="text-[15px] leading-[1.75]" style={{ color: "var(--color-text-secondary)" }}>
                    {paragraph}
                  </p>
                </MotionWrapper>
              ))}
            </div>

            {/* Timeline */}
            <MotionWrapper delay={0.3} className="mt-10">
              <div className="relative space-y-5 pl-6" style={{ borderLeft: "2px solid var(--color-border)" }}>
                {aboutContent.timeline.map((item, index) => {
                  const Icon = timelineIcons[index];
                  return (
                    <div key={index} className="relative">
                      <div
                        className="absolute -left-[27px] flex h-4 w-4 items-center justify-center rounded-full"
                        style={{ backgroundColor: "var(--color-bg)", border: "2px solid var(--color-accent)" }}
                      >
                        <Icon size={8} style={{ color: "var(--color-accent)" }} />
                      </div>
                      <p className="text-sm font-semibold" style={{ color: "var(--color-accent)" }}>{item.period}</p>
                      <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>{item.description}</p>
                    </div>
                  );
                })}
              </div>
            </MotionWrapper>
          </div>

          {/* Cards */}
          <StaggerContainer className="space-y-4 lg:col-span-2" staggerDelay={0.1}>
            {aboutContent.cards.map((card, index) => {
              const Icon = cardIcons[index];
              return (
                <StaggerItem key={index}>
                  <div
                    className="rounded-xl border p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                    style={{ backgroundColor: "var(--color-card)", borderColor: "var(--color-border)" }}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                        style={{ backgroundColor: "var(--color-bg-subtle)", color: "var(--color-accent)" }}
                      >
                        <Icon size={20} />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>
                          {card.title}
                        </h4>
                        <p className="mt-0.5 text-sm" style={{ color: "var(--color-text-secondary)" }}>{card.text}</p>
                        <p className="text-xs" style={{ color: "var(--color-text-tertiary)" }}>{card.subtext}</p>
                        <span
                          className="mt-2 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                          style={{ backgroundColor: "var(--color-bg-subtle)", color: "var(--color-accent)" }}
                        >
                          {card.highlight}
                        </span>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
