"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { skillCategories } from "@/lib/skills-data";
import {
  Code2,
  Brain,
  BookOpen,
  Database,
  Cloud,
  Cpu,
  Palette,
} from "lucide-react";
import type { ReactNode } from "react";

const iconMap: Record<string, ReactNode> = {
  Code2: <Code2 size={22} />,
  Brain: <Brain size={22} />,
  BookOpen: <BookOpen size={22} />,
  Database: <Database size={22} />,
  Cloud: <Cloud size={22} />,
  Cpu: <Cpu size={22} />,
  Palette: <Palette size={22} />,
};

export default function Skills() {
  return (
    <section
      id="skills"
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
          width: "500px",
          height: "500px",
          background: "rgba(127, 90, 240, 0.05)",
          top: "50%",
          left: "-200px",
          transform: "translateY(-50%)",
          opacity: 1,
        }}
      />

      <div className="section-container" style={{ position: "relative", zIndex: 1 }}>
        <SectionHeading
          title="Technical Skills"
          subtitle="Tools and technologies I work with every day."
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "24px",
          }}
        >
          {skillCategories.map((category, catIndex) => (
            <ScrollReveal key={category.name} delay={catIndex * 0.08}>
              <div
                className="glass hover-glow"
                style={{
                  padding: "28px",
                  borderRadius: "20px",
                  height: "100%",
                  transition: "all var(--transition-base)",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--color-border-hover)";
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "var(--shadow-card-hover)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--color-border)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "20px",
                  }}
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "rgba(255, 255, 255, 0.06)",
                      color: "var(--color-icon-accent)",
                    }}
                  >
                    {iconMap[category.icon]}
                  </div>
                  <h3
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: 700,
                      fontFamily: "var(--font-manrope)",
                    }}
                  >
                    {category.name}
                  </h3>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      style={{
                        padding: "6px 14px",
                        borderRadius: "8px",
                        fontSize: "0.82rem",
                        fontWeight: 500,
                        background: "var(--color-bg-card)",
                        color: "var(--color-text-secondary)",
                        border: "1px solid var(--color-border)",
                        transition: "all var(--transition-fast)",
                        cursor: "default",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = "var(--color-accent)";
                        e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.15)";
                        e.currentTarget.style.background = "rgba(255, 255, 255, 0.04)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "var(--color-text-secondary)";
                        e.currentTarget.style.borderColor = "var(--color-border)";
                        e.currentTarget.style.background = "var(--color-bg-card)";
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
