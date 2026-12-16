// lib/projects.ts
export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  category: string;
  image: string;
  description: string;
  /** Optional descriptive alt for the cover image. Falls back to `title`. */
  alt?: string;
  featured?: boolean;
  /** Long-form copy for the detail page */
  overview?: string;
  services?: string[];
  gallery?: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    slug: "dentists-at-the-place",
    title: "Dentists at the Place",
    client: "Healthcare",
    year: "2024",
    category: "Brand Identity · Web",
    image: "/images/dentists-at-the-place1.png",
    description:
      "A calm, clinical brand system and patient portal for a modern dental practice.",
    featured: true,
    overview:
      "Dentists at the Place needed a brand that felt medical without feeling cold. We built a soft, trustworthy identity system paired with a patient portal that makes booking and records feel effortless.",
    services: ["Brand Identity", "Design System", "Web App", "Patient Portal"],
    gallery: [
      "/images/dentists-at-the-place-1.png",
      "/images/dentists-at-the-place-2.png",
      "/images/dentists-at-the-place-3.png",
    ],
  },
  {
    slug: "konfidental",
    title: "Konfidental",
    client: "Fintech",
    year: "2024",
    category: "UI / UX · Web App",
    image: "/images/konfidental-clinic1.png",
    description:
      "A confidential document workflow reimagined as a frictionless product interface.",
    featured: true,
    overview:
      "Konfidental handles sensitive documents, so the interface had to earn trust at every step. We redesigned the entire workflow around clarity, permissions, and fast review.",
    services: ["Product Design", "UX Research", "Design System", "Web App"],
    gallery: ["/images/konfidental-1.png", "/images/konfidental-2.png"],
  },
  {
    slug: "32-studio",
    title: "32 Studio",
    client: "Creative Agency",
    year: "2024",
    category: "Identity · Motion",
    image: "/images/32tech.png",
    description: "A kinetic visual identity for a Nairobi-based creative studio.",
    featured: true,
    overview:
      "32 Studio wanted an identity that moved with them. We built a flexible logotype, motion language, and asset library the team can ship on any channel.",
    services: ["Brand Identity", "Motion Design", "Art Direction"],
    gallery: ["/images/32tech-1.png", "/images/32tech-2.png"],
  },
  {
    slug: "engsoft",
    title: "Engsoft",
    client: "Engineering SaaS",
    year: "2023",
    category: "Product Design · Web",
    image: "/images/engsoft1.png",
    description:
      "A developer-first dashboard for engineering teams shipping infrastructure.",
    overview:
      "Engsoft serves engineers, so the UI had to speak their language. We focused on density, keyboard-first flows, and real-time visibility into deployments.",
    services: ["Product Design", "Design System", "Frontend"],
    gallery: ["/images/engsoft-1.png"],
  },
  {
    slug: "vyee",
    title: "VYEE",
    client: "Lifestyle",
    year: "2023",
    category: "E-commerce · Brand",
    image: "/images/vyee1.png",
    description:
      "A bold commerce experience for a new generation of everyday essentials.",
    overview:
      "VYEE is a lifestyle brand built for the next generation. We created a high-contrast identity and a fast, editorial shopping experience.",
    services: ["Brand Identity", "E-commerce", "Web Design"],
    gallery: ["/images/vyee-1.png", "/images/vyee-2.png"],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}