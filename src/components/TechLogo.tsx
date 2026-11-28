import React from "react";
import type { TechLogoKey } from "@/data/portfolio";

export function TechLogo({ logo }: { logo: TechLogoKey }) {
  switch (logo) {
    case "react":
      return (
        <svg viewBox="0 0 40 40" width="34" height="34" fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="3.4" fill="#087EA4" />
          <ellipse cx="20" cy="20" rx="15" ry="6" stroke="#087EA4" strokeWidth="1.9" />
          <ellipse cx="20" cy="20" rx="15" ry="6" stroke="#087EA4" strokeWidth="1.9" transform="rotate(60 20 20)" />
          <ellipse cx="20" cy="20" rx="15" ry="6" stroke="#087EA4" strokeWidth="1.9" transform="rotate(120 20 20)" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 40 40" width="34" height="34" fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="16" fill="var(--ap-ink)" />
          <path d="M14.5 27V13.2l13.2 16.5" stroke="var(--ap-bg)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M25.5 13v9.5" stroke="var(--ap-bg)" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 40 40" width="34" height="34" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="32" height="32" rx="6" fill="#3178C6" />
          <text
            x="20"
            y="26.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            fontSize="14.5"
            fontWeight="800"
          >
            TS
          </text>
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 40 40" width="34" height="34" fill="none" aria-hidden="true">
          <path
            d="M20 10c-4.5 0-7.3 2.2-8.4 6.7 1.7-2.2 3.6-3 5.9-2.5 1.3.3 2.2 1.2 3.3 2.3 1.7 1.7 3.7 3.7 8.2 3.7 4.5 0 7.3-2.2 8.4-6.7-1.7 2.2-3.6 3-5.9 2.5-1.3-.3-2.2-1.2-3.3-2.3C26.5 12 24.5 10 20 10ZM11.6 20.2c-4.5 0-7.3 2.2-8.4 6.7 1.7-2.2 3.6-3 5.9-2.5 1.3.3 2.2 1.2 3.3 2.3 1.7 1.7 3.7 3.7 8.2 3.7 4.5 0 7.3-2.2 8.4-6.7-1.7 2.2-3.6 3-5.9 2.5-1.3-.3-2.2-1.2-3.3-2.3-1.7-1.7-3.7-3.7-8.2-3.7Z"
            fill="#06B6D4"
          />
        </svg>
      );
    case "laravel":
      return (
        <svg viewBox="0 0 40 40" width="34" height="34" fill="none" aria-hidden="true">
          <path
            d="M8 12.5 14 9l6 3.5v8.2l5.5-3.2V12l5.5-3.2 5 2.9v9.5l-10.5 6.1v6.2L14 27.2v-7.5l-6-3.4v-3.8Z"
            stroke="#FF2D20"
            strokeWidth="2.1"
            strokeLinejoin="round"
            fill="rgba(255,45,32,0.1)"
          />
          <path d="M14 9v10.7l6 3.5m5.5-5.7v6.6L19.5 27.5" stroke="#FF2D20" strokeWidth="1.9" strokeLinejoin="round" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 40 40" width="34" height="34" fill="none" aria-hidden="true">
          <path d="M20 4.5 33.5 12.2v15.6L20 35.5 6.5 27.8V12.2L20 4.5Z" fill="#3C873A" />
          <text x="20" y="23.5" textAnchor="middle" fill="#FFFFFF" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="11.5" fontWeight="800">
            JS
          </text>
        </svg>
      );
    case "sqlite":
      return (
        <svg viewBox="0 0 40 40" width="34" height="34" fill="none" aria-hidden="true">
          <ellipse cx="20" cy="11" rx="11" ry="4.5" fill="#0F80CC" />
          <path d="M9 11v18c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5V11" stroke="#0F80CC" strokeWidth="2.2" fill="rgba(15,128,204,0.14)" />
          <path d="M9 17.5c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5" stroke="#0F80CC" strokeWidth="1.9" />
          <path d="M9 23.5c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5" stroke="#0F80CC" strokeWidth="1.9" />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 40 40" width="34" height="34" fill="none" aria-hidden="true">
          <rect x="5" y="7" width="30" height="26" rx="7" fill="#00618A" />
          <path d="M11 26c3-7 7.5-11 13-11 2.2 0 4 .8 5 2-2.8.5-4.5 2.4-5.4 5.5" stroke="#F29111" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="24" cy="16" r="1.5" fill="#FFFFFF" />
          <text x="12" y="29" fill="#FFFFFF" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="8" fontWeight="800">
            SQL
          </text>
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 40 40" width="34" height="34" fill="none" aria-hidden="true">
          <path d="M19.8 6c-5.2 0-4.9 2.3-4.9 2.3v3.5h5v1.3H12.5S8 12.6 8 18c0 5.4 3.9 5.2 3.9 5.2h2.3v-2.8s-.1-3.9 3.8-3.9h6.3s3.6.1 3.6-3.5V9.2S28.5 6 19.8 6Zm-2.7 2.2a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" fill="#3776AB" />
          <path d="M20.2 34c5.2 0 4.9-2.3 4.9-2.3v-3.5h-5v-1.3h7.4s4.5.5 4.5-4.9c0-5.4-3.9-5.2-3.9-5.2h-2.3v2.8s.1 3.9-3.8 3.9h-6.3s-3.6-.1-3.6 3.5v3.8S11.5 34 20.2 34Zm2.7-2.2a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2Z" fill="#F59E0B" />
        </svg>
      );
    case "aws":
      return (
        <svg viewBox="0 0 40 40" width="34" height="34" fill="none" aria-hidden="true">
          <text x="20" y="21" textAnchor="middle" fill="var(--ap-ink)" fontFamily="ui-sans-serif, system-ui, sans-serif" fontSize="13.5" fontWeight="800">
            aws
          </text>
          <path d="M9 26.5c6.5 4 15.5 4 21.5 0" stroke="#FF9900" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M27.5 24.5 31 26.4l-1.5 3.6" stroke="#FF9900" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "gcp":
      return (
        <svg viewBox="0 0 40 40" width="34" height="34" fill="none" aria-hidden="true">
          <path d="M25.5 14.2A9.2 9.2 0 0 0 12.2 16" stroke="#EA4335" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M12.2 16A8 8 0 0 0 13 30h4" stroke="#FBBC05" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M17 30h10.5a6.5 6.5 0 0 0 1-12.9" stroke="#34A853" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M28.5 17.1a7.2 7.2 0 0 0-3-2.9" stroke="#4285F4" strokeWidth="4.2" strokeLinecap="round" />
        </svg>
      );
    case "huawei":
      return (
        <svg viewBox="0 0 40 40" width="34" height="34" fill="none" aria-hidden="true">
          <path d="M20 27 16 10c1.2-.8 2.8-.8 4 0L20 27Z" fill="#CF0A2C" />
          <path d="M20 27 10.5 13c.8-1 2.2-1.4 3.5-1L20 27Z" fill="#CF0A2C" />
          <path d="M20 27 29.5 13c-.8-1-2.2-1.4-3.5-1L20 27Z" fill="#CF0A2C" />
          <path d="M20 27 6.5 19.5c.3-1.2 1.3-2 2.6-2L20 27Z" fill="#CF0A2C" />
          <path d="M20 27 33.5 19.5c-.3-1.2-1.3-2-2.6-2L20 27Z" fill="#CF0A2C" />
          <path d="M20 27 8.5 26.5c-.2-1 .3-2 1.3-2.4L20 27Z" fill="#CF0A2C" />
          <path d="M20 27 31.5 26.5c.2-1-.3-2-1.3-2.4L20 27Z" fill="#CF0A2C" />
        </svg>
      );
    case "cisco":
      return (
        <svg viewBox="0 0 40 40" width="34" height="34" fill="none" aria-hidden="true">
          <path d="M7 22v-4M12 24v-8M17 22v-5M22 25V12M27 22v-5M32 24v-8M36 22v-4" stroke="#049FD9" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 40 40" width="34" height="34" fill="none" aria-hidden="true">
          <path d="M12 19h4v4h-4v-4Zm5 0h4v4h-4v-4Zm5 0h4v4h-4v-4Zm-5-5h4v4h-4v-4Zm5 0h4v4h-4v-4Zm5 5h3.5c.8 0 1.4.4 1.8 1 .8-.3 1.7-.2 2.4.2-.3 1.1-1 2-2.1 2.4-1.2 4.9-4.7 8.4-11.2 8.4-6.9 0-11.4-3.7-11.4-10.3 0-1 .7-1.7 1.7-1.7h23.3" stroke="#2496ED" strokeWidth="1.9" strokeLinejoin="round" fill="rgba(36,150,237,0.12)" />
          <circle cx="13.5" cy="27" r="1.1" fill="#2496ED" />
        </svg>
      );
  }
}
