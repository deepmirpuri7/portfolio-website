"use client";

export default function SkeletonCard() {
  return (
    <div
      style={{
        borderRadius: "16px",
        padding: "24px",
        background: "var(--color-bg-card)",
        border: "1px solid var(--color-border)",
      }}
    >
      <div className="skeleton" style={{ height: "24px", width: "60%", marginBottom: "16px" }} />
      <div className="skeleton" style={{ height: "16px", width: "100%", marginBottom: "8px" }} />
      <div className="skeleton" style={{ height: "16px", width: "80%", marginBottom: "24px" }} />
      <div style={{ display: "flex", gap: "8px" }}>
        <div className="skeleton" style={{ height: "28px", width: "64px", borderRadius: "14px" }} />
        <div className="skeleton" style={{ height: "28px", width: "80px", borderRadius: "14px" }} />
        <div className="skeleton" style={{ height: "28px", width: "56px", borderRadius: "14px" }} />
      </div>
    </div>
  );
}
