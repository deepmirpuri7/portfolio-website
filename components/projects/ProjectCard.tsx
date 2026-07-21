"use client";

import { motion } from "motion/react";
import { Lock, ExternalLink, Star, GitFork, ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects-data";
import type { GitHubRepo } from "@/lib/github";

interface ProjectCardProps {
  project: Project;
  repo: GitHubRepo | null;
  onClick: () => void;
  index: number;
}

export default function ProjectCard({
  project,
  repo,
  onClick,
  index,
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      <div
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick();
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`View details for ${project.title}`}
        className="glass hover-glow"
        style={{
          padding: "32px",
          borderRadius: "20px",
          cursor: "pointer",
          transition: "all var(--transition-base)",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          overflow: "hidden",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "var(--color-border-hover)";
          e.currentTarget.style.transform = "translateY(-6px) scale(1.01)";
          e.currentTarget.style.boxShadow = "var(--shadow-card-hover)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "var(--color-border)";
          e.currentTarget.style.transform = "translateY(0) scale(1)";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        {/* Category badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "16px",
          }}
        >
          <span
            style={{
              padding: "4px 12px",
              borderRadius: "6px",
              fontSize: "0.75rem",
              fontWeight: 600,
              background: "rgba(255, 255, 255, 0.06)",
              color: "var(--color-accent)",
              border: "1px solid var(--color-border-hover)",
            }}
          >
            {project.category}
          </span>
          <ArrowUpRight
            size={18}
            style={{ color: "var(--color-text-muted)", transition: "color 200ms" }}
          />
        </div>

        {/* Title */}
        <h3
          style={{
            fontSize: "1.25rem",
            fontWeight: 700,
            fontFamily: "var(--font-manrope)",
            marginBottom: "12px",
            lineHeight: 1.3,
          }}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p
          style={{
            fontSize: "0.88rem",
            color: "var(--color-text-secondary)",
            lineHeight: 1.6,
            marginBottom: "20px",
            flex: 1,
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {project.shortDescription}
        </p>

        {/* Result highlight */}
        <div
          style={{
            padding: "12px 16px",
            borderRadius: "12px",
            background: "rgba(255, 255, 255, 0.04)",
            border: "1px solid var(--color-border)",
            marginBottom: "20px",
            fontSize: "0.85rem",
            fontWeight: 600,
            color: "var(--color-accent)",
          }}
        >
          📊 {project.result}
        </div>

        {/* Tech tags */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "6px",
            marginBottom: "16px",
          }}
        >
          {project.techTags.map((tag) => (
            <span
              key={tag}
              style={{
                padding: "4px 10px",
                borderRadius: "6px",
                fontSize: "0.72rem",
                fontWeight: 500,
                background: "var(--color-bg-card)",
                color: "var(--color-text-muted)",
                border: "1px solid var(--color-border)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* GitHub info or proprietary badge */}
        <div
          style={{
            paddingTop: "16px",
            borderTop: "1px solid var(--color-border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {project.isProprietary ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "0.78rem",
                color: "var(--color-text-muted)",
              }}
            >
              <Lock size={13} />
              Built at Pulse Telesystems — code proprietary
            </div>
          ) : repo ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                fontSize: "0.78rem",
                color: "var(--color-text-muted)",
              }}
            >
              {repo.language && (
                <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <span
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background: "var(--color-accent)",
                    }}
                  />
                  {repo.language}
                </span>
              )}
              <span style={{ display: "flex", alignItems: "center", gap: "3px" }}>
                <Star size={12} /> {repo.stargazers_count}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "3px" }}>
                <GitFork size={12} /> {repo.forks_count}
              </span>
            </div>
          ) : (
            <a
              href="https://github.com/deepmirpuri7"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "0.78rem",
                color: "var(--color-accent)",
                textDecoration: "none",
              }}
            >
              <ExternalLink size={13} />
              View on GitHub
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
