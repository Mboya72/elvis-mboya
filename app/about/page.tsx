// app/about/page.tsx
import { Navbar } from "@/components/navbar";
import Link from "next/link";

export const metadata = {
  title: "About — Elvis Mboya Designs",
  description:
    "Multidisciplinary designer and developer crafting precise digital experiences for brands, startups, and entrepreneurs.",
};

const expertise = [
  { label: "Graphic Design", detail: "Brand systems, print, editorial" },
  { label: "UI / UX Design", detail: "Product interfaces, prototyping" },
  { label: "Web Development", detail: "Next.js, React, GSAP" },
  { label: "Motion & 3D", detail: "After Effects, Blender" },
];

const tools = [
  "Adobe Photoshop",
  "Illustrator",
  "After Effects",
  "InDesign",
  "Figma",
  "Framer",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "GSAP",
  "Python",
];

const timeline = [
  {
    year: "2024 — 2025",
    title: "Software Engineering",
    org: "Moringa School",
    note: "Certificate in Software Engineering",
  },
  {
    year: "2022 — Present",
    title: "Independent Designer & Developer",
    org: "Freelance",
    note: "Brands, startups, and entrepreneurs across East Africa",
  },
  {
    year: "2019 — 2022",
    title: "Visual Artist",
    org: "Studio practice",
    note: "Painting, pencil, and biro illustration",
  },
];

export default function About() {
  return (
    <div className="w-full min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="nav-wrapper">
        <Navbar />
      </div>

      {/* HERO */}
      <section className="px-[4vw] pt-40 pb-24 w-full">
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--main)] mb-6">
          About
        </p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold leading-[0.95] tracking-tight max-w-5xl">
          Designing with clarity.
          <br />
          Developing with{" "}
          <span className="text-[var(--main)]">precision.</span>
        </h1>
        <p className="mt-10 text-lg md:text-xl text-[var(--foreground)]/70 max-w-2xl leading-relaxed">
          I'm Elvis Mboya — a multidisciplinary designer and developer turning
          ideas into meaningful digital experiences. Every pixel, color, and
          line of code is driven by purpose: to build work that looks beautiful
          and functions flawlessly.
        </p>
      </section>

      {/* PROFILE + BIO */}
      <section className="px-[4vw] pb-24 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="w-full">
          <div className="relative w-full aspect-[4/5] overflow-hidden border border-[var(--foreground)]/15">
            <img
              src="/images/elvis.png"
              alt="Portrait of Elvis Mboya"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          <div className="mt-4 flex justify-between text-xs uppercase tracking-[0.18em] text-[var(--foreground)]/50">
            <span>Portrait</span>
            <span>Nairobi, KE</span>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <p className="text-xl md:text-2xl leading-relaxed text-[var(--foreground)]/85">
            I bridge creativity and code. With roots in graphic design, web
            design, and UI/UX, I craft visuals that don't just look good — they
            work beautifully, tell stories, and elevate brands.
          </p>
          <p className="text-base md:text-lg leading-relaxed text-[var(--foreground)]/60">
            My practice sits at the intersection of aesthetics and engineering.
            I design the system, then build it — from brand identity and
            interface design to production-ready front-end code with motion at
            its core.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            {expertise.map((item) => (
              <div
                key={item.label}
                className="border border-[var(--foreground)]/15 p-5 hover:border-[var(--main)] transition-colors"
              >
                <p className="text-base font-semibold mb-1">{item.label}</p>
                <p className="text-sm text-[var(--foreground)]/50">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section className="px-[4vw] pb-24 w-full">
        <div className="flex items-end justify-between mb-8 border-b border-[var(--foreground)]/15 pb-4">
          <h2 className="text-2xl md:text-4xl font-semibold">Toolkit</h2>
          <span className="text-sm text-[var(--foreground)]/50">
            {tools.length.toString().padStart(2, "0")} tools
          </span>
        </div>
        <ul className="flex flex-wrap gap-3">
          {tools.map((tool) => (
            <li
              key={tool}
              className="px-4 py-2 text-sm md:text-base border border-[var(--foreground)]/15 hover:border-[var(--main)] hover:text-[var(--main)] transition-colors"
            >
              {tool}
            </li>
          ))}
        </ul>
      </section>

      {/* TIMELINE */}
      <section className="px-[4vw] pb-24 w-full">
        <div className="flex items-end justify-between mb-10 border-b border-[var(--foreground)]/15 pb-4">
          <h2 className="text-2xl md:text-4xl font-semibold">Background</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {timeline.map((entry) => (
            <div key={entry.title} className="flex flex-col gap-2">
              <span className="text-sm uppercase tracking-[0.18em] text-[var(--main)]">
                {entry.year}
              </span>
              <h3 className="text-xl md:text-2xl font-semibold">
                {entry.title}
              </h3>
              <p className="text-base text-[var(--foreground)]/70">
                {entry.org}
              </p>
              <p className="text-sm text-[var(--foreground)]/50">
                {entry.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-[4vw] pb-32 w-full">
        <div className="border border-[var(--foreground)]/15 p-10 md:p-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <h2 className="text-3xl md:text-5xl font-semibold leading-tight max-w-xl">
              Have a project in mind?
            </h2>
            <p className="mt-3 text-[var(--foreground)]/60 max-w-md">
              Let's build something that works as well as it looks.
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
              href="/work"
              className="inline-block border border-[var(--foreground)]/20 py-3 px-8 hover:border-[var(--main)] hover:text-[var(--main)] transition-colors"
            >
              View work
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}