"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { Trophy, Medal } from "lucide-react";

const recognitionAwards = [
  {
    title: "4 Gold Medals — Debating Events",
    description: "Madras Christian College, Stella Maris College, Ethiraj College & DG Vaishnav College",
  },
  {
    title: "Silver Medal — Inter-Departmental Chess Tournament",
    description: "Loyola College (2nd place)",
  },
  {
    title: "Cultural Proficiency Medal",
    description: "FIT Loyola Association — consistent wins/participation across inter-departmental & college-level cultural events",
  },
  {
    title: "Silver Medal — Ethnic Ramp Walk",
    description: "Madras Christian College",
  },
  {
    title: "Silver Medal — Adzap",
    description: "DG Vaishnav College (Intercollegiate Event)",
  },
  {
    title: "Arduino Prototyping Workshop",
    description: "IIT Madras",
  },
];

const technicalMetrics = [
  { end: 30, suffix: "+", label: "Projects", prefix: "" },
  { end: 84, suffix: "%", label: "Avg. Model Accuracy" },
  { end: 88, suffix: "%", label: "Gesture-Recognition Accuracy" },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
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
          bottom: "-200px",
          left: "50%",
          transform: "translateX(-50%)",
          opacity: 1,
        }}
      />

      <div className="section-container" style={{ position: "relative", zIndex: 1 }}>
        <SectionHeading
          title="Key Achievements"
          subtitle="Impact measured across projects, internships, and extracurricular pursuits."
        />

        {/* Recognition & Awards */}
        <ScrollReveal>
          <div style={{ marginBottom: "64px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "28px",
                justifyContent: "center",
              }}
            >
              <Medal size={20} style={{ color: "var(--color-icon-accent)" }} />
              <h3
                style={{
                  fontSize: "1.15rem",
                  fontWeight: 700,
                  fontFamily: "var(--font-manrope)",
                  color: "var(--color-text-primary)",
                }}
              >
                Recognition & Awards
              </h3>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(300px, 100%), 1fr))",
                gap: "16px",
                maxWidth: "1000px",
                margin: "0 auto",
              }}
            >
              {recognitionAwards.map((award, i) => (
                <div
                  key={award.title}
                  className="glass hover-glow"
                  style={{
                    padding: "24px",
                    borderRadius: "16px",
                    transition: "all var(--transition-base)",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--color-border-hover)";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--color-border)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "14px",
                    }}
                  >
                    <div
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "10px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "rgba(255, 255, 255, 0.06)",
                        color: "var(--color-icon-accent)",
                        flexShrink: 0,
                        fontSize: "1rem",
                      }}
                    >
                      {i < 5 ? "🏅" : "🔧"}
                    </div>
                    <div>
                      <div
                        style={{
                          fontWeight: 600,
                          fontSize: "0.92rem",
                          color: "var(--color-text-primary)",
                          marginBottom: "4px",
                          lineHeight: 1.4,
                        }}
                      >
                        {award.title}
                      </div>
                      <div
                        style={{
                          fontSize: "0.8rem",
                          color: "var(--color-text-muted)",
                          lineHeight: 1.5,
                        }}
                      >
                        {award.description}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Technical Achievements */}
        <ScrollReveal delay={0.15}>
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "28px",
                justifyContent: "center",
              }}
            >
              <Trophy size={20} style={{ color: "var(--color-icon-accent)" }} />
              <h3
                style={{
                  fontSize: "1.15rem",
                  fontWeight: 700,
                  fontFamily: "var(--font-manrope)",
                  color: "var(--color-text-primary)",
                }}
              >
                Technical Achievements
              </h3>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: "24px",
                maxWidth: "1000px",
                margin: "0 auto",
                justifyContent: "center",
              }}
            >
              {technicalMetrics.map((metric, i) => (
                <div
                  key={metric.label}
                  className="glass hover-glow"
                  style={{
                    padding: "32px 20px",
                    borderRadius: "20px",
                    transition: "all var(--transition-base)",
                    cursor: "default",
                    animationDelay: `${i * 100}ms`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--color-border-hover)";
                    e.currentTarget.style.transform = "translateY(-4px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--color-border)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <AnimatedCounter
                    end={metric.end}
                    suffix={metric.suffix}
                    prefix={metric.prefix}
                    label={metric.label}
                    duration={2000 + i * 100}
                  />
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
