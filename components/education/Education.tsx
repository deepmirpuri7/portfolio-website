"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { GraduationCap, MapPin, Trophy, School } from "lucide-react";

export default function Education() {
  const loyolaAchievements = [
    "Quality Assurance Cell Representative",
    "Assistant Class Representative",
    "Cultural Participation Award",
    "Silver Medal, Inter-Departmental Chess Tournament (2nd place)",
  ];

  const schoolAchievements = [
    "3rd Place — District Maths Olympiad",
    "2nd Place — District Science Olympiad",
    "2nd Place — District English Olympiad",
    "Top 10 District-Level Participant — Spell Bee",
    "Top 10 District-Level Participant — Talent Examination",
    "School Culturals Participant — Debating",
    "School Culturals Participant — Block and Tackle",
  ];

  return (
    <section
      id="education"
      style={{
        padding: "var(--spacing-section) 0",
        background: "var(--color-bg-secondary)",
        position: "relative",
      }}
    >
      <div className="section-container">
        <SectionHeading
          title="Education"
          subtitle="Academic foundation in Computer Applications."
        />

        <div
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          {/* Primary — Loyola College */}
          <ScrollReveal delay={0.1}>
            <div
              className="glass hover-glow"
              style={{
                padding: "32px",
                borderRadius: "20px",
                transition: "all var(--transition-base)",
                cursor: "default",
                position: "relative",
                overflow: "hidden",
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
              {/* Accent bar */}
              <div
                className="gradient-bg"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "3px",
                  borderRadius: "20px 20px 0 0",
                }}
              />

              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "20px",
                }}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "rgba(255, 255, 255, 0.06)",
                    color: "var(--color-icon-accent)",
                    flexShrink: 0,
                  }}
                >
                  <GraduationCap size={28} />
                </div>

                <div style={{ flex: 1 }}>
                  <h3
                    style={{
                      fontSize: "1.25rem",
                      fontWeight: 700,
                      fontFamily: "var(--font-manrope)",
                      marginBottom: "4px",
                    }}
                  >
                    Bachelor of Computer Applications (BCA)
                  </h3>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      color: "var(--color-accent)",
                      fontWeight: 600,
                      fontSize: "0.95rem",
                      marginBottom: "12px",
                    }}
                  >
                    <MapPin size={14} />
                    Loyola College
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <span
                      style={{
                        padding: "6px 14px",
                        borderRadius: "8px",
                        fontSize: "0.82rem",
                        fontWeight: 600,
                        background: "rgba(255, 255, 255, 0.06)",
                        color: "var(--color-accent)",
                        border: "1px solid var(--color-border-hover)",
                      }}
                    >
                      2023 – 2026
                    </span>
                    <span
                      style={{
                        padding: "6px 14px",
                        borderRadius: "8px",
                        fontSize: "0.82rem",
                        fontWeight: 600,
                        background: "rgba(74, 222, 128, 0.08)",
                        color: "#4ADE80",
                        border: "1px solid rgba(74, 222, 128, 0.15)",
                      }}
                    >
                      CGPA: 7.9/10 (GPA 3.16/4.0)
                    </span>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      color: "var(--color-text-secondary)",
                      fontSize: "0.88rem",
                      marginBottom: "20px",
                    }}
                  >
                    <Trophy size={15} style={{ color: "var(--color-icon-accent)" }} />
                    First Class with Distinction
                  </div>

                  {/* Achievements */}
                  <div
                    style={{
                      paddingTop: "4px",
                    }}
                  >
                    <ul
                      style={{
                        listStyle: "none",
                        padding: 0,
                        margin: 0,
                        display: "flex",
                        flexDirection: "column",
                        gap: "8px",
                      }}
                    >
                      {loyolaAchievements.map((achievement) => (
                        <li
                          key={achievement}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "10px",
                            fontSize: "0.88rem",
                            color: "var(--color-text-secondary)",
                            lineHeight: 1.5,
                          }}
                        >
                          <span
                            style={{
                              color: "var(--color-text-muted)",
                              fontSize: "0.9rem",
                            }}
                          >
                            ★
                          </span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Secondary — School */}
          <ScrollReveal delay={0.2}>
            <div
              className="glass hover-glow"
              style={{
                padding: "28px",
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
                  gap: "16px",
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
                    background: "var(--color-bg-card)",
                    color: "var(--color-text-muted)",
                    flexShrink: 0,
                  }}
                >
                  <School size={20} />
                </div>
                <div style={{ flex: 1 }}>
                  <h3
                    style={{
                      fontSize: "0.95rem",
                      fontWeight: 600,
                      marginBottom: "8px",
                    }}
                  >
                    Sindhi Model Sr. Sec. School
                  </h3>

                  {/* Board & Stream */}
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                      marginBottom: "12px",
                    }}
                  >
                    <span
                      style={{
                        padding: "4px 12px",
                        borderRadius: "6px",
                        fontSize: "0.78rem",
                        fontWeight: 600,
                        background: "rgba(255, 255, 255, 0.06)",
                        color: "var(--color-accent)",
                        border: "1px solid var(--color-border)",
                      }}
                    >
                      CBSE
                    </span>
                    <span
                      style={{
                        padding: "4px 12px",
                        borderRadius: "6px",
                        fontSize: "0.78rem",
                        fontWeight: 500,
                        background: "rgba(255, 255, 255, 0.04)",
                        color: "var(--color-text-secondary)",
                        border: "1px solid var(--color-border)",
                      }}
                    >
                      Commerce with Computer Science
                    </span>
                  </div>

                  {/* Percentages */}
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "12px",
                      fontSize: "0.82rem",
                      color: "var(--color-text-muted)",
                      marginBottom: "16px",
                    }}
                  >
                    <span>Class 12: 84%</span>
                    <span style={{ color: "var(--color-border)" }}>•</span>
                    <span>Class 10: 83%</span>
                  </div>

                  {/* Achievements */}
                  <div
                    style={{
                      paddingTop: "8px",
                    }}
                  >
                    <ul
                      style={{
                        listStyle: "none",
                        padding: 0,
                        margin: 0,
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                      }}
                    >
                      {schoolAchievements.map((achievement) => (
                        <li
                          key={achievement}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "10px",
                            fontSize: "0.85rem",
                            color: "var(--color-text-secondary)",
                            lineHeight: 1.5,
                          }}
                        >
                          <span
                            style={{
                              color: "var(--color-text-muted)",
                              fontSize: "0.9rem",
                            }}
                          >
                            ★
                          </span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
