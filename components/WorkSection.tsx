
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PROJECTS = [
  {
    slug: "dentists-at-the-place",
    title: "Dentists at the Place",
    category: "Brand Identity · Web",
    year: "2024",
    description:
      "A calm, clinical brand system and patient portal for a modern dental practice.",
    image: "/images/dentists-at-the-place.png",
    alt: "Dentists at the Place",
  },
  {
    slug: "konfidental",
    title: "Konfidental",
    category: "UI / UX · Web App",
    year: "2024",
    description:
      "A confidential document workflow reimagined as a frictionless product interface.",
    image: "/images/konfidental.png",
    alt: "Konfidental",
  },
  {
    slug: "32-studio",
    title: "32 Studio",
    category: "Identity · Motion",
    year: "2024",
    description:
      "A kinetic visual identity for a Nairobi-based creative studio.",
    image: "/images/32tech.png",
    alt: "32 Studio",
  },
  {
    slug: "engsoft",
    title: "Engsoft",
    category: "Product Design · Web",
    year: "2023",
    description:
      "A developer-first dashboard for engineering teams shipping infrastructure.",
    image: "/images/engsoft.png",
    alt: "Engsoft",
  },
  {
    slug: "vyee",
    title: "VYEE",
    category: "E-commerce · Brand",
    year: "2023",
    description:
      "A bold commerce experience for a new generation of everyday essentials.",
    image: "/images/vyee.png",
    alt: "VYEE",
  },
];

export function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // LENIS SMOOTH SCROLL
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(ticker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // SCROLL ANIMATIONS
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // DESKTOP
      mm.add("(min-width: 768px)", () => {
        const projects =
          gsap.utils.toArray<HTMLElement>(".project-row");

        projects.forEach((project) => {
          const imgContainer =
            project.querySelector<HTMLElement>(".project-img");

          if (!imgContainer) return;

          // IMAGE WIDTH: 30% -> 100%
          gsap.fromTo(
            imgContainer,
            {
              width: "30%",
            },
            {
              width: "100%",
              ease: "none",
              scrollTrigger: {
                trigger: project,
                start: "bottom bottom",
                end: "top top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );

          // PROJECT HEIGHT: 150px -> 450px
          gsap.fromTo(
            project,
            {
              height: 150,
            },
            {
              height: 450,
              ease: "none",
              scrollTrigger: {
                trigger: project,
                start: "top bottom",
                end: "top top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );
        });
      });

      // MOBILE: KEEP PROJECTS STATIC
      mm.add("(max-width: 767px)", () => {
        gsap.set(".project-row", {
          height: "auto",
        });

        gsap.set(".project-img", {
          width: "100%",
        });
      });

      // REFRESH AFTER INITIAL LAYOUT
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      // Refresh when images finish loading
      const images = sectionRef.current?.querySelectorAll("img");

      images?.forEach((img) => {
        if (!img.complete) {
          img.addEventListener("load", () => ScrollTrigger.refresh(), {
            once: true,
          });
        }
      });

      return () => {
        mm.revert();
      };
    },
    {
      scope: sectionRef,
      dependencies: [],
    }
  );

  return (
    <section
      ref={sectionRef}
      className="bg-black px-4 py-24 md:px-[2em] md:py-[8em] flex flex-col"
    >
      {/* HEADER */}
      <div className="w-full flex gap-4 md:gap-[4em]">
        <div className="hidden md:block flex-[2]" />

        <div className="flex-1 md:flex-[5] p-2 md:p-[1em] flex items-end justify-between gap-4">
          <h2 className="text-white text-3xl md:text-[36px] font-medium">
            Selected Work
          </h2>

          <span className="text-white/40 text-sm whitespace-nowrap">
            {PROJECTS.length.toString().padStart(2, "0")} projects
          </span>
        </div>
      </div>

      {/* PROJECTS */}
      {PROJECTS.map((project) => (
        <Link
          key={project.slug}
          href={`/work/${project.slug}`}
          className="project-row group flex flex-col md:flex-row gap-4 md:gap-[2em] border-t border-white/20 overflow-hidden transition-colors duration-500 hover:bg-white/[0.03]"
          style={{
            height: 150,
          }}
        >
          {/* PROJECT INFO */}
          <div className="flex-1 md:flex-[2] w-full h-full flex flex-col justify-between p-4 md:p-[1em] overflow-hidden">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-white/40 text-xs uppercase tracking-[0.18em]">
                  {project.year}
                </span>

                <span className="text-white/40 text-xs">·</span>

                <span className="text-[var(--main)] text-xs uppercase tracking-[0.18em]">
                  {project.category}
                </span>
              </div>

              <h3 className="text-white text-2xl md:text-[36px] font-medium leading-tight transition-colors duration-500 group-hover:text-[var(--main)]">
                {project.title}
              </h3>
            </div>

            <p className="text-white/70 text-sm md:text-[15px] font-normal leading-[150%] line-clamp-2 mt-4 md:mt-0">
              {project.description}
            </p>
          </div>

          {/* PROJECT IMAGE */}
          <div className="flex-1 md:flex-[5] w-full h-full p-3 md:p-[1em] min-h-0">
            <div
              className="project-img relative h-full rounded-[10px] overflow-hidden bg-[#151515]"
              style={{
                width: "30%",
              }}
            >
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(max-width: 767px) 100vw, 70vw"
                className="object-contain p-4 md:p-6 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </Link>
      ))}
    </section>
  );
}
