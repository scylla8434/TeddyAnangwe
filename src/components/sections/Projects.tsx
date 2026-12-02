"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  Calendar,
  Church,
  ExternalLink,
  HeartHandshake,
  LockKeyhole,
  ShieldCheck,
  Store,
  X,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionWrapper";
import { projects, type Project } from "@/lib/data";

const artworkIcons: Record<Project["artwork"], LucideIcon> = {
  education: BookOpen,
  community: HeartHandshake,
  church: Church,
  commerce: Store,
  leasing: Building2,
  insurance: ShieldCheck,
};

const artworkColors: Record<Project["artwork"], string> = {
  education: "#6d5dfc",
  community: "#0f9f83",
  church: "#d97706",
  commerce: "#2563eb",
  leasing: "#0891b2",
  insurance: "#e11d48",
};

function ProjectArtwork({ project, modal = false }: { project: Project; modal?: boolean }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`${project.title} project preview`}
        fill
        className="object-cover"
        sizes={modal ? "(max-width: 768px) 100vw, 672px" : "(max-width: 768px) 100vw, 40vw"}
      />
    );
  }

  const Icon = artworkIcons[project.artwork];
  const color = artworkColors[project.artwork];

  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center gap-3"
      style={{
        color,
        background: `radial-gradient(circle at 50% 25%, ${color}26, transparent 56%), var(--color-bg-subtle)`,
      }}
      aria-hidden="true"
    >
      <Icon size={modal ? 52 : 44} strokeWidth={1.3} />
      <span className="text-sm font-semibold tracking-wide">{project.title}</span>
    </div>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = openerRef.current;
    document.body.style.overflow = "hidden";
    const firstFocusable = dialogRef.current?.querySelector<HTMLElement>(
      'button:not([disabled]), a[href]',
    );
    if (firstFocusable) firstFocusable.focus();
    else dialogRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!first || !last) {
        event.preventDefault();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [selectedProject]);

  const openModal = (project: Project, trigger: HTMLButtonElement) => {
    openerRef.current = trigger;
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
          subtitle="Full-stack products built to solve practical problems across business, education, and community"
        />

        <StaggerContainer className="grid gap-5 md:grid-cols-2" staggerDelay={0.1}>
          {projects.map((project, index) => (
            <StaggerItem key={index}>
              <article
                className="group flex h-full flex-col overflow-hidden rounded-2xl border text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{ backgroundColor: "var(--color-card)", borderColor: "var(--color-border)" }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden sm:h-56">
                  <ProjectArtwork project={project} />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent md:bg-gradient-to-r" />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide"
                      style={{ backgroundColor: "rgba(79, 70, 229, 0.1)", color: "var(--color-accent)" }}
                    >
                      {project.type}
                    </span>
                    {project.period && (
                      <span className="inline-flex items-center gap-1 text-xs" style={{ color: "var(--color-text-tertiary)" }}>
                        <Calendar size={11} />
                        {project.period}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold" style={{ color: "var(--color-text)" }}>
                    {project.title}
                  </h3>

                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-accent)" }}>
                    {project.role}
                  </p>

                  <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                    {project.description}
                  </p>

                  <p className="mt-3 text-xs leading-relaxed" style={{ color: "var(--color-text-tertiary)" }}>
                    <span className="font-semibold" style={{ color: "var(--color-text-secondary)" }}>Contribution: </span>
                    {project.contribution}
                  </p>

                  {project.technologies.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md px-2 py-0.5 text-[11px] font-medium"
                        style={{ backgroundColor: "var(--color-bg-subtle)", color: "var(--color-text-tertiary)" }}
                      >
                        {tech}
                      </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    {project.liveLink ? (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
                        style={{ background: "var(--color-accent)" }}
                      >
                        <ExternalLink size={14} />
                        Live demo
                      </a>
                    ) : (
                      <span
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium"
                        style={{ borderColor: "var(--color-border)", color: "var(--color-text-tertiary)" }}
                      >
                        <LockKeyhole size={13} />
                        Private project · no public demo
                      </span>
                    )}
                    <button
                      onClick={(event) => openModal(project, event.currentTarget)}
                      className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors hover:bg-[var(--color-bg-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{ borderColor: "var(--color-border)", color: "var(--color-text)" }}
                    >
                      Details
                      <ArrowUpRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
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
              ref={dialogRef}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25 }}
              className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border shadow-2xl"
              style={{ backgroundColor: "var(--color-bg-elevated)", borderColor: "var(--color-border)" }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              tabIndex={-1}
            >
              {/* Modal image */}
              <div className="relative h-48 w-full overflow-hidden sm:h-56">
                <ProjectArtwork project={selectedProject} modal />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-elevated)] via-transparent to-transparent" />
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2"
                  aria-label="Close modal"
                >
                  <X size={14} />
                </button>
              </div>

              <div className="p-5 pt-2 sm:p-8 sm:pt-2">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide"
                    style={{ backgroundColor: "rgba(79, 70, 229, 0.1)", color: "var(--color-accent)" }}
                  >
                    {selectedProject.type}
                  </span>
                  {selectedProject.period && (
                    <span className="inline-flex items-center gap-1 text-xs" style={{ color: "var(--color-text-tertiary)" }}>
                      <Calendar size={11} />
                      {selectedProject.period}
                    </span>
                  )}
                  {!selectedProject.liveLink && (
                    <span className="inline-flex items-center gap-1 text-xs" style={{ color: "var(--color-text-tertiary)" }}>
                      <LockKeyhole size={11} />
                      Private project · no public demo
                    </span>
                  )}
                </div>

                <h3 id="project-dialog-title" className="text-2xl font-bold" style={{ color: "var(--color-text)" }}>
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm font-semibold" style={{ color: "var(--color-accent)" }}>
                  {selectedProject.role}
                </p>

                <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                  {selectedProject.longDescription}
                </p>

                <div className="mt-5">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-text-tertiary)" }}>
                    My contribution
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                    {selectedProject.contribution}
                  </p>
                </div>

                {/* Tech */}
                {selectedProject.technologies.length > 0 && (
                  <div className="mt-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-text-tertiary)" }}>
                    Technologies documented or visible in the demo
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md px-2.5 py-1 text-xs font-medium"
                        style={{ backgroundColor: "var(--color-bg-subtle)", color: "var(--color-text-secondary)" }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  </div>
                )}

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
                  {selectedProject.liveLink && (
                    <a
                      href={selectedProject.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{ background: "var(--color-accent)" }}
                    >
                      <ExternalLink size={14} />
                      View live demo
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
