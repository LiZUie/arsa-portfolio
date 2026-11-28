import { describe, expect, it } from "vitest";
import {
  CERTIFICATIONS,
  PROJECTS,
  PORTFOLIO_PROFILE,
  replyToVisitorQuestion,
  TECH_STACK,
} from "@/data/portfolio";

describe("Arsa Portfolio Data & Setup", () => {
  it("contains 13 verified non-CV credentials across GCP, AWS, Huawei, and Cisco", () => {
    expect(CERTIFICATIONS).toHaveLength(13);
    expect(CERTIFICATIONS.filter((c) => c.issuerGroup === "gcp")).toHaveLength(2);
    expect(CERTIFICATIONS.filter((c) => c.issuerGroup === "aws")).toHaveLength(4);
    expect(CERTIFICATIONS.filter((c) => c.issuerGroup === "huawei")).toHaveLength(4);
    expect(CERTIFICATIONS.filter((c) => c.issuerGroup === "cisco")).toHaveLength(3);
    expect(TECH_STACK.frontend).toHaveLength(4);
    expect(TECH_STACK.backend).toHaveLength(5);
    expect(TECH_STACK.backend.some((t) => t.name === "Laravel")).toBe(true);
    expect(TECH_STACK.cloud).toHaveLength(5);
    expect(TECH_STACK.cloud.some((t) => t.name === "Docker")).toBe(true);
    expect(PROJECTS).toHaveLength(4);
    expect(PROJECTS.some((p) => p.id === "desa-wisata-karangtalun" && p.liveUrl === "/demos/karangtalun/index.html")).toBe(true);
    expect(PORTFOLIO_PROFILE.fullName).toBe("Muhammad Arsa Faturrahman Saleh");
    expect(PORTFOLIO_PROFILE.devtoUrl).toBe("https://dev.to/lizui");
    expect(CERTIFICATIONS.every((c) => !(c.assetPath ?? "").toLowerCase().includes("cv"))).toBe(true);
    expect(
      CERTIFICATIONS.filter((c) => Boolean(c.verifyUrl)).every((c) =>
        Boolean(c.verifyUrl?.startsWith("https://www.credly.com/badges/")),
      ),
    ).toBe(true);
  });

  it("answers visitor questions accurately without leaking CV claims", () => {
    expect(replyToVisitorQuestion("sertifikat apa saja?")).toContain("13 sertifikat");
    expect(replyToVisitorQuestion("google cloud ada?")).toContain("Google Cloud");
    expect(replyToVisitorQuestion("cisco ccna ada?")).toContain("Cisco Networking Academy");
    expect(replyToVisitorQuestion("proyek kamu apa?")).toContain("Visit Bantul Portal");
    expect(replyToVisitorQuestion("dimana cv?")).toContain("tahap setup");
  });
});
