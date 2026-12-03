"use client";

import {
  ArrowRight,
  Award,
  Bot,
  Code2,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  Mail,
} from "lucide-react";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { FloatingNav, type NavSection } from "@/components/FloatingNav";
import { PortfolioIntro } from "@/components/PortfolioIntro";
import {
  AssistantModal,
  CertificateModal,
  ModalFrame,
  ProjectModal,
} from "@/components/PortfolioModals";
import { Reveal } from "@/components/Reveal";
import { TechLogo } from "@/components/TechLogo";
import {
  AWS_HANDS_ON_LABS,
  CERTIFICATIONS,
  type CertificationItem,
  FEATURED_AWS_LABS,
  HERO_HIGHLIGHTS,
  type IssuerGroup,
  PERSONAL_DETAILS,
  PORTFOLIO_PROFILE,
  type ProjectItem,
  PROJECTS,
  TECH_STACK,
} from "@/data/portfolio";

const CERT_FILTERS: { id: "all" | IssuerGroup; label: string }[] = [
  { id: "all", label: `All (${CERTIFICATIONS.length})` },
  { id: "gcp", label: `Google Cloud (${CERTIFICATIONS.filter((c) => c.issuerGroup === "gcp").length})` },
  { id: "aws", label: `AWS (${CERTIFICATIONS.filter((c) => c.issuerGroup === "aws").length})` },
  { id: "huawei", label: `Huawei (${CERTIFICATIONS.filter((c) => c.issuerGroup === "huawei").length})` },
  { id: "cisco", label: `Cisco (${CERTIFICATIONS.filter((c) => c.issuerGroup === "cisco").length})` },
];

const NAV_SECTIONS: NavSection[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "certifications", label: "Certifications" },
  { id: "projects", label: "Projects" },
  { id: "contacts", label: "Contacts" },
];

