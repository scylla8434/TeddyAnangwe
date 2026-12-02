"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { navItems } from "@/lib/data";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = navItems.map((item) => item.toLowerCase());
      for (const sectionId of [...sections].reverse()) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  }, []);

  return (
    <>
      <motion.nav
        aria-label="Main navigation"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className={cn(
          "fixed top-0 right-0 left-0 z-50 transition-all duration-300",
          isScrolled && "shadow-sm backdrop-blur-xl"
        )}
        style={{
          backgroundColor: isScrolled ? "var(--color-overlay)" : "transparent",
          borderBottom: isScrolled ? "1px solid var(--color-border)" : "1px solid transparent",
        }}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[72px] lg:px-8">
          {/* Logo with profile image */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-2.5 text-base font-semibold tracking-tight transition-opacity hover:opacity-80"
            style={{ color: "var(--color-text)" }}
          >
            <div className="relative h-8 w-8 overflow-hidden rounded-full ring-2 ring-transparent transition-all group-hover:ring-[var(--color-accent)]">
              <Image
                src="/images/profile/teddy-profile.jpg"
                alt="Teddy Anangwe"
                width={32}
                height={32}
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <span className="hidden sm:inline">Teddy Anangwe</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                aria-current={activeSection === item.toLowerCase() ? "location" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-200",
                )}
                style={{
                  color: activeSection === item.toLowerCase()
                    ? "var(--color-accent)"
                    : "var(--color-text-secondary)",
                }}
              >
                {activeSection === item.toLowerCase() && (
                  <motion.span
                    layoutId="navPill"
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: "var(--color-bg-subtle)" }}
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
                <span className="relative z-10">{item}</span>
              </button>
            ))}
            <div className="ml-3 pl-3" style={{ borderLeft: "1px solid var(--color-border)" }}>
              <ThemeToggle />
            </div>
          </div>

          {/* Mobile right side */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-full transition-colors"
              style={{ backgroundColor: "var(--color-bg-subtle)", color: "var(--color-text-secondary)" }}
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-x-0 top-16 z-40 p-3 backdrop-blur-xl sm:top-[72px] md:hidden"
            style={{ backgroundColor: "var(--color-overlay)", borderBottom: "1px solid var(--color-border)" }}
            id="mobile-navigation"
          >
            <div className="flex flex-col gap-0.5 rounded-xl p-2" style={{ backgroundColor: "var(--color-bg-elevated)" }}>
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollTo(item.toLowerCase())}
                  aria-current={activeSection === item.toLowerCase() ? "location" : undefined}
                  className={cn(
                    "rounded-lg px-4 py-2.5 text-left text-sm font-medium transition-colors",
                  )}
                  style={{
                    color: activeSection === item.toLowerCase()
                      ? "var(--color-accent)"
                      : "var(--color-text-secondary)",
                    backgroundColor: activeSection === item.toLowerCase()
                      ? "var(--color-bg-subtle)"
                      : "transparent",
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
