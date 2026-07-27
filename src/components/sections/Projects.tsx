"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Calendar, X, ArrowUpRight, Layers } from "lucide-react";
import Image from "next/image";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionWrapper";
import { projects, type Project } from "@/lib/data";

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProject]);

  const openModal = (project: Project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          title="Featured Projects"
          subtitle="Enterprise solutions and platforms I've architected and delivered"
        />

        <StaggerContainer className="space-y-6" staggerDelay={0.12}>
          {projects.map((project, index) => (
            <StaggerItem key={index}>
              <button
                onClick={() => openModal(project)}
                className="group relative grid w-full cursor-pointer gap-0 overflow-hidden rounded-2xl border text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:grid-cols-5"
                style={{ backgroundColor: "var(--color-card)", borderColor: "var(--color-border)" }}
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden md:col-span-2 md:h-full md:min-h-[260px]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent md:bg-gradient-to-r" />
                  {/* Hover indicator */}
                  <div className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-zinc-900 opacity-0 transition-all duration-200 group-hover:opacity-100">
                    <ArrowUpRight size={14} />
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col justify-center p-6 md:col-span-3 md:p-8">
                  <div className="mb-3 flex items-center gap-2">
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide"
                      style={{ backgroundColor: "rgba(79, 70, 229, 0.1)", color: "var(--color-accent)" }}
                    >
                      {project.type}
                    </span>
                    <span className="flex items-center gap-1 text-xs" style={{ color: "var(--color-text-tertiary)" }}>
                      <Calendar size={11} />
                      {project.period}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold sm:text-2xl" style={{ color: "var(--color-text)" }}>
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                    {project.description}
                  </p>

                  {/* Key highlights */}
                  <ul className="mt-4 space-y-1.5">
                    {project.highlights.slice(0, 3).map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs" style={{ color: "var(--color-text-secondary)" }}>
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: "var(--color-accent)" }} />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="rounded-md px-2 py-0.5 text-[11px] font-medium"
                        style={{ backgroundColor: "var(--color-bg-subtle)", color: "var(--color-text-tertiary)" }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <div className="absolute inset-0 backdrop-blur-sm" style={{ backgroundColor: "var(--color-overlay)" }} />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25 }}
              className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border shadow-2xl"
              style={{ backgroundColor: "var(--color-bg-elevated)", borderColor: "var(--color-border)" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal image */}
              <div className="relative h-48 w-full overflow-hidden sm:h-56">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 672px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-elevated)] via-transparent to-transparent" />
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
                  aria-label="Close modal"
                >
                  <X size={14} />
                </button>
              </div>

              <div className="p-6 pt-2 sm:p-8 sm:pt-2">
                <div className="mb-1 flex items-center gap-2">
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide"
                    style={{ backgroundColor: "rgba(79, 70, 229, 0.1)", color: "var(--color-accent)" }}
                  >
                    {selectedProject.type}
                  </span>
                  <span className="text-xs" style={{ color: "var(--color-text-tertiary)" }}>
                    {selectedProject.period}
                  </span>
                </div>

                <h3 className="text-2xl font-bold" style={{ color: "var(--color-text)" }}>
                  {selectedProject.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                  {selectedProject.longDescription}
                </p>

                {/* Architecture */}
                <div className="mt-5">
                  <div className="mb-2 flex items-center gap-1.5">
                    <Layers size={13} style={{ color: "var(--color-accent)" }} />
                    <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-text-tertiary)" }}>
                      Architecture
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.architecture.map((item, i) => (
                      <span
                        key={i}
                        className="rounded-md border px-2.5 py-1 text-xs font-medium"
                        style={{ borderColor: "var(--color-border)", color: "var(--color-accent)" }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tech */}
                <div className="mt-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-text-tertiary)" }}>
                    Technologies
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="rounded-md px-2.5 py-1 text-xs font-medium"
                        style={{ backgroundColor: "var(--color-bg-subtle)", color: "var(--color-text-secondary)" }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Highlights */}
                <div className="mt-5">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-text-tertiary)" }}>
                    Key Outcomes
                  </p>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "var(--color-text-secondary)" }}>
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--color-emerald)" }} />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                  {selectedProject.liveLink !== "#" && (
                    <a
                      href={selectedProject.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                      style={{ background: "var(--color-accent)" }}
                    >
                      <ExternalLink size={14} />
                      View Live
                    </a>
                  )}
                  {selectedProject.githubLink !== "#" && (
                    <a
                      href={selectedProject.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-80"
                      style={{ borderColor: "var(--color-border)", color: "var(--color-text)" }}
                    >
                      <GithubIcon size={14} />
                      Source Code
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
