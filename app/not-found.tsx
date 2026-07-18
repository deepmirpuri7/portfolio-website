"use client";

import { motion } from "motion/react";
import { Home, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient gradient */}
      <div
        className="ambient-gradient"
        style={{
          width: "500px",
          height: "500px",
          background: "var(--color-accent)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          opacity: 0.08,
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          textAlign: "center",
          position: "relative",
          zIndex: 1,
          maxWidth: "500px",
        }}
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, type: "spring", damping: 15 }}
          className="gradient-text"
          style={{
            fontSize: "8rem",
            fontWeight: 900,
            fontFamily: "var(--font-manrope)",
            lineHeight: 1,
            marginBottom: "16px",
            letterSpacing: "-0.05em",
          }}
        >
          404
        </motion.div>

        <h1
          style={{
            fontSize: "1.5rem",
            fontWeight: 700,
            fontFamily: "var(--font-manrope)",
            marginBottom: "12px",
          }}
        >
          Page not found
        </h1>

        <p
          style={{
            color: "var(--color-text-secondary)",
            fontSize: "1rem",
            lineHeight: 1.6,
            marginBottom: "32px",
          }}
        >
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you
          back on track.
        </p>

        <div
          style={{
            display: "flex",
            gap: "16px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Link href="/" className="btn-primary" style={{ textDecoration: "none" }}>
            <Home size={18} /> Back Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="btn-secondary"
            style={{ cursor: "pointer" }}
          >
            <ArrowLeft size={18} /> Go Back
          </button>
        </div>
      </motion.div>
    </div>
  );
}
