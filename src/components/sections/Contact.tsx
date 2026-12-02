"use client";

import { Mail, Phone, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { personalInfo } from "@/lib/data";

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}?subject=Project Inquiry&body=Hi Teddy, I'd like to discuss a project opportunity with you.`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phoneRaw}`,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Send a Message",
    href: `${personalInfo.whatsapp}?text=Hi%20Teddy,%20I'd%20like%20to%20discuss%20a%20project%20opportunity`,
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "Scylla34",
    href: personalInfo.github,
  },
  {
    icon: MapPin,
    label: "Location",
    value: personalInfo.location,
    href: undefined,
  },
] as const;

export function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          title="Get in Touch"
          subtitle="I'm open to new opportunities, collaborations, and interesting conversations"
        />

        <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-5">
          {/* Left — contact info */}
          <MotionWrapper direction="up" className="min-w-0 lg:col-span-3">
            <div
              className="rounded-xl border p-6 sm:p-8"
              style={{ backgroundColor: "var(--color-card)", borderColor: "var(--color-border)" }}
            >
              <h3 className="text-lg font-semibold" style={{ color: "var(--color-text)" }}>
                Let&apos;s connect
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                If you&apos;re looking for a full-stack engineer to build and integrate practical software, or would simply like to talk about technology, I&apos;d love to hear from you.
              </p>

              <div className="mt-6 space-y-1">
                {contactMethods.map((method) => {
                  const Icon = method.icon;
                  const inner = (
                    <div className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors duration-150" style={{ backgroundColor: "transparent" }}>
                      <div
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md"
                        style={{ backgroundColor: "var(--color-bg-subtle)", color: "var(--color-accent)" }}
                      >
                        <Icon size={15} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] uppercase tracking-wide" style={{ color: "var(--color-text-tertiary)" }}>{method.label}</p>
                        <p className="truncate text-sm font-medium" style={{ color: "var(--color-text)" }}>{method.value}</p>
                      </div>
                      {method.href && (
                        <ArrowUpRight size={14} style={{ color: "var(--color-text-tertiary)" }} />
                      )}
                    </div>
                  );

                  return method.href ? (
                    <a
                      key={method.label}
                      href={method.href}
                      target={method.href.startsWith("http") ? "_blank" : undefined}
                      rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="group block rounded-lg transition-colors hover:bg-[var(--color-bg-subtle)]"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div key={method.label}>{inner}</div>
                  );
                })}
              </div>
            </div>
          </MotionWrapper>

          {/* Right — CTA */}
          <MotionWrapper direction="up" className="min-w-0 lg:col-span-2">
            <div
              className="flex h-full flex-col justify-between rounded-xl border p-6 sm:p-8"
              style={{ backgroundColor: "var(--color-card)", borderColor: "var(--color-border)" }}
            >
              <div>
                <h3 className="text-lg font-semibold" style={{ color: "var(--color-text)" }}>
                  Ready to collaborate?
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                  I&apos;m currently available for new opportunities. Let&apos;s build something great together.
                </p>
              </div>

              <div className="mt-6 space-y-2.5">
                <a
                  href={`mailto:${personalInfo.email}?subject=Project Inquiry`}
                  className="flex w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  style={{ background: "var(--color-accent)" }}
                >
                  <Mail size={15} />
                  Send Email
                </a>
                <a
                  href={`${personalInfo.whatsapp}?text=Hi%20Teddy`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-80"
                  style={{ borderColor: "var(--color-border)", color: "var(--color-text)" }}
                >
                  <MessageCircle size={15} />
                  WhatsApp
                </a>
                <a
                  href={`tel:${personalInfo.phoneRaw}`}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-80"
                  style={{ borderColor: "var(--color-border)", color: "var(--color-text)" }}
                >
                  <Phone size={15} />
                  Call Now
                </a>
              </div>
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
