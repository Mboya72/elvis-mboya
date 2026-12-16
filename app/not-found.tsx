// app/not-found.tsx
import Link from "next/link";
import { Navbar } from "@/components/navbar";

export const metadata = {
  title: "404 — Page not found | Elvis Mboya Designs",
  description: "The page you're looking for doesn't exist.",
};

export default function NotFound() {
  return (
    <div className="w-full min-h-svh bg-[var(--background)] text-[var(--foreground)]">
      <div className="nav-wrapper">
        <Navbar />
      </div>

      <main className="flex min-h-[calc(100svh-80px)] flex-col items-center justify-center px-[4vw] text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-[var(--main)]">
          404
        </p>

        <h1 className="mt-6 text-5xl md:text-7xl lg:text-8xl font-semibold leading-[0.95] tracking-tight max-w-3xl">
          Page not <span className="text-[var(--main)]">found.</span>
        </h1>

        <p className="mt-6 max-w-md text-lg text-[var(--foreground)]/60 leading-relaxed">
          The page you're looking for may have been moved, renamed, or never
          existed. Let's get you back on track.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-block border border-[var(--main)] bg-[var(--main)] text-[#0a0a0a] font-semibold py-3 px-8 transition-colors hover:bg-transparent hover:text-[var(--main)]"
          >
            Back home
          </Link>
          <Link
            href="/work"
            className="inline-block border border-[var(--foreground)]/20 py-3 px-8 transition-colors hover:border-[var(--main)] hover:text-[var(--main)]"
          >
            View work
          </Link>
          <Link
            href="/contact"
            className="inline-block border border-[var(--foreground)]/20 py-3 px-8 transition-colors hover:border-[var(--main)] hover:text-[var(--main)]"
          >
            Get in touch
          </Link>
        </div>
      </main>
    </div>
  );
}