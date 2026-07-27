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
    <footer className="py-8" style={{ borderTop: "1px solid var(--color-border)" }}>
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 sm:flex-row sm:justify-between lg:px-8">
        <p className="text-xs" style={{ color: "var(--color-text-tertiary)" }}>
          &copy; {new Date().getFullYear()} Teddy Anangwe
        </p>

        <div className="flex items-center gap-1.5">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="flex h-8 w-8 items-center justify-center rounded-md transition-colors hover:opacity-70"
              style={{ color: "var(--color-text-tertiary)" }}
              aria-label={label}
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