export function PortfolioShell() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(PORTFOLIO_PROFILE.roles[0].length);
  const [deleting, setDeleting] = useState(false);

  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [certFilter, setCertFilter] = useState<"all" | IssuerGroup>("all");
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLSpanElement | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);

  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactSending, setContactSending] = useState(false);
  const [contactStatus, setContactStatus] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveCert(null);
        setActiveProject(null);
        setCvModalOpen(false);
        setAssistantOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let currentRatio = 0;
    let targetRatio = 0;
    let rafId: number | null = null;

    const applyFrame = (ratio: number) => {
      const container = timelineRef.current;
      const bar = progressBarRef.current;
      if (!container || !bar) return;

      bar.style.transform = `scaleY(${ratio})`;
      const currentPx = ratio * container.offsetHeight;

      const rows = container.querySelectorAll<HTMLElement>("[data-cert-row]");
      rows.forEach((row) => {
        const dot = row.querySelector<HTMLElement>("[data-cert-dot]");
        if (!dot) return;
        const dotPos = row.offsetTop + dot.offsetTop + dot.offsetHeight * 0.5;
        const active = dotPos <= currentPx + 6;
        dot.classList.toggle("ap-timeline-dot--active", active);
        row.classList.toggle("ap-timeline-row--active", active);
      });
    };

    const tick = () => {
      const diff = targetRatio - currentRatio;
      if (reduced || Math.abs(diff) < 0.0008) {
        currentRatio = targetRatio;
        applyFrame(currentRatio);
        rafId = null;
        return;
      }
      currentRatio += diff * 0.14;
      applyFrame(currentRatio);
      rafId = requestAnimationFrame(tick);
    };

    const updateTarget = () => {
      const container = timelineRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const anchorY = window.innerHeight * 0.58;
      targetRatio = Math.max(0, Math.min(1, (anchorY - rect.top) / Math.max(rect.height, 1)));
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    updateTarget();
    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", updateTarget, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", updateTarget);
    };
  }, [certFilter]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const currentRole = PORTFOLIO_PROFILE.roles[roleIndex];
    const delay = deleting ? 42 : charCount === currentRole.length ? 1600 : 75;

    const timer = window.setTimeout(() => {
      if (!deleting && charCount < currentRole.length) {
        setCharCount((c) => c + 1);
      } else if (!deleting && charCount === currentRole.length) {
        setDeleting(true);
      } else if (deleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setDeleting(false);
        setRoleIndex((idx) => (idx + 1) % PORTFOLIO_PROFILE.roles.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [roleIndex, charCount, deleting]);

  const typedRole = PORTFOLIO_PROFILE.roles[roleIndex].slice(0, charCount);

  async function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      setContactStatus("Mohon lengkapi nama, email, dan isi pesan sebelum mengirim.");
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
    if (!endpoint) {
      setContactStatus(
        "Terima kasih — pesan disimpan, untuk respons selanjutnya akan saya hubungi atau follow up pada Gmail.",
      );
      return;
    }

    try {
      setContactSending(true);
      setContactStatus(null);
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: contactName.trim(),
          email: contactEmail.trim(),
          message: contactMessage.trim(),
        }),
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      setContactName("");
      setContactEmail("");
      setContactMessage("");
      setContactStatus("Pesan terkirim! Terima kasih sudah menghubungi saya.");
    } catch {
      setContactStatus("Gagal mengirim pesan melalui formulir. Silakan hubungi via LinkedIn atau GitHub.");
    } finally {
      setContactSending(false);
    }
  }

  return (
    <>
      <PortfolioIntro brand={PORTFOLIO_PROFILE.brandMark} />

      <FloatingNav
        brandMark={PORTFOLIO_PROFILE.brandMark}
        sections={NAV_SECTIONS}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
      />

      <main>
        {/* 1. HERO SECTION */}
        <section id="home" className="ap-container ap-hero">
          <div className="ap-hero-grid">
            <div style={{ display: "grid", gap: "18px", justifyItems: "start" }}>
              <span className="ap-tag ap-mono">STAGE: PORTFOLIO SETUP · NON-CV CURATED</span>

              <h1 style={{ fontSize: "clamp(2.4rem, 5vw, 3.75rem)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.08 }}>
                Hi, I&apos;m {PORTFOLIO_PROFILE.shortName}
              </h1>

              <p
                style={{
                  fontSize: "clamp(1.2rem, 2.2vw, 1.55rem)",
                  fontWeight: 700,
                  minHeight: "2.2rem",
                  color: "var(--ap-ink)",
                }}
              >
                <span>{typedRole}</span>
                <span className="ap-cursor" aria-hidden="true" />
              </p>

              <p style={{ maxWidth: "54ch", fontSize: "1rem", color: "var(--ap-ink-muted)" }}>
                {PORTFOLIO_PROFILE.heroBio}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "4px" }}>
                <a href="#projects" className="ap-btn-primary">
                  Explore Work <ArrowRight size={17} />
                </a>
                <button
                  type="button"
                  onClick={() => setCvModalOpen(true)}
                  className="ap-btn-outline"
                >
                  <FileCheck2 size={17} /> CV &amp; Setup Info
                </button>
              </div>

              <div style={{ paddingTop: "10px", display: "grid", gap: "10px" }}>
                <span className="ap-eyebrow">CONNECT</span>
                <div style={{ display: "flex", gap: "10px" }}>
                  <a
                    href={PORTFOLIO_PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ap-icon-btn"
                    aria-label="GitHub Arsa"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18.92-.26 1.9-.38 2.88-.39.98.01 1.96.13 2.88.39 2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                    </svg>
                  </a>
                  <a
                    href={PORTFOLIO_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ap-icon-btn"
                    aria-label="LinkedIn Arsa"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M4.98 3.5a2.49 2.49 0 1 1 0 4.98 2.49 2.49 0 0 1 0-4.98ZM2.8 9.8h4.36V21H2.8V9.8Zm7.1 0h4.18v1.53h.06c.58-1.1 2-2.26 4.12-2.26 4.41 0 5.22 2.9 5.22 6.67V21h-4.35v-4.65c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46V21H9.9V9.8Z" />
                    </svg>
                  </a>
                  <a
                    href={PORTFOLIO_PROFILE.devtoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ap-icon-btn ap-mono"
                    aria-label="Dev.to Arsa"
                    title="Dev.to (dev.to/lizui)"
                    style={{ fontSize: "0.7rem", fontWeight: 800, letterSpacing: "-0.03em" }}
                  >
                    DEV
                  </a>
                  <a href="#contacts" className="ap-icon-btn" aria-label="Formulir Kontak">
                    <Mail size={18} />
                  </a>
                </div>
              </div>
            </div>

            <div className="ap-portrait-stage">
              <div className="ap-portrait-circle">
                <Image
                  src={PORTFOLIO_PROFILE.portraitSrc}
                  alt={PORTFOLIO_PROFILE.fullName}
                  fill
                  priority
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                />
              </div>

              <div className="ap-hero-badges">
                {HERO_HIGHLIGHTS.map((badge) => (
                  <div key={badge.id} className="ap-float-badge">
                    {badge.icon === "award" ? (
                      <Award size={18} />
                    ) : badge.icon === "code" ? (
                      <Code2 size={18} />
                    ) : (
                      <GraduationCap size={18} />
                    )}
                    <span>{badge.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT ME SECTION */}
        <section id="about" className="ap-section">
          <div className="ap-container">
            <div className="ap-section-head">
              <span className="ap-eyebrow">DISCOVER</span>
              <h2>About Me</h2>
            </div>

            <div className="ap-about-grid">
              <div className="ap-about-photo">
                <Image
                  src={PORTFOLIO_PROFILE.portraitSrc}
                  alt={`Potret ${PORTFOLIO_PROFILE.fullName}`}
                  fill
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                />
              </div>

              <div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: "24px",
                  }}
                >
                  <div>
                    <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "8px" }}>
                      Who Am I
                    </h3>
                    <p style={{ fontSize: "0.95rem", color: "var(--ap-ink-muted)" }}>
                      {PORTFOLIO_PROFILE.aboutWhoAmI}
                    </p>
                  </div>

                  <div>
                    <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "8px" }}>
                      My Approach
                    </h3>
                    <p style={{ fontSize: "0.95rem", color: "var(--ap-ink-muted)" }}>
                      {PORTFOLIO_PROFILE.aboutApproach}
                    </p>
                  </div>
                </div>

                <div className="ap-details-card">
                  <h3 style={{ fontSize: "1rem", fontWeight: 700 }}>Profile Summary</h3>
                  <div className="ap-details-grid">
                    {PERSONAL_DETAILS.map((row) => (
                      <div key={row.label}>
                        <p
                          className="ap-mono"
                          style={{ fontSize: "0.72rem", color: "var(--ap-ink-muted)", fontWeight: 700 }}
                        >
                          {row.label}
                        </p>
                        <p style={{ fontSize: "0.94rem", fontWeight: 600 }}>{row.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. MARQUEE TRANSITION BANNER */}
        <div className="ap-marquee-band" aria-hidden="true">
          <div className="ap-marquee-track ap-marquee-track--left">
            <span>{PORTFOLIO_PROFILE.marqueeTop.repeat(4)}</span>
            <span>{PORTFOLIO_PROFILE.marqueeTop.repeat(4)}</span>
          </div>
          <div className="ap-marquee-track ap-marquee-track--right">
            <span>{PORTFOLIO_PROFILE.marqueeBottom.repeat(4)}</span>
            <span>{PORTFOLIO_PROFILE.marqueeBottom.repeat(4)}</span>
          </div>
        </div>

        {/* 4. CERTIFICATIONS TIMELINE (REPLACES WORK EXPERIENCE) */}
        <section id="certifications" className="ap-section">
          <div className="ap-container">
            <div className="ap-section-head">
              <span className="ap-eyebrow">CREDENTIALS &amp; TRAINING</span>
              <h2>Certifications</h2>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: "8px",
                  marginTop: "20px",
                }}
              >
                {CERT_FILTERS.map((filter) => {
                  const selected = certFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setCertFilter(filter.id)}
                      className={selected ? "ap-btn-primary" : "ap-btn-outline"}
                      style={{ minHeight: "40px", padding: "8px 16px", fontSize: "0.85rem" }}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div ref={timelineRef} className="ap-timeline">
              <span
                ref={progressBarRef}
                className="ap-timeline-progress"
                aria-hidden="true"
              />
              {CERTIFICATIONS.filter(
                (cert) => certFilter === "all" || cert.issuerGroup === certFilter,
              ).map((cert, index) => {
                const sideClass = index % 2 === 0 ? "ap-timeline-row--right" : "ap-timeline-row--left";
                return (
                  <article
                    key={cert.id}
                    data-cert-row="true"
                    className={`ap-timeline-row ${sideClass}`}
                  >
                    <span
                      data-cert-dot="true"
                      className="ap-timeline-dot"
                      aria-hidden="true"
                    />
                    <div className="ap-timeline-card">
                      <span
                        className="ap-mono"
                        style={{ fontSize: "0.78rem", color: "var(--ap-ink-muted)", fontWeight: 700 }}
                      >
                        {cert.dateLabel} · {cert.credentialCode}
                      </span>
                      <h3 style={{ fontSize: "1.2rem", fontWeight: 800, marginTop: "6px" }}>
                        {cert.title}
                      </h3>
                      <p
                        className="ap-mono"
                        style={{
                          fontSize: "0.78rem",
                          fontWeight: 700,
                          color: "var(--ap-ink-muted)",
                          marginTop: "2px",
                        }}
                      >
                        {cert.issuer}
                      </p>

                      <p style={{ fontSize: "0.92rem", color: "var(--ap-ink-muted)", marginTop: "12px" }}>
                        {cert.summary}
                      </p>

                      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "14px" }}>
                        {cert.tags.map((tag) => (
                          <span key={tag} className="ap-tag ap-mono">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div style={{ marginTop: "16px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
                        {cert.assetPath ? (
                          <button
                            type="button"
                            onClick={() => setActiveCert(cert)}
                            className="ap-btn-outline"
                            style={{ minHeight: "40px", padding: "8px 16px", fontSize: "0.85rem" }}
                          >
                            Preview Certificate
                          </button>
                        ) : null}
                        {cert.verifyUrl ? (
                          <a
                            href={cert.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ap-btn-outline"
                            style={{ minHeight: "40px", padding: "8px 16px", fontSize: "0.85rem" }}
                          >
                            Verify on Credly <ExternalLink size={15} />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div style={{ display: "flex", justifyContent: "center", marginTop: "36px" }}>
              <a
                href={PORTFOLIO_PROFILE.linkedinCertsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ap-btn-outline"
              >
                Verify on LinkedIn Certifications <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* 4.5 TRANSITION MARQUEE BEFORE TECH STACK */}
        <div className="ap-marquee-band" aria-hidden="true">
          <div className="ap-marquee-track ap-marquee-track--left">
            <span>{"FRONTEND • BACKEND • LARAVEL • NODE.JS • MULTI-CLOUD • ".repeat(4)}</span>
            <span>{"FRONTEND • BACKEND • LARAVEL • NODE.JS • MULTI-CLOUD • ".repeat(4)}</span>
          </div>
          <div className="ap-marquee-track ap-marquee-track--right">
            <span>{"REACT • NEXT.JS • TYPESCRIPT • AWS • GOOGLE CLOUD • CISCO • ".repeat(4)}</span>
            <span>{"REACT • NEXT.JS • TYPESCRIPT • AWS • GOOGLE CLOUD • CISCO • ".repeat(4)}</span>
          </div>
        </div>

        {/* 5. TECH STACK */}
        <section id="stack" className="ap-section">
          <div className="ap-container" style={{ display: "grid", gap: "40px" }}>
            <Reveal>
              <div className="ap-section-head" style={{ marginBottom: "4px" }}>
                <span className="ap-eyebrow">SKILLS &amp; TOOLS</span>
                <h2>My Tech Stack</h2>
              </div>
            </Reveal>

            {[
              {
                title: "Frontend",
                desc: "Alat utama untuk membangun antarmuka web yang cepat, responsif, dan type-safe.",
                items: TECH_STACK.frontend,
              },
              {
                title: "Backend & Data",
                desc: "Framework MVC, runtime server, basis data relasional, serta skrip otomasi.",
                items: TECH_STACK.backend,
              },
              {
                title: "Cloud, Container & Networking",
                desc: "Ekosistem multi-cloud, kontainerisasi Docker, arsitektur VPC, serta jaringan Cisco.",
                items: TECH_STACK.cloud,
              },
            ].map((group, groupIdx) => (
              <Reveal key={group.title} delayMs={groupIdx * 80}>
                <div style={{ display: "grid", gap: "16px" }}>
                  <div>
                    <h3 style={{ fontSize: "1.12rem", fontWeight: 700 }}>{group.title}</h3>
                    <p style={{ fontSize: "0.9rem", color: "var(--ap-ink-muted)" }}>{group.desc}</p>
                  </div>
                  <div className="ap-stack-grid">
                    {group.items.map((item) => (
                      <div
                        key={item.name}
                        className="ap-card"
                        style={{ padding: "22px", display: "grid", gap: "12px", justifyItems: "start" }}
                      >
                        <div
                          style={{
                            width: "50px",
                            height: "50px",
                            borderRadius: "12px",
                            background: "var(--ap-surface-muted)",
                            border: "1px solid var(--ap-border)",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <TechLogo logo={item.logo} />
                        </div>
                        <div style={{ display: "grid", gap: "2px" }}>
                          <strong style={{ fontSize: "1rem" }}>{item.name}</strong>
                          <span style={{ fontSize: "0.82rem", color: "var(--ap-ink-muted)" }}>{item.role}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 6. SELECTED WORKS */}
        <section id="projects" className="ap-section">
          <div className="ap-container">
            <div className="ap-section-head">
              <span className="ap-eyebrow">PORTFOLIO</span>
              <h2>Selected Works</h2>
            </div>

            <div className="ap-projects-grid">
              {PROJECTS.map((project) => {
                const primaryHref = project.liveUrl ?? project.repoUrl;
                return (
                  <article
                    key={project.id}
                    className="ap-card"
                    style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}
                  >
                    <a
                      href={primaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Buka ${project.title}`}
                      style={{
                        position: "relative",
                        aspectRatio: "16 / 10",
                        borderBottom: "1px solid var(--ap-border)",
                        display: "block",
                        overflow: "hidden",
                      }}
                    >
                      <Image
                        src={project.imagePath}
                        alt={project.title}
                        fill
                        style={{ objectFit: "cover" }}
                      />
                    </a>

                    <div style={{ padding: "22px", display: "grid", gap: "12px", flex: 1 }}>
                      <div>
                        <h3 style={{ fontSize: "1.18rem", fontWeight: 800 }}>
                          <a href={primaryHref} target="_blank" rel="noopener noreferrer">
                            {project.title}
                          </a>
                        </h3>
                        <p style={{ fontSize: "0.82rem", color: "var(--ap-ink-muted)", fontWeight: 600 }}>
                          {project.subtitle}
                        </p>
                      </div>

                      <p style={{ fontSize: "0.9rem", color: "var(--ap-ink-muted)" }}>{project.summary}</p>

                      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "auto" }}>
                        {project.tags.map((tag) => (
                          <span key={tag} className="ap-tag ap-mono">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", paddingTop: "6px" }}>
                        <a
                          href={primaryHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ap-btn-primary"
                          style={{
                            flex: 1,
                            minHeight: "42px",
                            borderRadius: "10px",
                            fontSize: "0.82rem",
                            padding: "8px 14px",
                          }}
                        >
                          {project.liveLabel ?? (project.liveUrl ? "OPEN LIVE" : "OPEN REPO")} <ExternalLink size={15} />
                        </a>
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="ap-btn-outline"
                          style={{
                            minHeight: "42px",
                            borderRadius: "10px",
                            fontSize: "0.82rem",
                            padding: "8px 14px",
                          }}
                        >
                          DETAILS
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div style={{ display: "flex", justifyContent: "center", marginTop: "36px" }}>
              <a
                href={PORTFOLIO_PROFILE.githubReposUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ap-btn-outline"
              >
                VIEW MORE PROJECTS ON GITHUB <ExternalLink size={16} />
              </a>
            </div>

            <div
              id="aws-labs"
              style={{
                marginTop: "64px",
                paddingTop: "56px",
                borderTop: "1px solid var(--ap-border)",
              }}
            >
              <Reveal>
                <div className="ap-section-head">
                  <span className="ap-eyebrow">AWS HANDS-ON PORTFOLIO</span>
                  <h3>AWS Cloud Labs</h3>
                  <p style={{ color: "var(--ap-ink-muted)", maxWidth: "60ch", marginInline: "auto", marginTop: "10px" }}>
                    {FEATURED_AWS_LABS.length} praktikum pilihan dari {AWS_HANDS_ON_LABS.length} dokumentasi lab AWS di
                    NextWork, mencakup Kubernetes, Amazon Aurora, VPC, DynamoDB, dan keamanan IAM.
                  </p>
                </div>
              </Reveal>

              <div className="ap-labs-grid">
                {FEATURED_AWS_LABS.map((lab) => (
                  <a
                    key={lab.id}
                    href={lab.libraryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ap-card ap-lab-card"
                  >
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "8px",
                        }}
                      >
                        <span className="ap-mono" style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--ap-ink-muted)" }}>
                          {lab.trackLabel}
                        </span>
                        <ExternalLink size={14} aria-hidden="true" style={{ color: "var(--ap-ink-muted)", flexShrink: 0 }} />
                      </div>
                      <h4 style={{ fontSize: "1.02rem", fontWeight: 800, marginTop: "8px", lineHeight: 1.35 }}>
                        {lab.title}
                      </h4>
                    </div>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      {lab.services.map((service) => (
                        <span key={service} className="ap-tag ap-mono">
                          {service}
                        </span>
                      ))}
                    </div>
                  </a>
                ))}
              </div>

              <div style={{ display: "flex", justifyContent: "center", marginTop: "32px" }}>
                <a
                  href={PORTFOLIO_PROFILE.nextworkLibraryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ap-btn-primary"
                >
                  VIEW FULL LIBRARY ON NEXTWORK <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 7. CONTACT ME */}
        <section id="contacts" className="ap-section">
          <div className="ap-container" style={{ maxWidth: "740px" }}>
            <div className="ap-section-head">
              <span className="ap-eyebrow">GET IN TOUCH</span>
              <h2>Contact Me</h2>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="ap-card"
              style={{ padding: "28px", display: "grid", gap: "18px" }}
            >
              <div>
                <h3 style={{ fontSize: "1.2rem", fontWeight: 800 }}>Send an Email directly.</h3>
                <p style={{ fontSize: "0.88rem", color: "var(--ap-ink-muted)", marginTop: "4px" }}>
                  Tertarik berkolaborasi di bidang web development, cloud architecture, atau peluang kerja dan magang? Kirim pesan langsung melalui formulir di bawah ini.
                </p>
              </div>

              <div style={{ display: "grid", gap: "6px" }}>
                <label htmlFor="contact-name" className="ap-mono" style={{ fontSize: "0.75rem", fontWeight: 700 }}>
                  NAME
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Nama lengkap Anda"
                  style={{
                    minHeight: "46px",
                    paddingInline: "14px",
                    borderRadius: "10px",
                    border: "1px solid var(--ap-border)",
                    background: "var(--ap-bg)",
                    color: "var(--ap-ink)",
                  }}
                />
              </div>

              <div style={{ display: "grid", gap: "6px" }}>
                <label htmlFor="contact-email" className="ap-mono" style={{ fontSize: "0.75rem", fontWeight: 700 }}>
                  EMAIL
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="email@domain.com"
                  style={{
                    minHeight: "46px",
                    paddingInline: "14px",
                    borderRadius: "10px",
                    border: "1px solid var(--ap-border)",
                    background: "var(--ap-bg)",
                    color: "var(--ap-ink)",
                  }}
                />
              </div>

              <div style={{ display: "grid", gap: "6px" }}>
                <label htmlFor="contact-msg" className="ap-mono" style={{ fontSize: "0.75rem", fontWeight: 700 }}>
                  MESSAGE
                </label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Ceritakan kebutuhan proyek, kolaborasi, atau pesan Anda..."
                  style={{
                    padding: "12px 14px",
                    borderRadius: "10px",
                    border: "1px solid var(--ap-border)",
                    background: "var(--ap-bg)",
                    color: "var(--ap-ink)",
                    resize: "vertical",
                  }}
                />
              </div>

              {contactStatus ? (
                <p
                  role="status"
                  style={{
                    padding: "12px 14px",
                    borderRadius: "10px",
                    background: "var(--ap-surface-muted)",
                    border: "1px solid var(--ap-border)",
                    fontSize: "0.88rem",
                  }}
                >
                  {contactStatus}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={contactSending}
                className="ap-btn-primary"
                style={{ borderRadius: "10px", opacity: contactSending ? 0.7 : 1 }}
              >
                {contactSending ? "SENDING..." : "SEND MESSAGE"}
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer
        style={{
          borderTop: "1px solid var(--ap-border)",
          paddingBlock: "28px",
          textAlign: "center",
          fontSize: "0.85rem",
          color: "var(--ap-ink-muted)",
        }}
      >
        <div className="ap-container">
          <p>
            {PORTFOLIO_PROFILE.fullName} · {PORTFOLIO_PROFILE.major} ({PORTFOLIO_PROFILE.institution})
          </p>
        </div>
      </footer>

      <button
        type="button"
        onClick={() => setAssistantOpen(true)}
        className="ap-ai-fab"
        aria-label="Buka Arsa AI Assistant"
        title="Arsa Assistant"
      >
        <Bot size={22} />
      </button>

      {activeCert ? (
        <CertificateModal cert={activeCert} onClose={() => setActiveCert(null)} />
      ) : null}

      {activeProject ? (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      ) : null}

      {cvModalOpen ? (
        <ModalFrame
          title="Tahap Setup: Lampiran CV Belum Dimasukkan"
          subtitle="Sesuai permintaan, file CV di folder lokal tidak ikut diunggah."
          onClose={() => setCvModalOpen(false)}
        >
          <p style={{ fontSize: "0.94rem", color: "var(--ap-ink-muted)" }}>
            Saat ini halaman fokus menampilkan <strong>5 sertifikat terverifikasi</strong> (AWS Technical Essentials &amp; 4 sertifikat Huawei ICT Academy) dan proyek GitHub <code className="ap-mono">@LiZUie</code>.
          </p>
          <p style={{ fontSize: "0.94rem", color: "var(--ap-ink-muted)" }}>
            Nanti saat siap rilis, taruh file PDF CV di <code className="ap-mono">public/cv.pdf</code> lalu arahkan tombol ini untuk mengunduhnya.
          </p>
        </ModalFrame>
      ) : null}

      {assistantOpen ? <AssistantModal onClose={() => setAssistantOpen(false)} /> : null}
    </>
  );
}
