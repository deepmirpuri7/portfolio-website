"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Heart, Users, BookOpen, Calendar } from "lucide-react";

export default function SocialImpact() {
  const impactItems = [
    {
      title: "BLOOM India (NGO)",
      role: "Media Team Head & Curriculum Development Executive",
      duration: "Apr – Dec",
      icon: <Heart size={24} />,
      description:
        "Led a team of 10 student volunteers on content development and designed 8 workshop modules on financial literacy, reaching 200+ participants across 5 locations. Combined media strategy with hands-on curriculum design to make financial concepts accessible to underserved communities.",
      metrics: [
        { value: "10", label: "Volunteers Led" },
        { value: "8", label: "Workshop Modules" },
        { value: "200+", label: "Participants Reached" },
        { value: "5", label: "Locations" },
      ],
    },
    {
      title: "Outreach Program",
      role: "Loyola College",
      duration: "9 months",
      icon: <Users size={24} />,
      description:
        "Organized educational support initiatives and awareness campaigns across schools and rural areas. Focused on bridging the educational gap by reaching underserved student populations through interactive and engaging outreach programs.",
      metrics: [
        { value: "500+", label: "Students Reached" },
        { value: "15+", label: "Awareness Campaigns" },
      ],
    },
  ];

  return (
    <section
      id="social-impact"
      style={{ padding: "var(--spacing-section) 0", position: "relative" }}
    >
      <div className="section-container">
        <SectionHeading
          title="Social Impact"
          subtitle="Giving back through education, outreach, and community empowerment."
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
            gap: "24px",
            maxWidth: "1000px",
            margin: "0 auto",
          }}
        >
          {impactItems.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.15}>
              <div
                className="glass"
                style={{
                  padding: "32px",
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
                {/* Icon + Title */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "16px",
                    marginBottom: "20px",
                  }}
                >
                  <div
                    style={{
                      width: "52px",
                      height: "52px",
                      borderRadius: "14px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "rgba(91, 140, 255, 0.1)",
                      color: "var(--color-accent)",
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <h3
                      style={{
                        fontSize: "1.15rem",
                        fontWeight: 700,
                        fontFamily: "var(--font-manrope)",
                        marginBottom: "4px",
                      }}
                    >
                      {item.title}
                    </h3>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        flexWrap: "wrap",
                        fontSize: "0.85rem",
                        color: "var(--color-text-muted)",
                      }}
                    >
                      <span
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                          color: "var(--color-accent)",
                          fontWeight: 500,
                        }}
                      >
                        <BookOpen size={13} />
                        {item.role}
                      </span>
                      <span style={{ color: "var(--color-border)" }}>•</span>
                      <span
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                        }}
                      >
                        <Calendar size={13} />
                        {item.duration}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--color-text-secondary)",
                    lineHeight: 1.7,
                    marginBottom: "24px",
                  }}
                >
                  {item.description}
                </p>

                {/* Metrics */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: `repeat(${item.metrics.length}, 1fr)`,
                    gap: "12px",
                    padding: "20px",
                    borderRadius: "14px",
                    background: "var(--color-bg-card)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  {item.metrics.map((m) => (
                    <div key={m.label} style={{ textAlign: "center" }}>
                      <div
                        className="gradient-text"
                        style={{
                          fontSize: "1.3rem",
                          fontWeight: 800,
                          fontFamily: "var(--font-manrope)",
                        }}
                      >
                        {m.value}
                      </div>
                      <div
                        style={{
                          fontSize: "0.72rem",
                          color: "var(--color-text-muted)",
                          fontWeight: 500,
                          marginTop: "2px",
                        }}
                      >
                        {m.label}
                      </div>
                    </div>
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
