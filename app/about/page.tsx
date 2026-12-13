// app/about/page.tsx
import { Navbar } from "@/components/navbar";
import Link from "next/link";

export const metadata = {
  title: "About — Elvis Mboya Designs",
  description:
    "Software developer, graphic and UI/UX designer, and traditional + 3D artist based in Nairobi.",
};

const disciplines = [
  {
    number: "01",
    title: "Software Development",
    tagline: "Building with intention, not just function.",
    description:
      "I build production-ready web applications with Next.js, React, TypeScript, and Tailwind. From architecture to deployment, I care about performance, accessibility, and code that other developers can read six months from now. My work spans interactive marketing sites, product dashboards, and full-stack apps with GSAP-driven motion baked in.",
    highlights: [
      "Next.js · React · TypeScript",
      "Tailwind · GSAP · Framer Motion",
      "API design, auth, deployment",
    ],
  },
  {
    number: "02",
    title: "Graphic Design",
    tagline: "Visual systems that speak before words do.",
    description:
      "Brand identity, editorial layout, print, and digital asset design. I work in the space between a client's intent and the audience's first impression — building visual systems (logos, type, color, voice) that feel cohesive across every surface a brand lives on, from a business card to a billboard.",
    highlights: [
      "Brand identity & logo systems",
      "Editorial, print & packaging",
      "Illustrator · Photoshop · InDesign",
    ],
  },
  {
    number: "03",
    title: "UI / UX Design",
    tagline: "Interfaces people don't have to think about.",
    description:
      "Research-led product design: user flows, wireframes, high-fidelity interfaces, and interactive prototypes. I design systems that scale — reusable component libraries, design tokens, and documented patterns — so the experience stays consistent from screen 1 to screen 100, and the handoff to engineering is frictionless.",
    highlights: [
      "User research & flows",
      "Design systems & components",
      "Figma · prototyping · handoff",
    ],
  },
  {
    number: "04",
    title: "Traditional & 3D Art",
    tagline: "Where precision meets hand and habit.",
    description:
      "Outside the screen, I work in pen, pencil, and paint — studies in line, form, and light that feed directly back into my digital work. On the 3D side, I model, texture, and render in Blender: product mockups, sculptural forms, and photoreal compositions for brand and editorial use. The patience of traditional media and the precision of 3D are the same discipline, different tools.",
    highlights: [
      "Pen, pencil, and painting",
      "3D modeling & rendering (Blender)",
      "Product & editorial composition",
    ],
  },
];

const tools = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "GSAP",
  "Framer Motion",
  "Node.js",
  "Python",
  "Figma",
  "Adobe Illustrator",
  "Adobe Photoshop",
  "Adobe InDesign",
  "Adobe After Effects",
  "Blender",
  "Framer",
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
    note: "Pen, pencil, paint, and 3D studies",
  },
];

