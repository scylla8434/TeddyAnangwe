"use client";

import { MotionWrapper } from "./MotionWrapper";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <MotionWrapper className="mb-16 text-center">
      <h2 className="gradient-text mb-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto max-w-2xl text-base text-muted sm:text-lg">
          {subtitle}
        </p>
      )}
      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-accent-blue via-accent-purple to-accent-pink" />
    </MotionWrapper>
  );
}
