export type IssuerGroup = "aws" | "huawei" | "cisco" | "gcp";

export interface CertificationItem {
  id: string;
  dateLabel: string;
  issuer: string;
  issuerGroup: IssuerGroup;
  title: string;
  credentialCode: string;
  assetPath?: string;
  verifyUrl?: string;
  assetType: "image" | "pdf" | "badge";
  summary: string;
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  imagePath: string;
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export type TechLogoKey =
  | "react"
  | "nextjs"
  | "typescript"
  | "tailwind"
  | "laravel"
  | "nodejs"
  | "sqlite"
  | "mysql"
  | "python"
  | "aws"
  | "gcp"
  | "huawei"
  | "cisco"
  | "docker";

export interface TechItem {
  name: string;
  logo: TechLogoKey;
  role: string;
}

export const PORTFOLIO_PROFILE = {
  brandMark: "ARSA.",
  shortName: "Arsa",
  fullName: "Muhammad Arsa Faturrahman Saleh",
  institution: "Sekolah Vokasi Universitas Gadjah Mada",
  major: "Teknologi Rekayasa Internet",
  portraitSrc: "/images/arsa-portrait.jpg",
  linkedinUrl: "https://www.linkedin.com/in/muh-arsa/",
  linkedinCertsUrl: "https://www.linkedin.com/in/muh-arsa/details/certifications/",
  githubUrl: "https://github.com/LiZUie",
  githubReposUrl: "https://github.com/LiZUie?tab=repositories",
  devtoUrl: "https://dev.to/lizui",
  setupContactEmail: "arsa@example.com",
  roles: [
    "Cloud & DevSecOps Builder",
    "Fullstack Web Developer",
    "Network & Infrastructure Explorer",
  ],
  heroBio:
    "Mahasiswa Teknologi Rekayasa Internet Sekolah Vokasi UGM yang membangun aplikasi web modern dengan Next.js serta mendalami arsitektur cloud AWS, Google Cloud, jaringan Cisco, dan otomasi Linux.",
  aboutWhoAmI:
    "Saya fokus membangun aplikasi web yang cepat, jelas strukturnya, dan nyaman dipakai dari ponsel hingga desktop, sambil memperdalam infrastruktur multi-cloud, jaringan, serta keamanan sistem.",
  aboutApproach:
    "Setiap proyek dikerjakan dari alur kebutuhan pengguna, menjaga konsistensi desain dan aksesibilitas, lalu mengujinya secara otomatis sebelum dirilis.",
  marqueeTop: "ARSA FATURRAHMAN • TEKNOLOGI REKAYASA INTERNET UGM • ",
  marqueeBottom: "AWS • GOOGLE CLOUD • HUAWEI ICT • CISCO CCNA • NEXT.JS • ",
} as const;

export const HERO_HIGHLIGHTS = [
  { id: "certs", label: "13 Verified Credentials", icon: "award" },
  { id: "focus", label: "Multi-Cloud · Network · Web", icon: "code" },
  { id: "campus", label: "Internet Eng. Tech — UGM", icon: "campus" },
] as const;

export const PERSONAL_DETAILS = [
  { label: "FULL NAME", value: PORTFOLIO_PROFILE.fullName },
  { label: "PROGRAM", value: PORTFOLIO_PROFILE.major },
  { label: "INSTITUTION", value: PORTFOLIO_PROFILE.institution },
  { label: "GITHUB", value: "github.com/LiZUie" },
  { label: "LINKEDIN", value: "linkedin.com/in/muh-arsa" },
  { label: "DEV.TO", value: "dev.to/lizui" },
] as const;

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "gcp-infra-in-google-cloud",
    dateLabel: "Nov 27, 2026",
    issuer: "GOOGLE CLOUD",
    issuerGroup: "gcp",
    title: "Google Cloud Computing Foundations: Infrastructure in Google Cloud",
    credentialCode: "Completion Badge · Google Cloud",
    assetType: "badge",
    summary:
      "Menyelesaikan fondasi infrastruktur di Google Cloud mencakup virtualisasi compute, penyimpanan cloud, jaringan VPC, dan konfigurasi layanan inti.",
    tags: ["GOOGLE CLOUD", "INFRASTRUCTURE", "VPC & COMPUTE"],
  },
  {
    id: "gcp-cloud-fundamentals",
    dateLabel: "Nov 16, 2026",
    issuer: "GOOGLE CLOUD",
    issuerGroup: "gcp",
    title: "Google Cloud Computing Foundations: Cloud Computing Fundamentals",
    credentialCode: "Completion Badge · Google Cloud",
    assetType: "badge",
    summary:
      "Memahami konsep dasar cloud computing, model layanan terkelola, keamanan dasar, serta ekosistem inti Google Cloud Platform.",
    tags: ["GOOGLE CLOUD", "CLOUD FUNDAMENTALS", "GCP"],
  },
  {
    id: "hcia-cloud-service-v35",
    dateLabel: "Nov 2026",
    issuer: "HUAWEI ICT ACADEMY",
    issuerGroup: "huawei",
    title: "HCIA-Cloud Service V3.5",
    credentialCode: "EBG20261116000014",
    assetPath: "/certs/hcia-cloud-service-v35.png",
    assetType: "image",
    summary:
      "Menyelesaikan studi dan evaluasi modul layanan cloud inti Huawei mencakup Cloud Applications dan komputasi awan.",
    tags: ["CLOUD APPLICATIONS", "KOMPUTASI CLOUD", "HUAWEI CLOUD"],
  },
  {
    id: "aws-app-networking",
    dateLabel: "Oct 2026 · Berlaku s/d Oct 2027",
    issuer: "AWS TRAINING & CERTIFICATION",
    issuerGroup: "aws",
    title: "AWS Application Networking Demonstrated",
    credentialCode: "985ea16c-7a30-4775-9916-19c7e2aaf13a",
    verifyUrl: "https://www.credly.com/badges/985ea16c-7a30-4775-9916-19c7e2aaf13a/public_url",
    assetType: "badge",
    summary:
      "Badge keterampilan AWS untuk perancangan konektivitas aplikasi terdistribusi, deployment jaringan, dan arsitektur layanan cloud.",
    tags: ["APPLICATION DEPLOYMENT", "APPLICATION ARCHITECTURE", "AWS"],
  },
  {
    id: "aws-academy-cloud-web-builder",
    dateLabel: "Oct 2026",
    issuer: "AMAZON WEB SERVICES (AWS)",
    issuerGroup: "aws",
    title: "AWS Academy Graduate - Cloud Web Application Builder",
    credentialCode: "04aff3ef-7f21-4117-96ec-39c3462b39c0",
    verifyUrl: "https://www.credly.com/badges/04aff3ef-7f21-4117-96ec-39c3462b39c0/public_url",
    assetType: "badge",
    summary:
      "Training badge pembangunan aplikasi web modern berbasis cloud-native architecture menggunakan layanan komputasi, API, dan penyimpanan AWS.",
    tags: ["CLOUD-NATIVE ARCHITECTURE", "WEB APPLICATION", "AWS ACADEMY"],
  },
  {
    id: "aws-educate-genai",
    dateLabel: "Oct 2026",
    issuer: "AMAZON WEB SERVICES (AWS)",
    issuerGroup: "aws",
    title: "AWS Educate Introduction to Generative AI",
    credentialCode: "9d9c405b-b372-4d6c-bb5d-760e3e55d048",
    verifyUrl: "https://www.credly.com/badges/9d9c405b-b372-4d6c-bb5d-760e3e55d048/public_url",
    assetType: "badge",
    summary:
      "Training badge dasar kecerdasan buatan generatif, foundation model, serta penerapan praktisnya di ekosistem AWS.",
    tags: ["GENERATIVE AI", "ARTIFICIAL INTELLIGENCE", "AWS EDUCATE"],
  },
  {
    id: "aws-technical-essentials",
    dateLabel: "Oct 2026",
    issuer: "AWS TRAINING & CERTIFICATION",
    issuerGroup: "aws",
    title: "AWS Technical Essentials",
    credentialCode: "Completed Oct 13, 2026",
    assetPath: "/certs/aws-technical-essentials.pdf",
    assetType: "pdf",
    summary:
      "Dasar arsitektur Amazon Web Services melalui AWS Skill Builder meliputi EC2, jaringan VPC, penyimpanan S3, serta kontrol akses IAM.",
    tags: ["AWS", "CLOUD INFRASTRUCTURE", "VPC & IAM", "S3"],
  },
  {
    id: "hcia-cloud-computing-v55",
    dateLabel: "Oct 2026",
    issuer: "HUAWEI ICT ACADEMY",
    issuerGroup: "huawei",
    title: "HCIA-Cloud Computing V5.5 Course",
    credentialCode: "20261015001938",
    assetPath: "/certs/hcia-cloud-computing-v55.png",
    assetType: "image",
    summary:
      "Mempelajari konsep dasar cloud computing, virtualisasi server, provisioning sumber daya, dan pengelolaan infrastruktur cloud.",
    tags: ["KOMPUTASI CLOUD", "VIRTUALIZATION", "COMPUTE"],
  },
  {
    id: "hcia-ai-v40",
    dateLabel: "Apr 2026",
    issuer: "HUAWEI ICT ACADEMY",
    issuerGroup: "huawei",
    title: "HCIA-AI V4.0 Course",
    credentialCode: "ICT20260420001062",
    assetPath: "/certs/hcia-ai-v4.png",
    assetType: "image",
    summary:
      "Kurikulum dasar kecerdasan buatan (AI) mencakup machine learning, pemodelan data, dan pengenalan arsitektur deep learning.",
    tags: ["KECERDASAN BUATAN (AI)", "MACHINE LEARNING", "DEEP LEARNING"],
  },
  {
    id: "hcia-big-data-v35",
    dateLabel: "Apr 2026",
    issuer: "HUAWEI ICT ACADEMY",
    issuerGroup: "huawei",
    title: "HCIA-Big Data V3.5 Course",
    credentialCode: "EBG20260409000057",
    assetPath: "/certs/hcia-big-data-v35.png",
    assetType: "image",
    summary:
      "Memahami fondasi pengolahan big data, penyimpanan terdistribusi, dan pemrosesan analitik volume data besar.",
    tags: ["BIG DATA", "DATA PROCESSING", "DISTRIBUTED SYSTEMS"],
  },
  {
    id: "ccna-switching-routing-wireless",
    dateLabel: "Jul 2025",
    issuer: "CISCO NETWORKING ACADEMY",
    issuerGroup: "cisco",
    title: "CCNA: Switching, Routing, and Wireless Essentials",
    credentialCode: "57c5cafe-2f7d-4613-91bc-e5f735dbd1ae",
    verifyUrl: "https://www.credly.com/badges/57c5cafe-2f7d-4613-91bc-e5f735dbd1ae/public_url",
    assetType: "badge",
    summary:
      "Konfigurasi VLAN, switching layer 2, inter-VLAN routing, keamanan switch, serta dasar jaringan nirkabel perusahaan.",
    tags: ["IP SOLUTIONS", "SWITCHING & ROUTING", "CISCO CCNA"],
  },
  {
    id: "ccna-intro-networks",
    dateLabel: "Dec 2024",
    issuer: "CISCO NETWORKING ACADEMY",
    issuerGroup: "cisco",
    title: "CCNA: Introduction to Networks",
    credentialCode: "56ffddd0-f7c4-4453-8b67-c913550706b8",
    verifyUrl: "https://www.credly.com/badges/56ffddd0-f7c4-4453-8b67-c913550706b8/public_url",
    assetType: "badge",
    summary:
      "Pemahaman fondasi model OSI/TCP-IP, pengalamatan IPv4/IPv6, subnetting, Ethernet, dan konfigurasi awal router serta switch.",
    tags: ["NETWORKING", "IP SOLUTIONS", "TCP/IP"],
  },
  {
    id: "cisco-network-defense",
    dateLabel: "Nov 2024",
    issuer: "CISCO NETWORKING ACADEMY",
    issuerGroup: "cisco",
    title: "Network Defense",
    credentialCode: "c8b99e59-226f-45e2-992b-ad9f4488575a",
    verifyUrl: "https://www.credly.com/badges/c8b99e59-226f-45e2-992b-ad9f4488575a/public_url",
    assetType: "badge",
    summary:
      "Prinsip pertahanan jaringan, konfigurasi firewall, keamanan aplikasi, pemantauan lalu lintas, dan mitigasi intrusi.",
    tags: ["FIREWALLS", "APPLICATION SECURITY", "NETWORK DEFENSE"],
  },
];

