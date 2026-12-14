// Central certifications data file — add a new object to `certifications` to display a new card.
// Required fields: title, organization, year, description.
// Optional fields (safe defaults applied automatically):
//   id, logo ("google-cloud" | "oracle" | "cisco" | "research-paper" | "conference"),
//   color (hex), verifyUrl (external link or local path under `public/certificates/`).
//
// Quick template for adding a new certification:
// {
//   title: "Certification Name",
//   organization: "Issuing Organization",
//   year: 2026,
//   logo: "conference",
//   color: "#6366f1",
//   verifyUrl: "/certificates/your-certificate.pdf",
//   description: "Short 1–2 sentence summary of what this credential covers.",
// },

export const certifications = [
  {
    id: 1,
    title: "Google Cloud Career Launchpad — Cloud Engineer Track",
    organization: "Google Cloud",
    year: 2025,
    logo: "google-cloud",
    color: "#4285f4",
    verifyUrl: "/certificates/google-cloud-engineer-certificate.pdf",
    description:
      "Completed all courses and hands-on labs in the Google Cloud Career Launchpad Cloud Engineer track (Issued Aug 2025).",
  },
  {
    id: 2,
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    organization: "Oracle University",
    year: 2025,
    logo: "oracle",
    color: "#f80000",
    verifyUrl: "/certificates/oracle-ai-foundations-certificate.pdf",
    description:
      "Oracle Certified Foundations Associate validating core AI, machine learning, and OCI concepts (Valid through Sep 2027).",
  },
  {
    id: 3,
    title: "Introduction to Cybersecurity",
    organization: "Cisco Networking Academy",
    year: 2025,
    logo: "cisco",
    color: "#1ba0d7",
    verifyUrl: "/certificates/cisco-cybersecurity-certificate.pdf",
    description:
      "Completed Cisco Networking Academy's Introduction to Cybersecurity covering cyber threats and security practices (Aug 2025).",
  },
  {
    id: 4,
    title: "Research Paper Presentation — NSSAFE-2025",
    organization: "AITR Indore & IIT Ropar CPS Lab",
    year: 2025,
    logo: "research-paper",
    color: "#10b981",
    verifyUrl: "/certificates/nssafe-2025-certificate.pdf",
    description:
      "Presented the research paper 'Krishi Setu: A Transparent Digital Platform Empowering Farmers' at the National Symposium NSSAFE-2025.",
  },
  {
    id: 5,
    title: "Research Poster Presentation — RAMSITA 2026",
    organization: "2nd International Conference (RAMSITA) · AITR",
    year: 2026,
    logo: "conference",
    color: "#8b5cf6",
    verifyUrl: "/certificates/ramsita-2026-certificate.pdf",
    description:
      "Awarded Certificate of Recognition for presenting the research poster on Krishi Setu at the 2nd International Conference RAMSITA.",
  },
];
