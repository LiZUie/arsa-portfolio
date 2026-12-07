export type IssuerGroup = "aws" | "huawei" | "cisco" | "gcp";

export type AwsLabTrack = "networking" | "database" | "kubernetes" | "iam";

export interface AwsHandsOnLab {
  id: string;
  title: string;
  track: AwsLabTrack;
  trackLabel: string;
  services: string[];
  libraryUrl: string;
  featured?: boolean;
}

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
  nextworkProfileUrl: "https://nextwork.ai/portfolio/muhammad-arsa",
  nextworkLibraryUrl: "https://nextwork.ai/portfolio/muhammad-arsa/library",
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
  { id: "certs", label: "14 Verified Credentials", icon: "award" },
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
    id: "aws-restart-graduate",
    dateLabel: "Dec 2026",
    issuer: "AWS TRAINING & CERTIFICATION",
    issuerGroup: "aws",
    title: "AWS re/Start Graduate",
    credentialCode: "2c03375e-8fe4-49d1-ba76-3ab8f4505ce5",
    verifyUrl: "https://www.credly.com/badges/2c03375e-8fe4-49d1-ba76-3ab8f4505ce5/public_url",
    assetType: "badge",
    summary:
      "Lulus program pelatihan intensif AWS re/Start untuk kesiapan karier cloud dengan pembelajaran berbasis skenario nyata, hands-on labs, dan coursework bersama mentor serta instruktur terakreditasi.",
    tags: ["AWS RE/START", "SCENARIO-BASED LEARNING", "HANDS-ON LABS"],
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
  {
    id: "lizui-fashion",
    title: "Lizui-Fashion Lookbook",
    subtitle: "Interactive 3D Rack & Streetwear Concept Store",
    imagePath: "/projects/lizui-fashion.png",
    repoUrl: "https://github.com/LiZUie/Lizui-Fashion",
    liveUrl: "/demos/lizui-fashion/index.html",
    summary:
      "Lookbook streetwear dan concept storefront interaktif berbasis rak besi 3D untuk 16 item lintas 7 kategori (Tops, Outerwear, Pants, Shoes, Bags, Caps, Socks) lengkap dengan Quick Inspect dan bag simulasi.",
    highlights: [
      "Rak 3D interaktif dengan rotasi spring Motion saat hover/keyboard serta modal zoom Front/Back dan hangtag varian warna.",
      "Micro-interaction di bawah anggaran 300ms (Motion physics, toast feedback, dan Web Haptics API).",
      "Dapat dicoba langsung live melalui /demos/lizui-fashion/index.html dari portofolio ini.",
    ],
    tags: ["REACT", "TYPESCRIPT", "MOTION", "LIVE DEMO"],
  },
];

const NEXTWORK_LIBRARY_URL = "https://nextwork.ai/portfolio/muhammad-arsa/library";

