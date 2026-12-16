// app/work/[slug]/page.tsx
import { Navbar } from "@/components/navbar";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/lib/projects";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} — Elvis Mboya Designs`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [project.image],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="w-full min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      

      {/* HERO */}
      <section className="px-[4vw] pt-10 pb-16">
        <div className="flex items-center justify-between border-b border-[var(--foreground)]/15 pb-4 mb-10">
          <Link
            href="/work"
            className="text-sm uppercase tracking-[0.2em] text-[var(--main)] hover:underline"
          >
            ← All work
          </Link>
          <span className="text-sm text-[var(--foreground)]/50">
            {String(currentIndex + 1).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold leading-[0.95] tracking-tight max-w-5xl">
          {project.title}
        </h1>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-[var(--foreground)]/15 pt-6 text-sm">
          <div>
            <p className="text-[var(--foreground)]/40 uppercase tracking-wider text-xs">
              Client
            </p>
            <p className="mt-1">{project.client}</p>
          </div>
          <div>
            <p className="text-[var(--foreground)]/40 uppercase tracking-wider text-xs">
              Year
            </p>
            <p className="mt-1">{project.year}</p>
          </div>
          <div>
            <p className="text-[var(--foreground)]/40 uppercase tracking-wider text-xs">
              Category
            </p>
            <p className="mt-1">{project.category}</p>
          </div>
          <div>
            <p className="text-[var(--foreground)]/40 uppercase tracking-wider text-xs">
              Services
            </p>
            <p className="mt-1">{(project.services ?? []).join(", ") || "—"}</p>
          </div>
        </div>
      </section>

      {/* COVER */}
      <section className="px-[4vw]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={project.title}
          className="w-full aspect-video object-cover"
        />
      </section>

      {/* OVERVIEW */}
      <section className="px-[4vw] py-20 max-w-3xl">
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--main)] mb-6">
          Overview
        </p>
        <p className="text-lg md:text-xl leading-relaxed text-[var(--foreground)]/80">
          {project.overview ?? project.description}
        </p>
      </section>

      {/* GALLERY */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="px-[4vw] pb-20 grid gap-6 md:grid-cols-2">
          {project.gallery.map((src, i) => (
            <div
              key={i}
              className={i % 3 === 0 ? "md:col-span-2" : ""}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`${project.title} — image ${i + 1}`}
                className="w-full aspect-video object-cover"
              />
            </div>
          ))}
        </section>
      )}

      {/* NEXT PROJECT */}
      <section className="px-[4vw] pb-32">
        <Link
          href={`/work/${next.slug}`}
          className="group block border-t border-[var(--foreground)]/15 pt-10"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-[var(--main)]">
            Next project
          </p>
          <div className="mt-4 flex items-end justify-between">
            <h2 className="text-3xl md:text-5xl font-semibold leading-tight group-hover:text-[var(--main)] transition-colors">
              {next.title}
            </h2>
            <span className="text-[var(--foreground)]/50 group-hover:text-[var(--main)] transition-colors">
              {next.category}
            </span>
          </div>
        </Link>
      </section>
    </div>
  );
}