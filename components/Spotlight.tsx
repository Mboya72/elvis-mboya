"use client";

import { useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useTransitionRouter } from "next-transition-router";
import { projects } from "@/lib/projects";

gsap.registerPlugin(ScrollTrigger);

export type SpotlightProject = Pick<typeof projects[0], "slug" | "title" | "image">;

interface SpotlightProps {
  projects: SpotlightProject[];
  onSelect?: (project: SpotlightProject, index: number) => void;
  eyebrow?: string;
}

export default function Spotlight({
  projects,
  onSelect,
  eyebrow,
}: SpotlightProps) {
  const router = useTransitionRouter();

  const spotlightRef = useRef<HTMLElement>(null);
  const indexRef = useRef<HTMLHeadingElement>(null);
  const imagesContainerRef = useRef<HTMLDivElement>(null);
  const namesContainerRef = useRef<HTMLDivElement>(null);
  const imgRefs = useRef<(HTMLElement | null)[]>([]);
  const nameRefs = useRef<(HTMLElement | null)[]>([]);

  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const totalProjectCount = projects.length;

  useEffect(() => {
    if (totalProjectCount === 0) return;

    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    lenisRef.current = lenis;

    const spotlightSection = spotlightRef.current;
    const projectIndex = indexRef.current;
    const projectImagesContainer = imagesContainerRef.current;
    const projectNamesContainer = namesContainerRef.current;

    if (
      !spotlightSection ||
      !projectIndex ||
      !projectImagesContainer ||
      !projectNamesContainer
    )
      return;

    const projectImgs = imgRefs.current.filter(Boolean) as HTMLElement[];
    const projectNames = nameRefs.current.filter(Boolean) as HTMLElement[];

    const spotlightSectionHeight = spotlightSection.offsetHeight;
    const spotlightSectionPadding = parseFloat(
      getComputedStyle(spotlightSection).padding
    );
    const projectIndexHeight = projectIndex.offsetHeight;
    const containerHeight = projectNamesContainer.offsetHeight;
    const imagesHeight = projectImagesContainer.offsetHeight;

    const moveDistanceIndex =
      spotlightSectionHeight - spotlightSectionPadding * 2 - projectIndexHeight;
    const moveDistanceNames =
      spotlightSectionHeight - spotlightSectionPadding * 2 - containerHeight;
    const moveDistanceImages = window.innerHeight - imagesHeight;

    const imgActivationThreshold = window.innerHeight / 2;

    const trigger = ScrollTrigger.create({
      trigger: spotlightSection,
      start: "top top",
      end: `+=${window.innerHeight * 5}px`,
      pin: true,
      pinSpacing: true,
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        const currentIndex = Math.min(
          Math.floor(progress * totalProjectCount) + 1,
          totalProjectCount
        );

        projectIndex.textContent = `${String(currentIndex).padStart(
          2,
          "0"
        )}/${String(totalProjectCount).padStart(2, "0")}`;

        gsap.set(projectIndex, { y: progress * moveDistanceIndex });
        gsap.set(projectImagesContainer, { y: progress * moveDistanceImages });

        projectImgs.forEach((img) => {
          const rect = img.getBoundingClientRect();
          const active =
            rect.top <= imgActivationThreshold &&
            rect.bottom >= imgActivationThreshold;
          gsap.set(img, { opacity: active ? 1 : 0.5 });
        });

        projectNames.forEach((p, index) => {
          const start = index / totalProjectCount;
          const end = (index + 1) / totalProjectCount;
          const pp = Math.max(
            0,
            Math.min(1, (progress - start) / (end - start))
          );

          gsap.set(p, { y: -pp * moveDistanceNames });
          gsap.set(p, { color: pp > 0 && pp < 1 ? "#fff" : "#4a4a4a" });
        });
      },
    });

    scrollTriggerRef.current = trigger;

    return () => {
      trigger.kill();
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
      scrollTriggerRef.current = null;
      lenisRef.current = null;
    };
  }, [totalProjectCount]);

  const accessProject = useCallback(
    (index: number) => {
      const project = projects[index];
      if (!project) return;

      const trigger = scrollTriggerRef.current;
      const lenis = lenisRef.current;

      const go = () => {
        trigger?.kill();
        lenis?.destroy();
        scrollTriggerRef.current = null;
        lenisRef.current = null;
        ScrollTrigger.refresh();

        if (onSelect) onSelect(project, index);
        else router.push(`/work/${project.slug}`);
      };

      if (trigger && lenis) {
        const slice = (trigger.end - trigger.start) / totalProjectCount;
        const target = trigger.start + slice * index + slice * 0.5;

        lenis.scrollTo(target, { duration: 0.8, onComplete: go });
      } else {
        go();
      }
    },
    [projects, totalProjectCount, onSelect, router]
  );

  if (totalProjectCount === 0) return null;

  return (
    <section
      ref={spotlightRef}
      className="spotlight relative h-svh w-full overflow-hidden p-8"
    >
      {eyebrow && (
        <p className="absolute left-10 top-2 text-sm uppercase tracking-[0.2em] text-[var(--main)]">
          {eyebrow}
        </p>
      )}

      <div className="project-index">
        <h1
          ref={indexRef}
          className="font-normal uppercase leading-none will-change-transform"
          style={{ fontSize: "clamp(3rem, 5vw, 7rem)" }}
        >
          {`01/${String(totalProjectCount).padStart(2, "0")}`}
        </h1>
      </div>

      <div
        ref={imagesContainerRef}
        className="project-images absolute left-1/2 top-0 z-[-1] flex w-[35%] -translate-x-1/2 flex-col gap-2 will-change-transform max-[1000px]:w-[calc(100%-4rem)] max-[1000px]:gap-[25svh]"
        style={{ padding: "50svh 0" }}
      >
        {projects.map((project, i) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            ref={(el) => {
              imgRefs.current[i] = el as unknown as HTMLElement;
            }}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey) return;
              e.preventDefault();
              accessProject(i);
            }}
            aria-label={`Open project: ${project.title}`}
            className="project-img group aspect-video w-full cursor-pointer overflow-hidden opacity-50 transition-opacity duration-300 ease-out hover:opacity-100 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--main)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </Link>
        ))}
      </div>

      <div
        ref={namesContainerRef}
        className="project-names absolute bottom-8 right-8 flex flex-col items-end"
      >
        {projects.map((project, i) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            ref={(el) => {
              nameRefs.current[i] = el as unknown as HTMLElement;
            }}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey) return;
              e.preventDefault();
              accessProject(i);
            }}
            className="project-name cursor-pointer text-2xl font-medium leading-tight will-change-transform transition-colors duration-300 ease-out hover:!text-white focus-visible:!text-white focus-visible:outline-none max-[1000px]:!text-white"
            style={{ color: "#4a4a4a" }}
          >
            {project.title}
          </Link>
        ))}
      </div>
    </section>
  );
}