import { describe, expect, it } from "vitest";
import {
  AWS_HANDS_ON_LABS,
  CERTIFICATIONS,
  FEATURED_AWS_LABS,
  PROJECTS,
  PORTFOLIO_PROFILE,
  replyToVisitorQuestion,
  TECH_STACK,
} from "@/data/portfolio";

describe("Arsa Portfolio Data & Setup", () => {
  it("contains 14 verified non-CV credentials across GCP, AWS, Huawei, and Cisco", () => {
    expect(CERTIFICATIONS).toHaveLength(14);
    expect(CERTIFICATIONS.filter((c) => c.issuerGroup === "gcp")).toHaveLength(2);
    expect(CERTIFICATIONS.filter((c) => c.issuerGroup === "aws")).toHaveLength(5);
    expect(CERTIFICATIONS.filter((c) => c.issuerGroup === "huawei")).toHaveLength(4);
    expect(CERTIFICATIONS.filter((c) => c.issuerGroup === "cisco")).toHaveLength(3);
    const restartBadge = CERTIFICATIONS.find((c) => c.id === "aws-restart-graduate");
    expect(restartBadge?.title).toBe("AWS re/Start Graduate");
    expect(restartBadge?.verifyUrl).toBe(
      "https://www.credly.com/badges/2c03375e-8fe4-49d1-ba76-3ab8f4505ce5/public_url",
    );
    expect(TECH_STACK.frontend).toHaveLength(4);
    expect(TECH_STACK.backend).toHaveLength(5);
    expect(TECH_STACK.backend.some((t) => t.name === "Laravel")).toBe(true);
    expect(TECH_STACK.cloud).toHaveLength(5);
    expect(TECH_STACK.cloud.some((t) => t.name === "Docker")).toBe(true);
    expect(PROJECTS).toHaveLength(5);
    expect(PROJECTS.some((p) => p.id === "desa-wisata-karangtalun" && p.liveUrl === "/demos/karangtalun/index.html")).toBe(true);
    expect(PROJECTS.some((p) => p.id === "lizui-fashion" && p.liveUrl === "/demos/lizui-fashion/index.html")).toBe(true);
    expect(PORTFOLIO_PROFILE.fullName).toBe("Muhammad Arsa Faturrahman Saleh");
    expect(PORTFOLIO_PROFILE.devtoUrl).toBe("https://dev.to/lizui");
    expect(PORTFOLIO_PROFILE.nextworkLibraryUrl).toBe("https://nextwork.ai/portfolio/muhammad-arsa/library");
    expect(CERTIFICATIONS.every((c) => !(c.assetPath ?? "").toLowerCase().includes("cv"))).toBe(true);
    expect(
      CERTIFICATIONS.filter((c) => Boolean(c.verifyUrl)).every((c) =>
        Boolean(c.verifyUrl?.startsWith("https://www.credly.com/badges/")),
      ),
    ).toBe(true);
  });

  it("contains 20 verified AWS hands-on labs from NextWork library and 6 featured highlights", () => {
    expect(AWS_HANDS_ON_LABS).toHaveLength(20);
    expect(FEATURED_AWS_LABS).toHaveLength(6);
    expect(AWS_HANDS_ON_LABS.filter((lab) => lab.track === "networking")).toHaveLength(9);
    expect(AWS_HANDS_ON_LABS.filter((lab) => lab.track === "database")).toHaveLength(5);
    expect(AWS_HANDS_ON_LABS.filter((lab) => lab.track === "kubernetes")).toHaveLength(4);
    expect(AWS_HANDS_ON_LABS.filter((lab) => lab.track === "iam")).toHaveLength(2);
    for (const lab of AWS_HANDS_ON_LABS) {
      expect(lab.libraryUrl).toBe(PORTFOLIO_PROFILE.nextworkLibraryUrl);
      expect(lab.services.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("answers visitor questions accurately without leaking CV claims", () => {
    expect(replyToVisitorQuestion("sertifikat apa saja?")).toContain("14 sertifikat");
    expect(replyToVisitorQuestion("sertifikat aws")).toContain("AWS re/Start Graduate");
    expect(replyToVisitorQuestion("kegiatan aws nextwork")).toContain("20 hands-on labs AWS");
    expect(replyToVisitorQuestion("google cloud ada?")).toContain("Google Cloud");
    expect(replyToVisitorQuestion("cisco ccna ada?")).toContain("Cisco Networking Academy");
    expect(replyToVisitorQuestion("proyek kamu apa?")).toContain("Visit Bantul Portal");
    expect(replyToVisitorQuestion("dimana cv?")).toContain("tahap setup");
  });
});
