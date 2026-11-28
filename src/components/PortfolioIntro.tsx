"use client";

import React, { useEffect, useState } from "react";

export function PortfolioIntro({ brand = "Arsa." }: { brand?: string }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setDone(true), reduced ? 60 : 720);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      className={`ap-intro-overlay ${done ? "ap-intro-overlay--done" : ""}`}
      aria-hidden={done}
    >
      <p style={{ fontSize: "2rem", fontWeight: 800, letterSpacing: "-0.03em" }}>{brand}</p>
      <p
        className="ap-mono"
        style={{
          fontSize: "0.72rem",
          letterSpacing: "0.24em",
          color: "var(--ap-ink-muted)",
          textTransform: "uppercase",
        }}
      >
        PORTFOLIO LOADING
      </p>
      <div className="ap-intro-bar">
        <span />
      </div>
    </div>
  );
}
