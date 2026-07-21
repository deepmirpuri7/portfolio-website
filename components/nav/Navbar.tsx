"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Education", href: "#education" },
  { label: "Impact", href: "#social-impact" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-80px 0px -50% 0px" }
    );

    navLinks.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleLinkClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      setMobileOpen(false);
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
    },
    [prefersReducedMotion]
  );

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "0 24px",
          transition: "all var(--transition-base)",
        }}
      >
        <div
          className={scrolled ? "glass-strong" : ""}
          style={{
            maxWidth: "1200px",
            margin: "12px auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: scrolled ? "12px 24px" : "16px 24px",
            borderRadius: scrolled ? "16px" : "0",
            transition: "all var(--transition-base)",
          }}
        >
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? "auto" : "smooth",
              });
            }}
            style={{
              fontFamily: "var(--font-manrope)",
              fontSize: "1.5rem",
              fontWeight: 800,
              textDecoration: "none",
              letterSpacing: "-0.03em",
            }}
            className="gradient-text"
            aria-label="Scroll to top"
          >
            DM
          </a>

          {/* Desktop Links */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
            className="nav-desktop"
          >
            {navLinks.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={(e) => handleLinkClick(e, href)}
                style={{
                  padding: "8px 14px",
                  borderRadius: "8px",
                  fontSize: "0.85rem",
                  fontWeight: 500,
                  textDecoration: "none",
                  color:
                    activeSection === href.slice(1)
                      ? "var(--color-text-primary)"
                      : "var(--color-text-secondary)",
                  background:
                    activeSection === href.slice(1)
                      ? "rgba(255, 255, 255, 0.08)"
                      : "transparent",
                  transition: "all var(--transition-fast)",
                }}
                onMouseEnter={(e) => {
                  if (activeSection !== href.slice(1)) {
                    e.currentTarget.style.color = "var(--color-text-primary)";
                    e.currentTarget.style.background = "var(--color-glass)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeSection !== href.slice(1)) {
                    e.currentTarget.style.color = "var(--color-text-secondary)";
                    e.currentTarget.style.background = "transparent";
                  }
                }}
              >
                {label}
              </a>
            ))}
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }} className="nav-mobile">
            <ThemeToggle />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "40px",
                height: "40px",
                borderRadius: "10px",
                border: "1px solid var(--color-border)",
                background: "transparent",
                color: "var(--color-text-primary)",
                cursor: "pointer",
              }}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => {
              // Close on outside tap (when clicking the overlay background itself)
              if (e.target === e.currentTarget) {
                setMobileOpen(false);
              }
            }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 99,
              background: "rgba(0, 0, 0, 0.9)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              padding: "24px",
            }}
          >
            {navLinks.map(({ label, href }, i) => (
              <motion.a
                key={href}
                href={href}
                onClick={(e) => handleLinkClick(e, href)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                style={{
                  padding: "16px 32px",
                  borderRadius: "12px",
                  fontSize: "1.2rem",
                  fontWeight: 600,
                  textDecoration: "none",
                  color:
                    activeSection === href.slice(1)
                      ? "var(--color-text-primary)"
                      : "var(--color-text-primary)",
                  width: "100%",
                  maxWidth: "300px",
                  textAlign: "center",
                  background:
                    activeSection === href.slice(1)
                      ? "rgba(255, 255, 255, 0.08)"
                      : "transparent",
                }}
              >
                {label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        @media (min-width: 900px) {
          .nav-mobile {
            display: none !important;
          }
        }
        @media (max-width: 899px) {
          .nav-desktop {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
