// app/contact/page.tsx
"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import Link from "next/link";

const services = [
  "Brand Identity",
  "UI / UX Design",
  "Web Development",
  "Motion / 3D",
  "Other",
];

const budgets = ["< $2k", "$2k – $5k", "$5k – $10k", "$10k+", "Not sure yet"];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    budget: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      // Wire this to your API route: app/api/contact/route.ts
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setForm({ name: "", email: "", service: "", budget: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="w-full min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="nav-wrapper">
        <Navbar />
      </div>

      {/* HERO */}
      <section className="px-[4vw] pt-40 pb-20 w-full">
        <div className="flex items-end justify-between border-b border-[var(--foreground)]/15 pb-6 mb-10">
          <p className="text-sm uppercase tracking-[0.2em] text-[var(--main)]">
            Contact
          </p>
          <p className="text-sm text-[var(--foreground)]/50">
            Replies within 24h
          </p>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold leading-[0.95] tracking-tight max-w-5xl">
          Let's build something
          <br />
          that{" "}
          <span className="text-[var(--main)]">works.</span>
        </h1>
        <p className="mt-10 text-lg md:text-xl text-[var(--foreground)]/70 max-w-2xl leading-relaxed">
          Available for select brand, product, and web engagements. Tell me
          about your project — scope, timeline, and what success looks like.
        </p>
      </section>

      {/* CONTACT GRID */}
      <section className="px-[4vw] pb-24 w-full grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* FORM */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {/* Name + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Field label="Name" required>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full bg-transparent border-b border-[var(--foreground)]/25 py-3 text-base focus:outline-none focus:border-[var(--main)] transition-colors placeholder:text-[var(--foreground)]/30"
                />
              </Field>
              <Field label="Email" required>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="w-full bg-transparent border-b border-[var(--foreground)]/25 py-3 text-base focus:outline-none focus:border-[var(--main)] transition-colors placeholder:text-[var(--foreground)]/30"
                />
              </Field>
            </div>

            {/* Service + Budget */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Field label="Service">
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-[var(--foreground)]/25 py-3 text-base focus:outline-none focus:border-[var(--main)] transition-colors appearance-none"
                >
                  <option value="" className="bg-[#0a0a0a]">
                    Select a service
                  </option>
                  {services.map((s) => (
                    <option key={s} value={s} className="bg-[#0a0a0a]">
                      {s}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Budget">
                <select
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-[var(--foreground)]/25 py-3 text-base focus:outline-none focus:border-[var(--main)] transition-colors appearance-none"
                >
                  <option value="" className="bg-[#0a0a0a]">
                    Select a range
                  </option>
                  {budgets.map((b) => (
                    <option key={b} value={b} className="bg-[#0a0a0a]">
                      {b}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            {/* Message */}
            <Field label="Project details" required>
              <textarea
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the project — goals, timeline, scope..."
                className="w-full bg-transparent border border-[var(--foreground)]/25 p-4 text-base focus:outline-none focus:border-[var(--main)] transition-colors placeholder:text-[var(--foreground)]/30 resize-none"
              />
            </Field>

            {/* Submit */}
            <div className="flex items-center gap-4 mt-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-block border border-[var(--main)] bg-[var(--main)] text-[#0a0a0a] font-semibold py-3 px-8 hover:bg-transparent hover:text-[var(--main)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "sending" ? "Sending..." : "Send message"}
              </button>

              {status === "sent" && (
                <span className="text-sm text-[var(--main)]">
                  Message sent — I'll be in touch soon.
                </span>
              )}
              {status === "error" && (
                <span className="text-sm text-red-400">
                  Something went wrong. Try again or email directly.
                </span>
              )}
            </div>
          </form>
        </div>

        {/* SIDE INFO */}
        <aside className="lg:col-span-5 flex flex-col gap-10">
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-[var(--main)] mb-3">
              Direct
            </p>
            <a
              href="mailto:hello@elvismboya.com"
              className="text-xl md:text-2xl font-semibold hover:text-[var(--main)] transition-colors break-all"
            >
              hello@elvismboya.com
            </a>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-[var(--main)] mb-3">
              Studio
            </p>
            <p className="text-base text-[var(--foreground)]/70 leading-relaxed">
              Nairobi, Kenya
              <br />
              Working worldwide (GMT+3)
            </p>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-[var(--main)] mb-3">
              Elsewhere
            </p>
            <ul className="flex flex-col gap-2 text-base">
              {[
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Behance", href: "https://behance.net" },
                { label: "Dribbble", href: "https://dribbble.com" },
                { label: "GitHub", href: "https://github.com" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--foreground)]/70 hover:text-[var(--main)] transition-colors inline-flex items-center gap-2"
                  >
                    {link.label}
                    <span aria-hidden>↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-[var(--main)] mb-3">
              Availability
            </p>
            <p className="text-base text-[var(--foreground)]/70 leading-relaxed">
              Booking projects starting{" "}
              <span className="text-[var(--foreground)]">next month</span>.
              Two slots open per quarter.
            </p>
          </div>

          <div className="border border-[var(--foreground)]/15 p-6">
            <p className="text-sm text-[var(--foreground)]/60 leading-relaxed">
              Prefer a call? Reply to your own email with a time that works and
              I'll send a calendar link.
            </p>
          </div>
        </aside>
      </section>

      {/* FOOTER CTA */}
      <section className="px-[4vw] pb-32 w-full">
        <div className="border border-[var(--foreground)]/15 p-10 md:p-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <h2 className="text-3xl md:text-5xl font-semibold leading-tight max-w-xl">
              Or just say hi.
            </h2>
            <p className="mt-3 text-[var(--foreground)]/60 max-w-md">
              No pitch required. I read every message.
            </p>
          </div>
          <Link
            href="/work"
            className="inline-block border border-[var(--foreground)]/20 py-3 px-8 hover:border-[var(--main)] hover:text-[var(--main)] transition-colors"
          >
            View work first
          </Link>
        </div>
      </section>
    </div>
  );
}

/* ---------- Small field wrapper ---------- */
function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-sm uppercase tracking-[0.15em] text-[var(--foreground)]/60">
        {label}
        {required && <span className="text-[var(--main)] ml-1">*</span>}
      </span>
      {children}
    </label>
  );
}