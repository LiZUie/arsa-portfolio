"use client";

import { ExternalLink, Send, X } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";
import {
  type CertificationItem,
  PORTFOLIO_PROFILE,
  type ProjectItem,
  replyToVisitorQuestion,
} from "@/data/portfolio";

interface ModalFrameProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}

export function ModalFrame({ title, subtitle, onClose, children }: ModalFrameProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1500,
        background: "rgba(11, 14, 20, 0.65)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "min(680px, 100%)",
          maxHeight: "90vh",
          overflowY: "auto",
          borderRadius: "20px",
          background: "var(--ap-surface)",
          border: "1px solid var(--ap-border)",
          boxShadow: "var(--ap-shadow-float)",
          padding: "24px",
          display: "grid",
          gap: "16px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: "12px" }}>
          <div>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 800 }}>{title}</h3>
            {subtitle ? (
              <p style={{ fontSize: "0.86rem", color: "var(--ap-ink-muted)", marginTop: "2px" }}>
                {subtitle}
              </p>
            ) : null}
          </div>
          <button type="button" onClick={onClose} className="ap-icon-btn" aria-label="Tutup dialog">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function CertificateModal({
  cert,
  onClose,
}: {
  cert: CertificationItem;
  onClose: () => void;
}) {
  return (
    <ModalFrame
      title={cert.title}
      subtitle={`${cert.issuer} · ${cert.dateLabel} · ${cert.credentialCode}`}
      onClose={onClose}
    >
      {cert.assetPath ? (
        <div
          style={{
            borderRadius: "12px",
            overflow: "hidden",
            border: "1px solid var(--ap-border)",
            background: "var(--ap-surface-muted)",
          }}
        >
          {cert.assetType === "image" ? (
            <Image
              src={cert.assetPath}
              alt={`Sertifikat ${cert.title}`}
              width={1200}
              height={1600}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          ) : (
            <object
              data={cert.assetPath}
              type="application/pdf"
              aria-label={`PDF ${cert.title}`}
              style={{ width: "100%", height: "440px", display: "block" }}
            >
              <div style={{ padding: "24px", textAlign: "center" }}>
                <p style={{ marginBottom: "12px" }}>
                  Pratinjau PDF langsung tidak didukung browser ini.
                </p>
                <a
                  href={cert.assetPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ap-btn-primary"
                >
                  Buka PDF Sertifikat <ExternalLink size={16} />
                </a>
              </div>
            </object>
          )}
        </div>
      ) : null}

      <p style={{ fontSize: "0.92rem", color: "var(--ap-ink-muted)" }}>{cert.summary}</p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "flex-end" }}>
        {cert.assetPath ? (
          <a
            href={cert.assetPath}
            target="_blank"
            rel="noopener noreferrer"
            className="ap-btn-outline"
          >
            Buka File Penuh <ExternalLink size={16} />
          </a>
        ) : null}
        <a
          href={PORTFOLIO_PROFILE.linkedinCertsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ap-btn-primary"
        >
          Verifikasi di LinkedIn <ExternalLink size={16} />
        </a>
      </div>
    </ModalFrame>
  );
}

export function ProjectModal({ project, onClose }: { project: ProjectItem; onClose: () => void }) {
  return (
    <ModalFrame title={project.title} subtitle={project.subtitle} onClose={onClose}>
      <div
        style={{
          borderRadius: "12px",
          overflow: "hidden",
          border: "1px solid var(--ap-border)",
          aspectRatio: "16 / 9",
          position: "relative",
        }}
      >
        <Image
          src={project.imagePath}
          alt={project.title}
          fill
          style={{ objectFit: "cover" }}
        />
      </div>

      <p style={{ fontSize: "0.95rem", color: "var(--ap-ink-muted)" }}>{project.summary}</p>

      <ul style={{ display: "grid", gap: "8px", paddingLeft: "18px", listStyle: "disc" }}>
        {project.highlights.map((item) => (
          <li key={item} style={{ fontSize: "0.9rem" }}>
            {item}
          </li>
        ))}
      </ul>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {project.tags.map((tag) => (
          <span key={tag} className="ap-tag ap-mono">
            {tag}
          </span>
        ))}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "flex-end" }}>
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={project.liveUrl ? "ap-btn-outline" : "ap-btn-primary"}
        >
          Buka Repository GitHub <ExternalLink size={16} />
        </a>
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ap-btn-primary"
          >
            {project.liveLabel === "READ ARTICLE" ? "Baca Artikel Dev.to" : "Buka Live Website"}{" "}
            <ExternalLink size={16} />
          </a>
        ) : null}
      </div>
    </ModalFrame>
  );
}

interface ChatMessage {
  sender: "bot" | "user";
  text: string;
}

const QUICK_PROMPTS = [
  "Siapa Arsa?",
  "Sertifikat apa saja?",
  "Proyek GitHub utama?",
  "Tech stack yang dipakai?",
];

export function AssistantModal({ onClose }: { onClose: () => void }) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "bot",
      text: "Halo! Saya Arsa Assistant. Ada yang ingin ditanyakan tentang sertifikat AWS/Huawei, proyek GitHub, atau profil Arsa?",
    },
  ]);

  function sendMessage(rawText: string) {
    const trimmed = rawText.trim();
    if (!trimmed) return;
    const reply = replyToVisitorQuestion(trimmed);
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: trimmed },
      { sender: "bot", text: reply },
    ]);
    setInput("");
  }

  return (
    <ModalFrame
      title="Arsa Assistant"
      subtitle="Online · Mode Setup (Data Profil & Sertifikat)"
      onClose={onClose}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {QUICK_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => sendMessage(prompt)}
            className="ap-tag"
            style={{ cursor: "pointer", minHeight: "34px", paddingInline: "12px" }}
          >
            {prompt}
          </button>
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gap: "10px",
          maxHeight: "280px",
          overflowY: "auto",
          padding: "12px",
          borderRadius: "12px",
          background: "var(--ap-surface-muted)",
          border: "1px solid var(--ap-border)",
        }}
      >
        {messages.map((msg, idx) => (
          <div
            key={`${msg.sender}-${idx}`}
            style={{
              justifySelf: msg.sender === "user" ? "end" : "start",
              maxWidth: "85%",
              padding: "10px 14px",
              borderRadius: "14px",
              fontSize: "0.9rem",
              background: msg.sender === "user" ? "var(--ap-accent)" : "var(--ap-surface)",
              color: msg.sender === "user" ? "var(--ap-accent-fg)" : "var(--ap-ink)",
              border: msg.sender === "user" ? "none" : "1px solid var(--ap-border)",
            }}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        style={{ display: "flex", gap: "8px" }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tanya tentang sertifikat, proyek, atau stack..."
          aria-label="Pertanyaan untuk Arsa Assistant"
          style={{
            flex: 1,
            minHeight: "44px",
            paddingInline: "14px",
            borderRadius: "12px",
            border: "1px solid var(--ap-border)",
            background: "var(--ap-surface)",
            color: "var(--ap-ink)",
          }}
        />
        <button type="submit" className="ap-btn-primary" aria-label="Kirim pesan" style={{ borderRadius: "12px" }}>
          <Send size={16} />
        </button>
      </form>
    </ModalFrame>
  );
}
