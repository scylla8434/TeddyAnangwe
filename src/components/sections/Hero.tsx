"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import Image from "next/image";
import { personalInfo } from "@/lib/data";

export function Hero() {
  const [currentTitle, setCurrentTitle] = useState("");
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const fullTitle = personalInfo.titles[currentTitleIndex];
    const typeSpeed = isDeleting ? 50 : 80;

    if (!isDeleting && currentTitle === fullTitle) {
      timerRef.current = setTimeout(() => setIsDeleting(true), 2500);
    } else if (isDeleting && currentTitle === "") {
      timerRef.current = setTimeout(() => {
        setIsDeleting(false);
        setCurrentTitleIndex((prev) => (prev + 1) % personalInfo.titles.length);
      }, typeSpeed);
    } else {
      timerRef.current = setTimeout(() => {
        setCurrentTitle(
          isDeleting
            ? fullTitle.substring(0, currentTitle.length - 1)
            : fullTitle.substring(0, currentTitle.length + 1)
        );
      }, typeSpeed);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [currentTitle, isDeleting, currentTitleIndex]);

  return (
    <section className="relative flex min-h-[100dvh] items-center justify-center px-5 pt-20 lg:px-8">
      {/* Subtle ambient gradient */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full opacity-[0.04] blur-[100px]"
          style={{ background: "var(--color-accent)" }}
        />
        <div
          className="absolute -bottom-40 left-0 h-[400px] w-[400px] rounded-full opacity-[0.03] blur-[100px]"
          style={{ background: "var(--color-teal)" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        {/* Profile image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex justify-center"
        >
          <div className="group relative">
            <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 transition-all duration-300 group-hover:shadow-lg sm:h-28 sm:w-28"
              style={{ borderColor: "var(--color-border)" }}
            >
              <Image
                src={personalInfo.profileImage}
                alt={personalInfo.name}
                width={112}
                height={112}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </div>
            {/* Status dot */}
            <div className="absolute right-0 bottom-1 h-4 w-4 rounded-full border-2 sm:right-1 sm:bottom-2"
              style={{ backgroundColor: "var(--color-emerald)", borderColor: "var(--color-bg)" }}
            />
          </div>
        </motion.div>

        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium"
          style={{
            borderColor: "var(--color-border)",
            color: "var(--color-emerald)",
          }}
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" style={{ background: "var(--color-emerald)" }} />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ background: "var(--color-emerald)" }} />
          </span>
          Available for opportunities
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-[3.5rem]"
          style={{ color: "var(--color-text)" }}
        >
          <span className="gradient-text block">{personalInfo.name}</span>
        </motion.h1>

        {/* Typing */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-3 flex h-7 items-center justify-center text-base sm:text-lg"
          style={{ color: "var(--color-text-secondary)" }}
        >
          <span className="font-medium" style={{ color: "var(--color-accent-light)" }}>
            {currentTitle}
            <span className="typing-cursor" style={{ color: "var(--color-accent)" }}>|</span>
          </span>
        </motion.div>

        {/* Bio */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed sm:text-base"
          style={{ color: "var(--color-text-secondary)" }}
        >
          {personalInfo.bio}
        </motion.p>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-8 flex items-center justify-center gap-8 sm:gap-12"
        >
          {[
            { value: personalInfo.stats.projects, label: "Projects" },
            { value: personalInfo.stats.experience, label: "Years Exp." },
            { value: personalInfo.stats.certifications, label: "Certifications" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl font-bold sm:text-3xl" style={{ color: "var(--color-text)" }}>
                {stat.value}
              </p>
              <p className="mt-0.5 text-xs" style={{ color: "var(--color-text-tertiary)" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:opacity-90 hover:shadow-lg sm:w-auto"
            style={{ background: "var(--color-accent)" }}
          >
            <Mail size={16} />
            Get in Touch
          </a>
          <a
            href={personalInfo.resumePath}
            download
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-all duration-200 hover:opacity-80 sm:w-auto"
            style={{ borderColor: "var(--color-border)", color: "var(--color-text)" }}
          >
            <Download size={16} />
            Resume
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        style={{ color: "var(--color-text-tertiary)" }}
      >
        <ArrowDown size={18} style={{ animation: "scroll-bounce 2s infinite" }} />
      </motion.div>
    </section>
  );
}
