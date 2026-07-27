"use client";

import { Mail, Phone, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { MotionWrapper, StaggerContainer, StaggerItem } from "@/components/ui/MotionWrapper";
import { personalInfo } from "@/lib/data";

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}?subject=Project Inquiry&body=Hi Teddy, I'd like to discuss a project opportunity with you.`,
    color: "text-accent-blue",
    bg: "bg-accent-blue/10",
  },
  {
    icon: Phone,
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phoneRaw}`,
    color: "text-accent-green",
    bg: "bg-accent-green/10",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Send a Message",
    href: `${personalInfo.whatsapp}?text=Hi%20Teddy,%20I'd%20like%20to%20discuss%20a%20project%20opportunity`,
    color: "text-green-400",
    bg: "bg-green-400/10",
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "Scylla34",
    href: personalInfo.github,
    color: "text-foreground",
    bg: "bg-surface-light",
  },
  {
    icon: MapPin,
    label: "Location",
    value: personalInfo.location,
    href: undefined,
    color: "text-accent-pink",
    bg: "bg-accent-pink/10",
  },
] as const;

export function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Let's Connect"
          subtitle="I'm always open to discussing new opportunities and innovative projects"
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left - Description & methods */}
          <MotionWrapper direction="left">
            <GlassCard className="h-full">
              <h3 className="mb-4 text-xl font-semibold text-foreground">
                Get In Touch
              </h3>
              <p className="mb-8 text-base leading-relaxed text-muted">
                I&apos;m always excited to discuss new opportunities, innovative projects,
                and ways to contribute to meaningful technological solutions. Whether
                you&apos;re looking for a dedicated developer, cybersecurity expertise, or
                just want to connect, I&apos;d love to hear from you.
              </p>

              <StaggerContainer className="space-y-3" staggerDelay={0.1}>
                {contactMethods.map((method) => {
                  const Icon = method.icon;
                  const content = (
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${method.bg} ${method.color}`}
                      >
                        <Icon size={18} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-dim">{method.label}</p>
                        <p className="truncate text-sm font-medium text-foreground">
                          {method.value}
                        </p>
                      </div>
                      {method.href && (
                        <ArrowUpRight
                          size={16}
                          className="shrink-0 text-dim transition-colors group-hover:text-accent-blue"
                        />
                      )}
                    </div>
                  );

                  return (
                    <StaggerItem key={method.label}>
                      {method.href ? (
                        <a
                          href={method.href}
                          target={method.href.startsWith("http") ? "_blank" : undefined}
                          rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="group block rounded-xl p-3 transition-colors hover:bg-surface-light/50"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="rounded-xl p-3">{content}</div>
                      )}
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>
            </GlassCard>
          </MotionWrapper>

          {/* Right - CTA Card */}
          <MotionWrapper direction="right">
            <GlassCard className="flex h-full flex-col justify-between">
              <div>
                <h3 className="mb-3 text-xl font-semibold text-foreground">
                  Ready to Collaborate?
                </h3>
                <p className="mb-8 text-base leading-relaxed text-muted">
                  I&apos;m currently available for new opportunities and exciting projects.
                  Let&apos;s discuss how we can work together to bring your ideas to life.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={`mailto:${personalInfo.email}?subject=Project Inquiry&body=Hi Teddy, I'd like to discuss a project opportunity with you.`}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-blue to-accent-purple px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent-blue/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
                >
                  <Mail size={18} />
                  Send Email
                </a>
                <a
                  href={`${personalInfo.whatsapp}?text=Hi%20Teddy,%20I'd%20like%20to%20discuss%20a%20project%20opportunity`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-accent-green/30 bg-accent-green/5 px-6 py-3 text-sm font-semibold text-accent-green transition-all duration-300 hover:bg-accent-green/10"
                >
                  <MessageCircle size={18} />
                  WhatsApp
                </a>
                <a
                  href={`tel:${personalInfo.phoneRaw}`}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-surface-light px-6 py-3 text-sm font-semibold text-foreground transition-all duration-300 hover:border-accent-blue/30"
                >
                  <Phone size={18} />
                  Call Now
                </a>
              </div>
            </GlassCard>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
