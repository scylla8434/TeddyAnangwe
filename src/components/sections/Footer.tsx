"use client";

import { Mail } from "lucide-react";
import { personalInfo } from "@/lib/data";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

const socialLinks = [
  { icon: GithubIcon, href: personalInfo.github, label: "GitHub" },
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
  { icon: LinkedinIcon, href: personalInfo.linkedin, label: "LinkedIn" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
        <p className="text-sm text-dim">
          &copy; {new Date().getFullYear()} Teddy Anangwe. Built with passion.
        </p>

        <div className="flex items-center gap-3">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-dim transition-colors hover:bg-surface-light hover:text-foreground"
              aria-label={label}
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
