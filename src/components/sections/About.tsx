"use client";

import { Briefcase, GraduationCap, Shield, BookOpen, Award, Heart } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { MotionWrapper, StaggerContainer, StaggerItem } from "@/components/ui/MotionWrapper";
import { aboutContent } from "@/lib/data";

const cardIcons = [BookOpen, Award, Heart] as const;
const cardColors = ["text-accent-blue", "text-accent-purple", "text-accent-pink"] as const;

const timelineIcons = [Briefcase, GraduationCap, Shield] as const;

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="My Journey"
          subtitle="From foundation to innovation — here's how I got here"
        />

        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          {/* Text content */}
          <div className="lg:col-span-3">
            <MotionWrapper>
              <h3 className="mb-6 text-xl font-semibold text-foreground sm:text-2xl">
                {aboutContent.subtitle}
              </h3>
            </MotionWrapper>

            <div className="space-y-4">
              {aboutContent.paragraphs.map((paragraph, index) => (
                <MotionWrapper key={index} delay={index * 0.1}>
                  <p className="text-base leading-relaxed text-muted">
                    {paragraph}
                  </p>
                </MotionWrapper>
              ))}
            </div>

            {/* Timeline */}
            <MotionWrapper delay={0.4} className="mt-10">
              <div className="relative space-y-6 border-l-2 border-accent-blue/20 pl-6">
                {aboutContent.timeline.map((item, index) => {
                  const Icon = timelineIcons[index];
                  return (
                    <div key={index} className="relative">
                      <div className="absolute -left-[31px] flex h-5 w-5 items-center justify-center rounded-full bg-background ring-2 ring-accent-blue/40">
                        <Icon size={12} className="text-accent-blue" />
                      </div>
                      <p className="text-sm font-semibold text-accent-blue">{item.period}</p>
                      <p className="text-sm text-muted">{item.description}</p>
                    </div>
                  );
                })}
              </div>
            </MotionWrapper>
          </div>

          {/* Cards */}
          <StaggerContainer className="space-y-4 lg:col-span-2" staggerDelay={0.15}>
            {aboutContent.cards.map((card, index) => {
              const Icon = cardIcons[index];
              const colorClass = cardColors[index];
              return (
                <StaggerItem key={index}>
                  <GlassCard>
                    <div className="flex items-start gap-4">
                      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface-light ${colorClass}`}>
                        <Icon size={24} />
                      </div>
                      <div>
                        <h4 className="text-base font-semibold text-foreground">
                          {card.title}
                        </h4>
                        <p className="mt-1 text-sm text-muted">{card.text}</p>
                        <p className="text-sm text-dim">{card.subtext}</p>
                        <span className="mt-2 inline-block rounded-full bg-accent-blue/10 px-3 py-1 text-xs font-medium text-accent-blue">
                          {card.highlight}
                        </span>
                      </div>
                    </div>
                  </GlassCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