export const AWS_HANDS_ON_LABS: AwsHandsOnLab[] = [
  {
    id: "nw-vpc-endpoints",
    title: "VPC Endpoints",
    track: "networking",
    trackLabel: "VPC & Networking",
    services: ["Interface Endpoint", "PrivateLink"],
    libraryUrl: NEXTWORK_LIBRARY_URL,
    featured: true,
  },
  {
    id: "nw-access-s3-vpc",
    title: "Access S3 from a VPC",
    track: "networking",
    trackLabel: "VPC & Networking",
    services: ["Gateway Endpoint", "Amazon S3"],
    libraryUrl: NEXTWORK_LIBRARY_URL,
  },
  {
    id: "nw-vpc-flow-logs",
    title: "VPC Monitoring with Flow Logs",
    track: "networking",
    trackLabel: "VPC & Networking",
    services: ["VPC Flow Logs", "CloudWatch"],
    libraryUrl: NEXTWORK_LIBRARY_URL,
    featured: true,
  },
  {
    id: "nw-vpc-peering",
    title: "VPC Peering",
    track: "networking",
    trackLabel: "VPC & Networking",
    services: ["Peering Connection", "Route Tables"],
    libraryUrl: NEXTWORK_LIBRARY_URL,
  },
  {
    id: "nw-test-vpc-connectivity",
    title: "Testing VPC Connectivity",
    track: "networking",
    trackLabel: "VPC & Networking",
    services: ["Amazon VPC", "Network Diagnostics"],
    libraryUrl: NEXTWORK_LIBRARY_URL,
  },
  {
    id: "nw-launch-vpc-resources",
    title: "Launching VPC Resources",
    track: "networking",
    trackLabel: "VPC & Networking",
    services: ["Amazon EC2", "Public Subnet"],
    libraryUrl: NEXTWORK_LIBRARY_URL,
  },
  {
    id: "nw-private-subnet",
    title: "Creating a Private Subnet",
    track: "networking",
    trackLabel: "VPC & Networking",
    services: ["Private Subnet", "Network ACLs"],
    libraryUrl: NEXTWORK_LIBRARY_URL,
  },
  {
    id: "nw-vpc-traffic-security",
    title: "VPC Traffic Flow and Security",
    track: "networking",
    trackLabel: "VPC & Networking",
    services: ["Security Groups", "Route Tables"],
    libraryUrl: NEXTWORK_LIBRARY_URL,
  },
  {
    id: "nw-build-vpc",
    title: "Build a Virtual Private Cloud",
    track: "networking",
    trackLabel: "VPC & Networking",
    services: ["Amazon VPC", "Internet Gateway"],
    libraryUrl: NEXTWORK_LIBRARY_URL,
  },
  {
    id: "nw-k8s-deploy-backend",
    title: "Deploy Backend with Kubernetes",
    track: "kubernetes",
    trackLabel: "Kubernetes & EKS",
    services: ["Kubernetes", "Backend Service"],
    libraryUrl: NEXTWORK_LIBRARY_URL,
    featured: true,
  },
  {
    id: "nw-k8s-manifests",
    title: "Create Kubernetes Manifests",
    track: "kubernetes",
    trackLabel: "Kubernetes & EKS",
    services: ["YAML Manifests", "Pods & Services"],
    libraryUrl: NEXTWORK_LIBRARY_URL,
  },
  {
    id: "nw-k8s-setup-deployment",
    title: "Set Up Kubernetes Deployment",
    track: "kubernetes",
    trackLabel: "Kubernetes & EKS",
    services: ["Amazon EKS", "kubectl"],
    libraryUrl: NEXTWORK_LIBRARY_URL,
  },
  {
    id: "nw-k8s-launch-cluster",
    title: "Launch a Kubernetes Cluster",
    track: "kubernetes",
    trackLabel: "Kubernetes & EKS",
    services: ["Amazon EKS", "Cloud Compute"],
    libraryUrl: NEXTWORK_LIBRARY_URL,
  },
  {
    id: "nw-dynamodb-query",
    title: "Query Data with DynamoDB",
    track: "database",
    trackLabel: "Database & Storage",
    services: ["Amazon DynamoDB", "NoSQL Query"],
    libraryUrl: NEXTWORK_LIBRARY_URL,
    featured: true,
  },
  {
    id: "nw-dynamodb-load",
    title: "Load Data into DynamoDB",
    track: "database",
    trackLabel: "Database & Storage",
    services: ["Amazon DynamoDB", "AWS CLI"],
    libraryUrl: NEXTWORK_LIBRARY_URL,
  },
  {
    id: "nw-aurora-webapp",
    title: "Connect a Web App with Aurora",
    track: "database",
    trackLabel: "Database & Storage",
    services: ["Amazon Aurora", "Web Integration"],
    libraryUrl: NEXTWORK_LIBRARY_URL,
    featured: true,
  },
  {
    id: "nw-aurora-ec2",
    title: "Aurora Database with EC2",
    track: "database",
    trackLabel: "Database & Storage",
    services: ["Amazon Aurora", "Amazon EC2"],
    libraryUrl: NEXTWORK_LIBRARY_URL,
  },
  {
    id: "nw-s3-host-website",
    title: "Host a Website on Amazon S3",
    track: "database",
    trackLabel: "Database & Storage",
    services: ["Amazon S3", "Static Hosting"],
    libraryUrl: NEXTWORK_LIBRARY_URL,
  },
  {
    id: "nw-cloud-security-iam",
    title: "Cloud Security with AWS IAM",
    track: "iam",
    trackLabel: "IAM & Security",
    services: ["AWS IAM", "Policies & Roles"],
    libraryUrl: NEXTWORK_LIBRARY_URL,
    featured: true,
  },
  {
    id: "nw-setup-aws-account",
    title: "Set Up An AWS Account",
    track: "iam",
    trackLabel: "IAM & Security",
    services: ["AWS Account", "IAM Access"],
    libraryUrl: NEXTWORK_LIBRARY_URL,
  },
];

