"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { User, Briefcase, GraduationCap, Rocket } from "lucide-react";

export default function About() {
  const highlights = [
    { icon: <Briefcase size={20} />, label: "4 Internships", sublabel: "Across AI, ML & Backend" },
    { icon: <GraduationCap size={20} />, label: "BCA Graduate", sublabel: "Loyola College, First Class" },
    { icon: <Rocket size={20} />, label: "Production ML", sublabel: "Real systems, not tutorials" },
    { icon: <User size={20} />, label: "Open to Work", sublabel: "AI/ML & Backend roles" },
  ];

  return (
    <section
      id="about"
      style={{ padding: "var(--spacing-section) 0", position: "relative" }}
    >
      <div className="section-container">
        <SectionHeading
          title="About Me"
          subtitle="Building systems that ship, not just models that demo."
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "48px",
            maxWidth: "800px",
            margin: "0 auto",
          }}
        >
          <ScrollReveal delay={0.1}>
            <div
              className="text-body-lg"
              style={{
                color: "var(--color-text-secondary)",
                lineHeight: 1.8,
              }}
            >
              <p style={{ marginBottom: "20px" }}>
                I&apos;m a Computer Applications graduate with a focus on turning ML research into 
                working software. Across four internships — spanning telecom IVR systems, backend 
                automation, and classical ML pipelines — I&apos;ve consistently shipped real models 
                and tools that solve actual business problems, not classroom exercises.
              </p>
              <p style={{ marginBottom: "20px" }}>
                My strongest work sits at the intersection of machine learning and systems engineering: 
                building ML-powered intent classifiers for live telecom call flows, automating 
                operations workflows that save teams 10+ hours a week, and developing computer vision 
                systems that run at real-time speeds. I&apos;m equally comfortable training and tuning 
                models as I am designing the backend infrastructure that serves them.
              </p>
              <p>
                I&apos;m currently looking for an AI/ML or backend engineering role where I can 
                contribute to a team building production-grade, intelligent software — systems that 
                need to be reliable, fast, and actually useful.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "16px",
              }}
            >
              {highlights.map(({ icon, label, sublabel }, i) => (
                <div
                  key={i}
                  className="glass"
                  style={{
                    padding: "20px 24px",
                    borderRadius: "16px",
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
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
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "rgba(91, 140, 255, 0.1)",
                      color: "var(--color-accent)",
                      flexShrink: 0,
                    }}
                  >
                    {icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: "0.95rem",
                        color: "var(--color-text-primary)",
                      }}
                    >
                      {label}
                    </div>
                    <div
                      style={{
                        fontSize: "0.8rem",
                        color: "var(--color-text-muted)",
                      }}
                    >
                      {sublabel}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