export default function About() {
  return (
    <div className="w-full min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="nav-wrapper">
        <Navbar />
      </div>

      {/* HERO */}
      <section className="px-[4vw] pt-10 pb-24 w-full">
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--main)] mb-6">
          About
        </p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold leading-[0.95] tracking-tight max-w-5xl">
          Four disciplines,
          <br />
          one{" "}
          <span className="text-[var(--main)]">practice.</span>
        </h1>
        <p className="mt-10 text-lg md:text-xl text-[var(--foreground)]/70 max-w-2xl leading-relaxed">
          I'm Elvis Mboya — a software developer, graphic and UI/UX designer,
          and traditional + 3D artist. I don't treat these as separate careers;
          they're four lenses on the same question: how do you make something
          that's beautiful, useful, and built to last?
        </p>
      </section>

      {/* PROFILE + BIO */}
      <section className="px-[4vw] pb-24 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="w-full">
          <div className="relative w-full aspect-[6/5] overflow-hidden bg-[var(--foreground)] border border-[var(--foreground)]/15">
            <img
              src="/images/elvis.png"
              alt="Portrait of Elvis Mboya"
              className="absolute inset-0 w-[80%] h-[80%] object-center m-auto "
            />
          </div>
          <div className="mt-4 flex justify-between text-xs uppercase tracking-[0.18em] text-[var(--foreground)]/50">
            <span>Portrait</span>
            <span>Nairobi, KE</span>
          </div>
        </div>

        <div className="flex flex-col gap-8">
  <p className="text-xl md:text-2xl leading-relaxed text-[var(--foreground)]/85">
    I bridge creativity and code. My work sits at the intersection of
    aesthetics and engineering — design decisions that hold up under
    real-world use, and code that serves the design instead of fighting it.
  </p>

  <p className="text-base md:text-lg leading-relaxed text-[var(--foreground)]/60">
    A typical project might start as a pen sketch, move into Figma, then
    ship as a Next.js app with GSAP motion. The same project might end with
    a 3D render for the launch campaign. That range is the point — it lets
    me carry an idea all the way from first mark to production, without
    handing it off to three different people along the way.
  </p>

  <p className="text-base md:text-lg leading-relaxed text-[var(--foreground)]/60">
    I started as a traditional artist — pen, pencil, and paint — long before
    I opened a code editor. That background shapes how I approach
    interfaces: composition first, then hierarchy, then motion. The tools
    changed; the discipline of looking closely didn't.
  </p>

  <p className="text-base md:text-lg leading-relaxed text-[var(--foreground)]/60">
    Today I work primarily with brands, startups, and entrepreneurs across
    East Africa and remotely worldwide — often as the single point of
    contact for a project that needs identity, interface, and build under
    one roof. If your project needs more than one discipline to ship well,
    that's exactly the kind of work I want to be doing.
  </p>

  {/* Quick facts strip — gives the section weight without a wall of text */}
  <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-px bg-[var(--foreground)]/15 border border-[var(--foreground)]/15">
    {[
      { k: "Based in", v: "Nairobi, KE" },
      { k: "Working since", v: "2024" },
      { k: "Focus", v: "Design + Code" },
      { k: "Availability", v: "Open" },
    ].map((item) => (
      <div key={item.k} className="bg-[var(--background)] p-4">
        <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--foreground)]/40 mb-1">
          {item.k}
        </p>
        <p className="text-sm font-semibold text-[var(--foreground)]">
          {item.v}
        </p>
      </div>
    ))}
  </div>

  {/* Signature line */}
  <p className="text-sm uppercase tracking-[0.2em] text-[var(--main)] mt-2">
    — Elvis Mboya
  </p>
</div>
      </section>

      {/* DISCIPLINES — the four descriptions you asked for */}
      <section className="px-[4vw] pb-24 w-full">
        <div className="flex items-end justify-between mb-12 border-b border-[var(--foreground)]/15 pb-4">
          <h2 className="text-2xl md:text-4xl font-semibold">What I Do</h2>
          <span className="text-sm text-[var(--foreground)]/50">
            {disciplines.length.toString().padStart(2, "0")} disciplines
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[var(--foreground)]/15 border border-[var(--foreground)]/15">
          {disciplines.map((d) => (
            <div
              key={d.number}
              className="bg-[var(--background)] p-8 md:p-10 flex flex-col gap-4 hover:bg-[var(--foreground)]/5 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-sm uppercase tracking-[0.2em] text-[var(--main)]">
                  {d.number}
                </span>
                <span className="text-xs text-[var(--foreground)]/40">
                  {d.highlights[0]}
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-semibold leading-tight">
                {d.title}
              </h3>
              <p className="text-sm uppercase tracking-[0.15em] text-[var(--main)]/80">
                {d.tagline}
              </p>
              <p className="text-base text-[var(--foreground)]/70 leading-relaxed">
                {d.description}
              </p>

              <ul className="mt-2 flex flex-col gap-1.5 text-sm text-[var(--foreground)]/60">
                {d.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="text-[var(--main)] mt-[2px]">—</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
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