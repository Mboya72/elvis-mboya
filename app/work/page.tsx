// app/work/page.tsx
import { Navbar } from "@/components/navbar";
import Link from "next/link";

export const metadata = {
  title: "Work — Elvis Mboya Designs",
  description:
    "Selected projects in brand identity, interface design, and web development for brands, startups, and entrepreneurs.",
};

type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  category: string;
  image: string;
  description: string;
  featured?: boolean;
};

const projects: Project[] = [
  {
    slug: "dentists-at-the-place",
    title: "Dentists at the Place",
    client: "Healthcare",
    year: "2024",
    category: "Brand Identity · Web",
    image: "/images/dentists-at-the-place.png",
    description:
      "A calm, clinical brand system and patient portal for a modern dental practice.",
    featured: true,
  },
  {
    slug: "konfidental",
    title: "Konfidental",
    client: "Fintech",
    year: "2024",
    category: "UI / UX · Web App",
    image: "/images/konfidental.png",
    description:
      "A confidential document workflow reimagined as a frictionless product interface.",
    featured: true,
  },
  {
    slug: "32-studio",
    title: "32 Studio",
    client: "Creative Agency",
    year: "2024",
    category: "Identity · Motion",
    image: "/images/32tech.png",
    description:
      "A kinetic visual identity for a Nairobi-based creative studio.",
    featured: true,
  },
  {
    slug: "engsoft",
    title: "Engsoft",
    client: "Engineering SaaS",
    year: "2023",
    category: "Product Design · Web",
    image: "/images/engsoft.png",
    description:
      "A developer-first dashboard for engineering teams shipping infrastructure.",
  },
  {
    slug: "vyee",
    title: "VYEE",
    client: "Lifestyle",
    year: "2023",
    category: "E-commerce · Brand",
    image: "/images/vyee.png",
    description:
      "A bold commerce experience for a new generation of everyday essentials.",
  },
];

export default function Work() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <div className="w-full min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="nav-wrapper">
        <Navbar />
      </div>

      {/* HERO */}
      <section className="px-[4vw] pt-10 pb-20 w-full">
        <div className="flex items-end justify-between border-b border-[var(--foreground)]/15 pb-6 mb-10">
          <p className="text-sm uppercase tracking-[0.2em] text-[var(--main)]">
            Work
          </p>
          <p className="text-sm text-[var(--foreground)]/50">
            {projects.length.toString().padStart(2, "0")} projects
          </p>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold leading-[0.95] tracking-tight max-w-5xl">
          Selected projects,
          <br />
          built with{" "}
          <span className="text-[var(--main)]">intent.</span>
        </h1>
        <p className="mt-10 text-lg md:text-xl text-[var(--foreground)]/70 max-w-2xl leading-relaxed">
          A curated set of brand systems, product interfaces, and web
          experiences — designed with clarity, coded with precision, and shipped
          for real-world use.
        </p>
      </section>

      {/* FEATURED */}
      <section className="px-[4vw] pb-20 w-full">
        <div className="flex items-end justify-between border-b border-[var(--foreground)]/15 pb-4 mb-10">
          <h2 className="text-2xl md:text-4xl font-semibold">Featured</h2>
          <span className="text-sm text-[var(--foreground)]/50">
            Handpicked
          </span>
        </div>

        <div className="grid grid-cols-1 gap-16">
          {featured.map((project, index) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="group block w-full"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                {/* Meta */}
                <div className="lg:col-span-3 order-2 lg:order-1">
                  <p className="text-sm uppercase tracking-[0.18em] text-[var(--main)] mb-2">
                    {String(index + 1).padStart(2, "0")} / {project.year}
                  </p>
                  <h3 className="text-2xl md:text-3xl font-semibold leading-tight mb-3 group-hover:text-[var(--main)] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[var(--foreground)]/60 mb-4">
                    {project.category}
                  </p>
                  <p className="text-base text-[var(--foreground)]/70 max-w-sm">
                    {project.description}
                  </p>
                </div>

                {/* Image */}
                <div className="lg:col-span-9 order-1 lg:order-2 w-full">
                  <div className="relative w-full aspect-[16/10] overflow-hidden border border-[var(--foreground)]/15 bg-[#151515]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-contain p-12 transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ARCHIVE GRID */}
      {others.length > 0 && (
        <section className="px-[4vw] pb-20 w-full">
          <div className="flex items-end justify-between border-b border-[var(--foreground)]/15 pb-4 mb-10">
            <h2 className="text-2xl md:text-4xl font-semibold">Archive</h2>
            <span className="text-sm text-[var(--foreground)]/50">
              More work
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {others.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="group block w-full"
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden border border-[var(--foreground)]/15 bg-[#151515] mb-5">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-contain p-10 transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl md:text-2xl font-semibold group-hover:text-[var(--main)] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[var(--foreground)]/60 mt-1">
                      {project.category}
                    </p>
                  </div>
                  <span className="text-sm text-[var(--foreground)]/40">
                    {project.year}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="px-[4vw] pb-32 w-full">
        <div className="border border-[var(--foreground)]/15 p-10 md:p-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <h2 className="text-3xl md:text-5xl font-semibold leading-tight max-w-xl">
              Let's make your next project.
            </h2>
            <p className="mt-3 text-[var(--foreground)]/60 max-w-md">
              Available for select brand, product, and web engagements.
            </p>
          </div>
          <div className="flex gap-4">
            <Link
              href="/contact"
              className="inline-block border border-[var(--main)] bg-[var(--main)] text-[#0a0a0a] font-semibold py-3 px-8 hover:bg-transparent hover:text-[var(--main)] transition-colors"
            >
              Get in touch
            </Link>
            <Link
              href="/about"
              className="inline-block border border-[var(--foreground)]/20 py-3 px-8 hover:border-[var(--main)] hover:text-[var(--main)] transition-colors"
            >
              About me
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}