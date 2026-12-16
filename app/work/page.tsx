// app/work/page.tsx
import { Navbar } from "@/components/navbar";
import { ServiceSection } from "@/components/ServiceSection";
import Spotlight from "@/components/Spotlight";
import {WorkSection} from "@/components/WorkSection";
import Link from "next/link";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "Work — Elvis Mboya Designs",
  description:
    "Selected projects in brand identity, interface design, and web development for brands, startups, and entrepreneurs.",
};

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
          built with <span className="text-[var(--main)]">intent.</span>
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
      </section>

      {/* SERVICES — Lenis smooth scroll + growing image rows */}
      <Spotlight
        projects={projects.map((p) => ({
          slug: p.slug,
          title: p.title,
          image: p.image,
        }))}
        eyebrow="Featured Work"
      />

      {/* CTA */}
      <section className="px-[4vw] pb-32 pt-20 w-full bg-[var(--background)]">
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
