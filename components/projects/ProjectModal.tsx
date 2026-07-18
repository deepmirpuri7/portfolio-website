"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion } from "motion/react";
import {
  X,
  Lock,
  ExternalLink,
  Star,
  Target,
  Lightbulb,
  Wrench,
  Layers,
  Sparkles,
  TrendingUp,
  BookOpen,
  Rocket,
} from "lucide-react";
import type { Project } from "@/lib/projects-data";
import type { GitHubRepo } from "@/lib/github";

interface ProjectModalProps {
  project: Project;
  repo: GitHubRepo | null;
  onClose: () => void;
}

export default function ProjectModal({
  project,
  repo,
  onClose,
}: ProjectModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Focus trap and escape key
  useEffect(() => {
    previousFocusRef.current = document.activeElement as HTMLElement;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    // Focus the close button
    setTimeout(() => {
      const closeBtn = modalRef.current?.querySelector<HTMLElement>("#modal-close-btn");
      closeBtn?.focus();
    }, 100);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      previousFocusRef.current?.focus();
    };
  }, [onClose]);

  const handleOverlayClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose]
  );

  const SectionBlock = ({
    icon,
    title,
    children,
  }: {
    icon: React.ReactNode;
    title: string;
    children: React.ReactNode;
  }) => (
    <div style={{ marginBottom: "32px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: "12px",
        }}
      >
        <span style={{ color: "var(--color-accent)" }}>{icon}</span>
        <h3
          style={{
            fontSize: "1.05rem",
            fontWeight: 700,
            fontFamily: "var(--font-manrope)",
          }}
        >
          {title}
        </h3>
      </div>
      <div
        style={{
          fontSize: "0.9rem",
          color: "var(--color-text-secondary)",
          lineHeight: 1.7,
          paddingLeft: "32px",
        }}
      >
        {children}
      </div>
    </div>
  );

  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <motion.div
        ref={modalRef}
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 40 }}
        transition={{
          type: "spring",
          damping: 25,
          stiffness: 300,
        }}
        style={{
          width: "100%",
          maxWidth: "800px",
          maxHeight: "90vh",
          overflowY: "auto",
          background: "var(--color-bg-card)",
          border: "1px solid var(--color-border)",
          borderRadius: "24px",
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hero area */}
        <div
          style={{
            padding: "40px 40px 0",
            position: "relative",
          }}
        >
          {/* Close button */}
          <button
            id="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
            style={{
              position: "absolute",
              top: "16px",
              right: "16px",
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              border: "1px solid var(--color-border)",
              background: "var(--color-bg-primary)",
              color: "var(--color-text-secondary)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all var(--transition-fast)",
              zIndex: 2,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--color-accent)";
              e.currentTarget.style.color = "var(--color-accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--color-border)";
              e.currentTarget.style.color = "var(--color-text-secondary)";
            }}
          >
            <X size={18} />
          </button>

          {/* Category + Result */}
          <span
            style={{
              padding: "4px 12px",
              borderRadius: "6px",
              fontSize: "0.78rem",
              fontWeight: 600,
              background: "rgba(91, 140, 255, 0.1)",
              color: "var(--color-accent)",
              border: "1px solid rgba(91, 140, 255, 0.15)",
            }}
          >
            {project.category}
          </span>

          <h2
            style={{
              fontSize: "clamp(1.5rem, 3vw, 2rem)",
              fontWeight: 800,
              fontFamily: "var(--font-manrope)",
              margin: "16px 0 8px",
              lineHeight: 1.2,
              paddingRight: "48px",
            }}
          >
            {project.title}
          </h2>

          <p
            style={{
              fontSize: "0.95rem",
              color: "var(--color-text-secondary)",
              lineHeight: 1.6,
              marginBottom: "24px",
            }}
          >
            {project.shortDescription}
          </p>

          {/* Result highlight */}
          <div
            className="gradient-bg"
            style={{
              padding: "16px 24px",
              borderRadius: "14px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "32px",
            }}
          >
            <TrendingUp size={20} />
            <span
              style={{
                fontWeight: 700,
                fontSize: "1rem",
                color: "white",
              }}
            >
              {project.result}
            </span>
          </div>

          {/* Image placeholder */}
          <div
            style={{
              width: "100%",
              aspectRatio: "16/9",
              borderRadius: "16px",
              background:
                "linear-gradient(135deg, rgba(91, 140, 255, 0.1), rgba(127, 90, 240, 0.1))",
              border: "1px solid var(--color-border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--color-text-muted)",
              fontSize: "0.85rem",
              marginBottom: "32px",
            }}
          >
            {/* TODO: replace with real project screenshot */}
            Project Screenshot
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: "0 40px 40px" }}>
          <SectionBlock icon={<Sparkles size={18} />} title="Overview">
            <p>{project.overview}</p>
          </SectionBlock>

          <SectionBlock icon={<Target size={18} />} title="Problem Statement">
            <p>{project.problem}</p>
          </SectionBlock>

          <SectionBlock icon={<Lightbulb size={18} />} title="Solution">
            <p>{project.solution}</p>
          </SectionBlock>

          <SectionBlock icon={<Layers size={18} />} title="Technical Architecture">
            <p>{project.architecture}</p>
          </SectionBlock>

          <SectionBlock icon={<Wrench size={18} />} title="Technologies Used">
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  style={{
                    padding: "6px 14px",
                    borderRadius: "8px",
                    fontSize: "0.82rem",
                    fontWeight: 500,
                    background: "rgba(91, 140, 255, 0.08)",
                    color: "var(--color-accent)",
                    border: "1px solid rgba(91, 140, 255, 0.15)",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </SectionBlock>

          <SectionBlock icon={<Star size={18} />} title="Features">
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
              {project.features.map((f, i) => (
                <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                  <span
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: "var(--color-accent)",
                      marginTop: "8px",
                      flexShrink: 0,
                    }}
                  />
                  {f}
                </li>
              ))}
            </ul>
          </SectionBlock>

          <SectionBlock icon={<Target size={18} />} title="Challenges">
            <p>{project.challenges}</p>
          </SectionBlock>

          <SectionBlock icon={<BookOpen size={18} />} title="Lessons Learned">
            <p>{project.lessonsLearned}</p>
          </SectionBlock>

          <SectionBlock icon={<Rocket size={18} />} title="Future Improvements">
            <p>{project.futureImprovements}</p>
          </SectionBlock>

          {/* Action buttons */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              paddingTop: "24px",
              borderTop: "1px solid var(--color-border)",
            }}
          >
            {project.isProprietary ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "12px 20px",
                  borderRadius: "12px",
                  background: "rgba(119, 119, 119, 0.1)",
                  border: "1px solid var(--color-border)",
                  color: "var(--color-text-muted)",
                  fontSize: "0.88rem",
                  fontWeight: 500,
                }}
              >
                <Lock size={16} />
                Built at Pulse Telesystems — code proprietary
              </div>
            ) : repo ? (
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ textDecoration: "none", fontSize: "0.88rem", padding: "12px 24px" }}
              >
                <ExternalLink size={16} />
                View on GitHub
              </a>
            ) : (
              <a
                href="https://github.com/deepmirpuri7"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ textDecoration: "none", fontSize: "0.88rem", padding: "12px 24px" }}
              >
                <ExternalLink size={16} />
                View on GitHub
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