export const TECH_STACK = {
  frontend: [
    { name: "React", logo: "react", role: "Component UI Architecture" },
    { name: "Next.js", logo: "nextjs", role: "App Router & SSR Web Apps" },
    { name: "TypeScript", logo: "typescript", role: "Type-Safe Frontend & API" },
    { name: "Tailwind CSS", logo: "tailwind", role: "Responsive Styling System" },
  ] satisfies TechItem[],
  backend: [
    { name: "Laravel", logo: "laravel", role: "PHP MVC & REST Backend" },
    { name: "Node.js", logo: "nodejs", role: "Server Runtime & REST API" },
    { name: "SQLite", logo: "sqlite", role: "Embedded Relational DB" },
    { name: "MySQL", logo: "mysql", role: "Structured Query & Tables" },
    { name: "Python", logo: "python", role: "Scripting & Automation" },
  ] satisfies TechItem[],
  cloud: [
    { name: "AWS", logo: "aws", role: "Lambda, Bedrock, VPC & IAM" },
    { name: "Google Cloud", logo: "gcp", role: "Compute, VPC & Fundamentals" },
    { name: "Huawei Cloud", logo: "huawei", role: "Cloud Service, AI & Big Data" },
    { name: "Docker", logo: "docker", role: "Containerization & Compose" },
    { name: "Cisco Networking", logo: "cisco", role: "CCNA Routing & Firewall" },
  ] satisfies TechItem[],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "desa-wisata-karangtalun",
    title: "Desa Wisata Karangtalun",
    subtitle: "Portal Jejaring Wisata & UMKM Lokal",
    imagePath: "/projects/karangtalun.jpg",
    repoUrl: "https://github.com/LiZUie/Desa-Wisata-Karangtalun-Dummy-",
    liveUrl: "/demos/karangtalun/index.html",
    summary:
      "Portal jejaring desa wisata kawasan Karangtalun yang menghimpun profil desa wisata, atraksi alam dan budaya, paket kunjungan, serta produk suvenir warga lokal.",
    highlights: [
      "Dibangun dengan HTML5, CSS3 responsif, dan JavaScript interaktif (filter & mode gelap).",
      "Dilengkapi navigasi paket wisata, galeri suvenir UMKM warga, dan tata letak mobile drawer.",
      "Dapat dibuka langsung live melalui /demos/karangtalun/index.html dari portofolio ini.",
    ],
    tags: ["HTML5", "CSS3", "JAVASCRIPT", "LIVE DEMO"],
  },
  {
    id: "bantul-tourism",
    title: "Visit Bantul Portal",
    subtitle: "Web Pariwisata Kabupaten Bantul",
    imagePath: "/projects/bantul-tourism.png",
    repoUrl: "https://github.com/LiZUie/bantul-tourism",
    summary:
      "Portal wisata Kabupaten Bantul bergaya Wonderful Indonesia dengan peta interaktif multi-layer (Peta Jalan, Satelit, Google Maps) dan switcher bahasa ID-ID / ID-EN.",
    highlights: [
      "Peta interaktif Leaflet dengan filter wilayah dan kategori pengalaman secara real-time.",
      "Switcher bahasa dinamis ID-ID dan ID-EN tanpa reload halaman.",
      "Teruji otomatis lintas desktop & mobile dengan Vitest dan browser E2E.",
    ],
    tags: ["NEXT.JS", "TYPESCRIPT", "LEAFLET", "VITEST"],
  },
  {
    id: "lizui-coffee",
    title: "Lizui Coffee POS",
    subtitle: "Order Meja QR, Kasir & Dashboard Manajer",
    imagePath: "/projects/lizui-coffee.jpg",
    repoUrl: "https://github.com/LiZUie/Lizui-coffe",
    summary:
      "Sistem pemesanan kafe terintegrasi dalam satu aplikasi Next.js + SQLite: pesan meja dine-in & take away untuk pelanggan, kasir POS outlet, dan laporan KPI manajer.",
    highlights: [
      "Dukungan QR meja (?table=M03), keranjang cepat, dan lacak status pesanan.",
      "Panel kasir POS dengan kalkulator kembalian tunai, diskon, dan cetak struk.",
      "Dashboard manajer dengan grafik penjualan serta ekspor laporan CSV & PDF.",
    ],
    tags: ["NEXT.JS", "TYPESCRIPT", "NODE:SQLITE", "TAILWIND CSS"],
  },
  {
    id: "cloudops-agent",
    title: "Serverless CloudOps Agent",
    subtitle: "Terraform, FinOps & DevSecOps di Amazon Bedrock",
    imagePath: "/projects/cloudops-agent.svg",
    repoUrl:
      "https://github.com/LiZUie/No-Pipeline-No-Problem-An-Instant-Serverless-CloudOps-FinOps-DevSecOps-Agent-on-Amazon-Bedrock",
    liveUrl:
      "https://dev.to/lizui/no-pipeline-no-problem-building-an-instant-serverless-cloudops-finops-devsecops-agent-on-1oa7",
    liveLabel: "READ ARTICLE",
    summary:
      "Agen AI serverless di atas AWS Lambda dan Amazon Bedrock Nova Micro yang menghasilkan kode Terraform, menghitung estimasi biaya FinOps regional, dan memeriksa 6 pilar keamanan CIS.",
    highlights: [
      "Berjalan serverless di AWS Lambda tanpa server CI/CD tradisional.",
      "Menghasilkan konfigurasi Terraform HCL dan estimasi biaya cloud lintas region.",
      "Auto-remediasi celah keamanan mengacu pada 6 pilar CIS benchmark.",
    ],
    tags: ["AWS LAMBDA", "AMAZON BEDROCK", "TERRAFORM", "DEVSECOPS"],
  },
];

