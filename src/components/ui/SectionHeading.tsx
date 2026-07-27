"use client";

import { MotionWrapper } from "./MotionWrapper";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <MotionWrapper className="mb-16 text-center lg:mb-20">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem]" style={{ color: "var(--color-text)" }}>
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
          {subtitle}
        </p>
      )}
    </MotionWrapper>
  );
}
