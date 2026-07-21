"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, Mail, Linkedin, Github, Download, Eye, Send } from "lucide-react";
import ParticleBackground from "./ParticleBackground";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 30 } as const,
          animate: { opacity: 1, y: 0 } as const,
          transition: { duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] as const },
        };

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "120px 24px 80px",
        overflow: "hidden",
      }}
    >
      {/* Ambient gradient orbs — subtle purple wash */}
      <div
        className="ambient-gradient"
        style={{
          width: "600px",
          height: "600px",
          background: "rgba(127, 90, 240, 0.05)",
          top: "-200px",
          right: "-200px",
          opacity: 1,
        }}
      />
      <div
        className="ambient-gradient"
        style={{
          width: "500px",
          height: "500px",
          background: "rgba(127, 90, 240, 0.05)",
          bottom: "-150px",
          left: "-150px",
          opacity: 1,
        }}
      />

      <ParticleBackground />

      <motion.div
        className="hero-badge"
        initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: "-100%" }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute",
          top: "120px",
          left: 0,
          zIndex: 10,
        }}
      >
        <span
          className="glass"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 20px 8px 16px",
            borderRadius: "0 100px 100px 0",
            fontSize: "0.85rem",
            fontWeight: 500,
            color: "var(--color-text-secondary)",
            borderLeft: "none",
          }}
        >
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "#4ADE80",
              boxShadow: "0 0 8px rgba(74, 222, 128, 0.5)",
            }}
          />
          Looking for opportunities
        </span>
      </motion.div>

      <div
        className="hero-content"
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          maxWidth: "900px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >


        {/* Name */}
        <motion.h1 className="text-display" style={{ marginBottom: "20px" }} {...fadeUp(0.2)}>
          Deepesh{" "}
          <span className="gradient-text">Mirpuri</span>
        </motion.h1>

        {/* Role */}
        <motion.p
          {...fadeUp(0.35)}
          style={{
            fontSize: "clamp(1rem, 2vw, 1.35rem)",
            color: "var(--color-text-secondary)",
            fontWeight: 500,
            marginBottom: "16px",
            letterSpacing: "0.05em",
          }}
        >
          AI&nbsp;&nbsp;•&nbsp;&nbsp;Machine Learning&nbsp;&nbsp;•&nbsp;&nbsp;Software Engineering
        </motion.p>

        {/* Tagline */}
        <motion.p
          {...fadeUp(0.45)}
          className="text-body-lg"
          style={{
            color: "var(--color-text-muted)",
            maxWidth: "650px",
            margin: "0 auto 40px",
          }}
        >
          Building intelligent systems that automate, analyze, and solve real-world problems.
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeUp(0.55)}
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "16px",
            justifyContent: "center",
            marginBottom: "48px",
          }}
        >
          <a href="#projects" className="btn-primary" style={{ textDecoration: "none" }}>
            <Eye size={18} /> View Projects
          </a>
          <a
            href="/resume.pdf"
            download
            className="btn-secondary"
            style={{ textDecoration: "none" }}
          >
            <Download size={18} /> Download Resume
          </a>
          <a href="#contact" className="btn-secondary" style={{ textDecoration: "none" }}>
            <Send size={18} /> Contact Me
          </a>
        </motion.div>

        {/* Social quick links */}
        <motion.div
          {...fadeUp(0.65)}
          style={{
            display: "flex",
            gap: "16px",
            justifyContent: "center",
          }}
        >
          {[
            {
              icon: <Mail size={20} />,
              href: "mailto:deepmirpuri7@gmail.com",
              label: "Email",
            },
            {
              icon: <Linkedin size={20} />,
              href: "https://linkedin.com/in/deepeshmirpuri",
              label: "LinkedIn",
            },
            {
              icon: <Github size={20} />,
              href: "https://github.com/deepmirpuri7",
              label: "GitHub",
            },
          ].map(({ icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              aria-label={label}
              className="hover-glow"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                border: "1px solid var(--color-border)",
                color: "var(--color-text-secondary)",
                textDecoration: "none",
                transition: "all var(--transition-base)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--color-accent)";
                e.currentTarget.style.color = "var(--color-icon-accent)";
                e.currentTarget.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--color-border)";
                e.currentTarget.style.color = "var(--color-text-secondary)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              {icon}
            </a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "32px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
        }}
      >
        <motion.div
          {...fadeUp(0.8)}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
            color: "var(--color-text-muted)",
          }}
        >
        <span style={{ fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          Scroll
        </span>
        <motion.div
          animate={prefersReducedMotion ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
        </motion.div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .hero-badge {
            top: 85px !important;
          }
          .hero-content {
            margin-top: 60px;
          }
        }
      `}</style>
    </section>
  );
}