export function replyToVisitorQuestion(rawInput: string): string {
  const q = rawInput.trim().toLowerCase();
  if (!q) {
    return "Silakan ketik pertanyaan seputar sertifikat AWS/Huawei/Cisco, proyek GitHub, tech stack, atau latar belakang kuliah Arsa.";
  }
  if (q.includes("siapa") || q.includes("who") || q.includes("arsa") || q.includes("profil")) {
    return `Ini portofolio ${PORTFOLIO_PROFILE.fullName}, mahasiswa ${PORTFOLIO_PROFILE.major} di ${PORTFOLIO_PROFILE.institution} yang fokus pada Next.js, AWS cloud serverless, serta jaringan Cisco.`;
  }
  if (
    q.includes("sertif") ||
    q.includes("cert") ||
    q.includes("aws") ||
    q.includes("gcp") ||
    q.includes("google") ||
    q.includes("huawei") ||
    q.includes("hcia") ||
    q.includes("cisco") ||
    q.includes("ccna")
  ) {
    return `Saat ini tercatat ${CERTIFICATIONS.length} sertifikat & badge terverifikasi: 2 dari Google Cloud (Cloud Computing Foundations: Infrastructure & Fundamentals), 4 dari AWS (Technical Essentials, Application Networking, Cloud Web Application Builder, Generative AI), 4 dari Huawei ICT Academy (Cloud Service V3.5, Cloud Computing V5.5, AI V4.0, Big Data V3.5), dan 3 dari Cisco Networking Academy (2x CCNA + Network Defense).`;
  }
  if (
    q.includes("proyek") ||
    q.includes("project") ||
    q.includes("karya") ||
    q.includes("bantul") ||
    q.includes("karangtalun") ||
    q.includes("kafe") ||
    q.includes("coffee") ||
    q.includes("bedrock")
  ) {
    return `Ada ${PROJECTS.length} proyek utama di portofolio ini: Desa Wisata Karangtalun (bisa langsung dibuka live demo), Visit Bantul Portal (Next.js + Leaflet), Lizui Coffee POS (Next.js + SQLite), dan Serverless CloudOps Agent (AWS Lambda + Amazon Bedrock Nova Micro).`;
  }
  if (q.includes("stack") || q.includes("skill") || q.includes("bahasa") || q.includes("teknologi") || q.includes("laravel") || q.includes("docker")) {
    return "Tech stack Arsa terbagi tiga: Frontend (React, Next.js, TypeScript, Tailwind CSS), Backend (Laravel, Node.js, SQLite, MySQL, Python), serta Cloud, Container & Networking (AWS, Google Cloud, Huawei Cloud, Docker, dan Cisco Networking).";
  }
  if (
    q.includes("cv") ||
    q.includes("kontak") ||
    q.includes("contact") ||
    q.includes("linkedin") ||
    q.includes("github") ||
    q.includes("dev.to") ||
    q.includes("devto") ||
    q.includes("artikel")
  ) {
    return "Portofolio ini masih dalam tahap setup awal sehingga file CV belum dilampirkan. Kamu bisa mengecek GitHub @LiZUie, tulisan teknis di dev.to/lizui, LinkedIn linkedin.com/in/muh-arsa, serta formulir kontak di bagian bawah.";
  }
  return `Saya Arsa Assistant. Kamu bisa bertanya tentang ${CERTIFICATIONS.length} sertifikat AWS, Huawei ICT & Cisco, 3 proyek GitHub (${PROJECTS.map((p) => p.title).join(", ")}), tech stack, atau latar belakang Arsa di Sekolah Vokasi UGM.`;
}
