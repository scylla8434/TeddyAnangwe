"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Download,
  Eye,
  Rocket,
  Trophy,
  Briefcase,
  GraduationCap,
  ChevronDown,
} from "lucide-react";
import { personalInfo } from "@/lib/data";

export function Hero() {
  const [currentTitle, setCurrentTitle] = useState("");
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const fullTitle = personalInfo.titles[currentTitleIndex];
    const typeSpeed = isDeleting ? 60 : 100;

    if (!isDeleting && currentTitle === fullTitle) {
      timerRef.current = setTimeout(() => setIsDeleting(true), 2000);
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

  const statItems = [
    { icon: Trophy, number: personalInfo.stats.projects, label: "Projects" },
    { icon: Briefcase, number: personalInfo.stats.experience, label: "Years Exp." },
    { icon: GraduationCap, number: personalInfo.stats.certifications, label: "Certs" },
  ];

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-20 sm:px-6">
      {/* Ambient background effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-accent-blue/5 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 h-96 w-96 rounded-full bg-accent-purple/5 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/2 h-64 w-64 rounded-full bg-accent-pink/5 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent-green/20 bg-accent-green/5 px-4 py-2 text-sm text-accent-green"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-green opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-green" />
          </span>
          Available for Work
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
        >
          <span className="text-muted text-lg font-normal tracking-normal sm:text-xl">
            Hello, I&apos;m
          </span>
          <br />
          <span className="gradient-text">{personalInfo.name}</span>
        </motion.h1>

        {/* Typing animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-6 flex h-8 items-center justify-center text-lg text-muted sm:text-xl md:text-2xl"
        >
          <span className="mr-2 text-dim">I&apos;m a</span>
          <span className="font-medium text-accent-blue">
            {currentTitle}
            <span className="typing-cursor text-accent-purple">|</span>
          </span>
        </motion.div>

        {/* Bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
        >
          {personalInfo.bio}
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-10 flex items-center justify-center gap-6 sm:gap-10"
        >
          {statItems.map(({ icon: Icon, number, label }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-blue/10 text-accent-blue sm:h-12 sm:w-12">
                <Icon size={20} />
              </div>
              <div className="text-left">
                <p className="text-xl font-bold text-foreground sm:text-2xl">{number}</p>
                <p className="text-xs text-dim sm:text-sm">{label}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
        >
          <a
            href="#contact"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-blue to-accent-purple px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent-blue/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-accent-blue/30 sm:w-auto sm:px-8"
          >
            <Rocket size={18} className="transition-transform group-hover:-translate-y-0.5" />
            Let&apos;s Work Together
          </a>
          <a
            href="#projects"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-surface/50 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur-sm transition-all duration-300 hover:border-accent-blue/30 hover:bg-surface-light/50 sm:w-auto sm:px-8"
          >
            <Eye size={18} />
            View My Work
          </a>
          <a
            href={personalInfo.resumePath}
            download
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-surface/50 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur-sm transition-all duration-300 hover:border-accent-purple/30 hover:bg-surface-light/50 sm:w-auto sm:px-8"
          >
            <Download size={18} />
            Download Resume
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-dim"
      >
        <span className="text-xs tracking-widest uppercase">Scroll to explore</span>
        <ChevronDown size={20} className="animate-bounce" style={{ animation: "scroll-bounce 2s infinite" }} />
      </motion.div>
    </section>
  );
}
