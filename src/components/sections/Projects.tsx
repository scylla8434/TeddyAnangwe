"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Calendar, X, Monitor } from "lucide-react";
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
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Featured Projects"
          subtitle="Real-world solutions I've built and delivered"
        />

        <StaggerContainer
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          staggerDelay={0.15}
        >
          {projects.map((project, index) => (
            <StaggerItem key={index}>
              <button
                onClick={() => openModal(project)}
                className="group relative w-full cursor-pointer overflow-hidden rounded-2xl border border-white/5 bg-surface/60 p-0 text-left backdrop-blur-md transition-all duration-300 hover:border-accent-blue/20 hover:shadow-xl hover:shadow-accent-blue/5"
              >
                {/* Project image placeholder */}
                <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-surface-light to-surface">
                  <Monitor
                    size={40}
                    className="text-dim transition-transform duration-300 group-hover:scale-110"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-accent-blue/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="rounded-full bg-background/80 px-4 py-2 text-xs font-medium text-foreground backdrop-blur-sm">
                      View Details
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="mb-3 flex items-start justify-between gap-2">
                    <h3 className="text-base font-semibold text-foreground transition-colors group-hover:text-accent-blue">
                      {project.title}
                    </h3>
                    <span className="shrink-0 rounded-full bg-accent-purple/10 px-2.5 py-0.5 text-xs font-medium text-accent-purple">
                      {project.type}
                    </span>
                  </div>

                  <p className="mb-4 line-clamp-2 text-sm text-muted">
                    {project.description}
                  </p>

                  <div className="mb-3 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="rounded-md bg-surface-light px-2 py-0.5 text-xs text-dim"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-dim">
                    <Calendar size={12} />
                    {project.period}
                  </div>
                </div>
              </button>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            onClick={closeModal}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

            {/* Modal content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-surface p-6 shadow-2xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-surface-light text-muted transition-colors hover:text-foreground"
                aria-label="Close modal"
              >
                <X size={16} />
              </button>

              {/* Modal header */}
              <div className="mb-6">
                <span className="mb-2 inline-block rounded-full bg-accent-purple/10 px-3 py-1 text-xs font-medium text-accent-purple">
                  {selectedProject.type}
                </span>
                <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                  {selectedProject.title}
                </h3>
              </div>

              {/* Description */}
              <p className="mb-6 text-base leading-relaxed text-muted">
                {selectedProject.description}
              </p>

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="mb-3 text-sm font-semibold text-foreground">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="rounded-lg bg-accent-blue/10 px-3 py-1.5 text-sm text-accent-blue"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Duration */}
              <div className="mb-6 flex items-center gap-2 text-sm text-dim">
                <Calendar size={14} />
                <span>{selectedProject.period}</span>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3 sm:flex-row">
                {selectedProject.liveLink !== "#" && (
                  <a
                    href={selectedProject.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-blue to-accent-purple px-5 py-2.5 text-sm font-semibold text-white transition-all hover:scale-[1.02]"
                  >
                    <ExternalLink size={16} />
                    View Live Project
                  </a>
                )}
                {selectedProject.githubLink !== "#" && (
                  <a
                    href={selectedProject.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-surface-light px-5 py-2.5 text-sm font-semibold text-foreground transition-all hover:border-accent-blue/30"
                  >
                    <GithubIcon size={16} />
                    Source Code
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
