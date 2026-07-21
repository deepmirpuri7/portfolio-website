"use client";

import { useEffect } from "react";

export default function MobileGlowHandler() {
  useEffect(() => {
    // Only run on mobile/tablet devices where hover might not be available
    if (window.matchMedia("(min-width: 1024px)").matches) return;

    const handleScroll = () => {
      const elements = document.querySelectorAll(".hover-glow");
      const centerY = window.innerHeight / 2;
      let closest: Element | null = null;
      let minDistance = Infinity;

      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const elCenterY = rect.top + rect.height / 2;
        const distance = Math.abs(centerY - elCenterY);
        
        if (distance < minDistance) {
          minDistance = distance;
          closest = el;
        }
      });

      elements.forEach((el) => {
        // Only trigger if the element is reasonably close to the center
        if (el === closest && minDistance < window.innerHeight * 0.4) {
          el.classList.add("mobile-glow-active");
        } else {
          el.classList.remove("mobile-glow-active");
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Trigger once on mount
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return null;
}
