"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { experiences } from "@/lib/experience-data";
import { Briefcase, TrendingUp } from "lucide-react";

export default function Experience() {
  return (
    <section
      id="experience"
      style={{ padding: "var(--spacing-section) 0", position: "relative" }}
    >
      <div className="section-container">
        <SectionHeading
          title="Work Experience"
          subtitle="Four internships shipping real systems across AI, ML, and backend engineering."
        />

        <div style={{ maxWidth: "750px", margin: "0 auto", position: "relative" }}>
          {/* Timeline line */}
          <div
            style={{
              position: "absolute",
              left: "20px",
              top: "8px",
              bottom: "8px",
              width: "2px",
              background:
                "linear-gradient(to bottom, var(--color-accent), var(--color-accent-purple), transparent)",
              borderRadius: "1px",
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            {experiences.map((exp, i) => (
              <ScrollReveal key={exp.id} delay={i * 0.1}>
                <div style={{ paddingLeft: "56px", position: "relative" }}>
                  {/* Timeline dot */}
                  <div
                    style={{
                      position: "absolute",
                      left: "12px",
                      top: "24px",
                      width: "18px",
                      height: "18px",
                      borderRadius: "50%",
                      border: "3px solid var(--color-accent)",
                      background: "var(--color-bg-primary)",
                      zIndex: 2,
                    }}
                  >
                    {exp.status === "current" && (
                      <div
                        style={{
                          position: "absolute",
                          inset: "3px",
                          borderRadius: "50%",
                          background: "var(--color-accent)",
                        }}
                      />
                    )}
                  </div>

                  <div
                    className="glass"
                    style={{
                      padding: "28px",
                      borderRadius: "20px",
                      transition: "all var(--transition-base)",
                      cursor: "default",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "var(--color-border-hover)";
                      e.currentTarget.style.transform = "translateY(-2px)";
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
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: "8px",
                        marginBottom: "12px",
                      }}
                    >
                      <div>
                        <h3
                          style={{
                            fontSize: "1.15rem",
                            fontWeight: 700,
                            fontFamily: "var(--font-manrope)",
                            marginBottom: "4px",
                          }}
                        >
                          {exp.title}
                        </h3>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            color: "var(--color-accent)",
                            fontWeight: 600,
                            fontSize: "0.9rem",
                          }}
                        >
                          <Briefcase size={14} />
                          {exp.company}
                        </div>
                      </div>
                      <span
                        style={{
                          padding: "4px 14px",
                          borderRadius: "100px",
                          fontSize: "0.78rem",
                          fontWeight: 600,
                          background:
                            exp.status === "current"
                              ? "rgba(74, 222, 128, 0.1)"
                              : "rgba(91, 140, 255, 0.1)",
                          color:
                            exp.status === "current" ? "#4ADE80" : "var(--color-accent)",
                          border: `1px solid ${
                            exp.status === "current"
                              ? "rgba(74, 222, 128, 0.2)"
                              : "rgba(91, 140, 255, 0.2)"
                          }`,
                        }}
                      >
                        {exp.duration}
                      </span>
                    </div>

                    <ul
                      style={{
                        listStyle: "none",
                        padding: 0,
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                      }}
                    >
                      {exp.bullets.map((bullet, j) => {
                        const isMetric = /\d+%|\d+\+/.test(bullet);
                        return (
                          <li
                            key={j}
                            style={{
                              display: "flex",
                              alignItems: "flex-start",
                              gap: "10px",
                              fontSize: "0.9rem",
                              lineHeight: 1.6,
                              color: isMetric
                                ? "var(--color-text-primary)"
                                : "var(--color-text-secondary)",
                            }}
                          >
                            <span
                              style={{
                                marginTop: "4px",
                                flexShrink: 0,
                                color: isMetric
                                  ? "var(--color-accent)"
                                  : "var(--color-text-muted)",
                              }}
                            >
                              {isMetric ? (
                                <TrendingUp size={14} />
                              ) : (
                                <span
                                  style={{
                                    display: "block",
                                    width: "4px",
                                    height: "4px",
                                    borderRadius: "50%",
                                    background: "var(--color-text-muted)",
                                    marginTop: "4px",
                                  }}
                                />
                              )}
                            </span>
                            {isMetric ? <strong>{bullet}</strong> : bullet}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