export const FEATURED_AWS_LABS: AwsHandsOnLab[] = [
  ...AWS_HANDS_ON_LABS.filter((lab) => lab.track === "kubernetes" && lab.featured),
  ...AWS_HANDS_ON_LABS.filter((lab) => lab.track === "database" && lab.featured),
  ...AWS_HANDS_ON_LABS.filter((lab) => lab.track === "networking" && lab.featured),
  ...AWS_HANDS_ON_LABS.filter((lab) => lab.track === "iam" && lab.featured),
];

export function replyToVisitorQuestion(rawInput: string): string {
  const q = rawInput.trim().toLowerCase();
  if (!q) {
    return "Silakan ketik pertanyaan seputar sertifikat AWS/Huawei/Cisco, kegiatan hands-on AWS di NextWork, proyek GitHub, tech stack, atau latar belakang kuliah Arsa.";
  }
  if (q.includes("siapa") || q.includes("who") || q.includes("arsa") || q.includes("profil")) {
    return `Ini portofolio ${PORTFOLIO_PROFILE.fullName}, mahasiswa ${PORTFOLIO_PROFILE.major} di ${PORTFOLIO_PROFILE.institution} yang fokus pada Next.js, AWS cloud serverless, serta jaringan Cisco.`;
  }
  if (
    q.includes("nextwork") ||
    q.includes("lab") ||
    q.includes("praktikum") ||
    q.includes("kegiatan aws") ||
    q.includes("vpc") ||
    q.includes("kubernetes") ||
    q.includes("aurora") ||
    q.includes("dynamodb")
  ) {
    return `Arsa telah mendokumentasikan ${AWS_HANDS_ON_LABS.length} hands-on labs AWS di NextWork (${PORTFOLIO_PROFILE.nextworkLibraryUrl}), meliputi konfigurasi Amazon VPC & Flow Logs, klaster Kubernetes (EKS), basis data Aurora & DynamoDB, static hosting Amazon S3, serta keamanan AWS IAM.`;
  }
  if (
    q.includes("sertif") ||
    q.includes("cert") ||
    q.includes("aws") ||
    q.includes("re/start") ||
    q.includes("restart") ||
    q.includes("gcp") ||
    q.includes("google") ||
    q.includes("huawei") ||
    q.includes("hcia") ||
    q.includes("cisco") ||
    q.includes("ccna")
  ) {
    return `Saat ini tercatat ${CERTIFICATIONS.length} sertifikat & badge terverifikasi: 2 dari Google Cloud (Cloud Computing Foundations: Infrastructure & Fundamentals), 5 dari AWS (AWS re/Start Graduate, Technical Essentials, Application Networking, Cloud Web Application Builder, Generative AI), 4 dari Huawei ICT Academy (Cloud Service V3.5, Cloud Computing V5.5, AI V4.0, Big Data V3.5), dan 3 dari Cisco Networking Academy (2x CCNA + Network Defense). Selain itu ada ${AWS_HANDS_ON_LABS.length} dokumentasi hands-on labs AWS di NextWork.`;
  }
  if (
    q.includes("proyek") ||
    q.includes("project") ||
    q.includes("karya") ||
    q.includes("bantul") ||
    q.includes("karangtalun") ||
    q.includes("kafe") ||
    q.includes("coffee") ||
    q.includes("fashion") ||
    q.includes("lizui") ||
    q.includes("bedrock")
  ) {
    return `Ada ${PROJECTS.length} proyek utama di portofolio ini: Desa Wisata Karangtalun (bisa langsung dibuka live demo), Visit Bantul Portal (Next.js + Leaflet), Lizui Coffee POS (Next.js + SQLite), Serverless CloudOps Agent (AWS Lambda + Amazon Bedrock Nova Micro), dan Lizui-Fashion Lookbook (React + Motion live demo rak 3D).`;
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
    return "Portofolio ini masih dalam tahap setup awal sehingga file CV belum dilampirkan. Kamu bisa mengecek GitHub @LiZUie, portofolio lab AWS di NextWork, tulisan teknis di dev.to/lizui, LinkedIn linkedin.com/in/muh-arsa, serta formulir kontak di bagian bawah.";
  }
  return `Saya Arsa Assistant. Kamu bisa bertanya tentang ${CERTIFICATIONS.length} sertifikat (termasuk AWS re/Start Graduate), ${AWS_HANDS_ON_LABS.length} hands-on labs AWS di NextWork, ${PROJECTS.length} proyek utama (${PROJECTS.map((p) => p.title).join(", ")}), tech stack, atau latar belakang Arsa di Sekolah Vokasi UGM.`;
}
