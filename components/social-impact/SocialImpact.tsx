"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Heart, Users, BookOpen, Calendar } from "lucide-react";

export default function SocialImpact() {
  const impactItems = [
    {
      title: "BLOOM India (NGO)",
      roles: [
        {
          name: "Media Team Head",
          description:
            "Led a team of 10 student volunteers on content development, overseeing educational materials and workshop strategy.",
        },
        {
          name: "Curriculum Development Executive",
          description:
            "Researched and developed workshop curriculum that simplifies financial concepts through storytelling and digital media.",
        },
      ],
      duration: "Apr – Dec",
      icon: <Heart size={24} />,
      metrics: [
        { value: "10", label: "Volunteers Led" },
        { value: "8", label: "Workshops" },
        { value: "100+", label: "Participants Reached" },
      ],
    },
    {
      title: "Outreach Program",
      roles: [
        {
          name: "Loyola College",
          description:
            "Organized educational support initiatives and awareness campaigns across schools and rural areas. Focused on bridging the educational gap by reaching underserved populations through interactive and engaging outreach programs.",
        },
      ],
      duration: "9 months",
      icon: <Users size={24} />,
      metrics: [
        { value: "200+", label: "People Helped" },
        { value: "15+", label: "Awareness Campaigns" },
        { value: "30+", label: "Events Conducted" },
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
            gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))",
            gap: "24px",
            maxWidth: "1000px",
            margin: "0 auto",
          }}
        >
          {impactItems.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.15}>
              <div
                className="glass hover-glow"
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
                      background: "rgba(255, 255, 255, 0.06)",
                      color: "var(--color-icon-accent)",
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
                        fontSize: "0.85rem",
                        color: "var(--color-text-muted)",
                      }}
                    >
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

                {/* Roles */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                    marginBottom: "24px",
                  }}
                >
                  {item.roles.map((role) => (
                    <div key={role.name}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          color: "var(--color-accent)",
                          fontWeight: 600,
                          fontSize: "0.88rem",
                          marginBottom: "6px",
                        }}
                      >
                        <span style={{ color: "var(--color-icon-accent)", display: "flex" }}>
                          <BookOpen size={13} />
                        </span>
                        {role.name}
                      </div>
                      <p
                        style={{
                          fontSize: "0.88rem",
                          color: "var(--color-text-secondary)",
                          lineHeight: 1.7,
                        }}
                      >
                        {role.description}
                      </p>
                    </div>
                  ))}
                </div>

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
