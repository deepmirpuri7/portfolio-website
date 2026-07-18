"use client";

import { Mail, Linkedin, Github, Heart } from "lucide-react";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { icon: <Mail size={18} />, href: "mailto:deepmirpuri7@gmail.com", label: "Email" },
  {
    icon: <Linkedin size={18} />,
    href: "https://linkedin.com/in/deepeshmirpuri",
    label: "LinkedIn",
  },
  {
    icon: <Github size={18} />,
    href: "https://github.com/deepmirpuri7",
    label: "GitHub",
  },
];

export default function Footer() {
  return (
    <footer
      style={{
        padding: "48px 24px 32px",
        borderTop: "1px solid var(--color-border)",
        background: "var(--color-bg-primary)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "32px",
        }}
      >
        {/* Top row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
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

          {/* Quick links */}
          <nav
            aria-label="Footer navigation"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "24px",
            }}
          >
            {footerLinks.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                style={{
                  fontSize: "0.85rem",
                  color: "var(--color-text-secondary)",
                  textDecoration: "none",
                  transition: "color var(--transition-fast)",
                  fontWeight: 500,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--color-accent)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--color-text-secondary)";
                }}
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Social icons */}
          <div style={{ display: "flex", gap: "12px" }}>
            {socialLinks.map(({ icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                aria-label={label}
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "8px",
                  border: "1px solid var(--color-border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--color-text-muted)",
                  textDecoration: "none",
                  transition: "all var(--transition-fast)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--color-accent)";
                  e.currentTarget.style.color = "var(--color-accent)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--color-border)";
                  e.currentTarget.style.color = "var(--color-text-muted)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div
          style={{
            textAlign: "center",
            paddingTop: "24px",
            borderTop: "1px solid var(--color-border)",
            fontSize: "0.8rem",
            color: "var(--color-text-muted)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
          }}
        >
          © {new Date().getFullYear()} Deepesh Mirpuri. Built with
          <Heart size={12} style={{ color: "var(--color-accent)" }} />
          and TypeScript.
        </div>
      </div>
    </footer>
  );
}
