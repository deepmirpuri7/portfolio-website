"use client";

import { Award } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { certifications } from "@/lib/certifications-data";

export default function Certifications() {
  return (
    <section
      id="certifications"
      style={{ padding: "var(--spacing-section) 0", position: "relative" }}
    >
      <div className="section-container">
        <SectionHeading
          title="Certifications & Training"
          subtitle="Continuous learning across AI, development, and design."
        />

        <ScrollReveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(300px, 100%), 1fr))",
              gap: "20px",
              maxWidth: "1000px",
              margin: "0 auto",
            }}
          >
            {certifications.map((cert, i) => (
              <ScrollReveal key={cert.id} delay={i * 0.06}>
                <div
                  className="glass hover-glow"
                  style={{
                    padding: "28px",
                    borderRadius: "20px",
                    transition: "all var(--transition-base)",
                    cursor: "default",
                    height: "100%",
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
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "14px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "rgba(255, 255, 255, 0.06)",
                      color: "var(--color-icon-accent)",
                      marginBottom: "16px",
                    }}
                  >
                    <Award size={24} />
                  </div>
                  <h3
                    style={{
                      fontSize: "1rem",
                      fontWeight: 700,
                      fontFamily: "var(--font-manrope)",
                      marginBottom: "8px",
                      lineHeight: 1.3,
                    }}
                  >
                    {cert.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--color-accent)",
                      fontWeight: 500,
                      marginBottom: cert.instructor ? "4px" : "0",
                    }}
                  >
                    {cert.provider}
                  </p>
                  {cert.instructor && (
                    <p
                      style={{
                        fontSize: "0.8rem",
                        color: "var(--color-text-muted)",
                      }}
                    >
                      Instructor: {cert.instructor}
                    </p>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
