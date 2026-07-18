"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const achievementMetrics = [
  { end: 500, suffix: "+", label: "Students Reached" },
  { end: 15, suffix: "+", label: "Awareness Campaigns" },
  { end: 92, suffix: "%", label: "Translation Accuracy" },
  { end: 88, suffix: "%", label: "Gesture Recognition Accuracy" },
  { end: 25, suffix: "%", label: "IVR Accuracy Gain" },
  { end: 30, suffix: "%", label: "Latency Reduction" },
  { end: 84, suffix: "%", label: "Avg. Model Accuracy" },
  { end: 30, suffix: "+", label: "FPS Real-Time CV", prefix: "" },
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
          background: "var(--color-accent)",
          bottom: "-200px",
          left: "50%",
          transform: "translateX(-50%)",
          opacity: 0.06,
        }}
      />

      <div className="section-container" style={{ position: "relative", zIndex: 1 }}>
        <SectionHeading
          title="Key Achievements"
          subtitle="Impact measured across projects, internships, and community work."
        />

        <ScrollReveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "24px",
              maxWidth: "1000px",
              margin: "0 auto",
            }}
          >
            {achievementMetrics.map((metric, i) => (
              <div
                key={metric.label}
                className="glass"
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
                  e.currentTarget.style.boxShadow = "var(--shadow-card-hover)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--color-border)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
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
        </ScrollReveal>
      </div>
    </section>
  );
}
