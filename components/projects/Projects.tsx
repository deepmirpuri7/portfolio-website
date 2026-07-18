"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import SkeletonCard from "@/components/ui/SkeletonCard";
import { projects, allTechTags } from "@/lib/projects-data";
import { matchRepoToProject, type GitHubRepo } from "@/lib/github";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loadingRepos, setLoadingRepos] = useState(true);

  useEffect(() => {
    async function loadRepos() {
      try {
        const res = await fetch("/api/github");
        if (res.ok) {
          const data = await res.json();
          setRepos(data.repos || []);
        }
      } catch {
        console.error("Failed to fetch GitHub repos");
      } finally {
        setLoadingRepos(false);
      }
    }
    loadRepos();
  }, []);

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.techTags.includes(activeFilter));

  const openProject = projects.find((p) => p.id === selectedProject);

  return (
    <section
      id="projects"
      style={{
        padding: "var(--spacing-section) 0",
        background: "var(--color-bg-secondary)",
        position: "relative",
      }}
    >
      {/* Ambient gradient */}
      <div
        className="ambient-gradient"
        style={{
          width: "600px",
          height: "600px",
          background: "var(--color-accent)",
          top: "-200px",
          right: "-200px",
          opacity: 0.05,
        }}
      />

      <div className="section-container" style={{ position: "relative", zIndex: 1 }}>
        <SectionHeading
          title="Featured Projects"
          subtitle="Real systems built to solve real problems — not tutorial clones."
        />

        {/* Filter tags */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            justifyContent: "center",
            marginBottom: "48px",
          }}
        >
          {["All", ...allTechTags].map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveFilter(tag)}
              style={{
                padding: "8px 18px",
                borderRadius: "100px",
                fontSize: "0.82rem",
                fontWeight: 600,
                border: "1px solid",
                borderColor:
                  activeFilter === tag
                    ? "var(--color-accent)"
                    : "var(--color-border)",
                background:
                  activeFilter === tag
                    ? "rgba(91, 140, 255, 0.1)"
                    : "transparent",
                color:
                  activeFilter === tag
                    ? "var(--color-accent)"
                    : "var(--color-text-secondary)",
                cursor: "pointer",
                transition: "all var(--transition-fast)",
              }}
              onMouseEnter={(e) => {
                if (activeFilter !== tag) {
                  e.currentTarget.style.borderColor = "var(--color-accent)";
                  e.currentTarget.style.color = "var(--color-accent)";
                }
              }}
              onMouseLeave={(e) => {
                if (activeFilter !== tag) {
                  e.currentTarget.style.borderColor = "var(--color-border)";
                  e.currentTarget.style.color = "var(--color-text-secondary)";
                }
              }}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Project grid */}
        {loadingRepos ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
              gap: "24px",
            }}
          >
            {[1, 2, 3].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
              gap: "24px",
            }}
          >
            {filteredProjects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                repo={matchRepoToProject(repos, project.repoKeywords)}
                onClick={() => setSelectedProject(project.id)}
                index={i}
              />
            ))}
          </div>
        )}

        {/* No results */}
        {!loadingRepos && filteredProjects.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "64px 24px",
              color: "var(--color-text-muted)",
            }}
          >
            <p>No projects match this filter.</p>
            <button
              onClick={() => setActiveFilter("All")}
              style={{
                marginTop: "16px",
                color: "var(--color-accent)",
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "0.9rem",
                textDecoration: "underline",
              }}
            >
              Show all projects
            </button>
          </div>
        )}
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {openProject && (
          <ProjectModal
            project={openProject}
            repo={matchRepoToProject(repos, openProject.repoKeywords)}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
