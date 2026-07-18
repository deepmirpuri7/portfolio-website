"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Award } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { certifications } from "@/lib/certifications-data";

export default function Certifications() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const itemsPerView = typeof window !== "undefined" && window.innerWidth < 768 ? 1 : 3;
  const maxIndex = Math.max(0, certifications.length - itemsPerView);

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;

    intervalRef.current = setInterval(next, 3500);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused, next, prefersReducedMotion]);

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
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            style={{ position: "relative" }}
          >
            {/* Navigation buttons */}
            <button
              onClick={prev}
              aria-label="Previous certification"
              style={{
                position: "absolute",
                left: "-20px",
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 10,
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                border: "1px solid var(--color-border)",
                background: "var(--color-bg-card)",
                color: "var(--color-text-secondary)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all var(--transition-fast)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--color-accent)";
                e.currentTarget.style.color = "var(--color-accent)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--color-border)";
                e.currentTarget.style.color = "var(--color-text-secondary)";
              }}
            >
              <ChevronLeft size={18} />
            </button>

            <button
              onClick={next}
              aria-label="Next certification"
              style={{
                position: "absolute",
                right: "-20px",
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 10,
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                border: "1px solid var(--color-border)",
                background: "var(--color-bg-card)",
                color: "var(--color-text-secondary)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all var(--transition-fast)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--color-accent)";
                e.currentTarget.style.color = "var(--color-accent)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--color-border)";
                e.currentTarget.style.color = "var(--color-text-secondary)";
              }}
            >
              <ChevronRight size={18} />
            </button>

            {/* Carousel track */}
            <div style={{ overflow: "hidden", borderRadius: "20px", padding: "4px 0" }}>
              <motion.div
                animate={{ x: `${-currentIndex * (100 / itemsPerView)}%` }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: "spring", damping: 30, stiffness: 300 }
                }
                style={{
                  display: "flex",
                  gap: "20px",
                }}
              >
                {certifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="glass"
                    style={{
                      minWidth: `calc(${100 / itemsPerView}% - ${(20 * (itemsPerView - 1)) / itemsPerView}px)`,
                      padding: "28px",
                      borderRadius: "20px",
                      transition: "all var(--transition-base)",
                      cursor: "default",
                      flexShrink: 0,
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
                        background: "rgba(91, 140, 255, 0.1)",
                        color: "var(--color-accent)",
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
                ))}
              </motion.div>
            </div>

            {/* Dots */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "8px",
                marginTop: "24px",
              }}
            >
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  style={{
                    width: currentIndex === i ? "24px" : "8px",
                    height: "8px",
                    borderRadius: "4px",
                    border: "none",
                    cursor: "pointer",
                    transition: "all var(--transition-base)",
                    background:
                      currentIndex === i
                        ? "var(--color-accent)"
                        : "var(--color-text-muted)",
                    opacity: currentIndex === i ? 1 : 0.4,
                  }}
                />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
