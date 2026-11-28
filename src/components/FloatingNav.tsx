"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import React, { useEffect, useState } from "react";

export interface NavSection {
  id: string;
  label: string;
}

interface FloatingNavProps {
  brandMark: string;
  sections: NavSection[];
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

export function FloatingNav({
  brandMark,
  sections,
  theme,
  onToggleTheme,
}: FloatingNavProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const marker = window.scrollY + 150;
      let current = sections[0]?.id ?? "home";
      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= marker) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  return (
    <header className="ap-nav-wrap">
      <div style={{ width: "min(920px, 100%)", display: "grid", gap: "8px", pointerEvents: "none" }}>
        <nav className="ap-nav-pill" aria-label="Navigasi utama">
          <a
            href="#home"
            style={{ fontWeight: 800, fontSize: "1.05rem", letterSpacing: "-0.02em" }}
          >
            {brandMark}
          </a>

          <div className="ap-nav-links">
            {sections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={`ap-nav-link ${activeId === sec.id ? "ap-nav-link--active" : ""}`}
              >
                {sec.label}
              </a>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <button
              type="button"
              onClick={onToggleTheme}
              className="ap-icon-btn"
              aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              title={theme === "dark" ? "Mode Terang" : "Mode Gelap"}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="ap-icon-btn ap-mobile-menu-btn"
              aria-expanded={mobileOpen}
              aria-label="Buka menu navigasi"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        {mobileOpen ? (
          <div
            style={{
              pointerEvents: "auto",
              borderRadius: "20px",
              padding: "12px",
              background: "var(--ap-surface)",
              border: "1px solid var(--ap-border)",
              boxShadow: "var(--ap-shadow-float)",
              display: "grid",
              gap: "4px",
            }}
          >
            {sections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                onClick={() => setMobileOpen(false)}
                className={`ap-nav-link ${activeId === sec.id ? "ap-nav-link--active" : ""}`}
                style={{ minHeight: "44px", display: "flex", alignItems: "center" }}
              >
                {sec.label}
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </header>
  );
}
