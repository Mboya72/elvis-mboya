"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { Manrope, JetBrains_Mono } from "next/font/google";
import { Navbar } from "@/components/navbar";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

gsap.registerPlugin(SplitText);

export default function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let ctx: gsap.Context | undefined;
    let preloaderSplit: SplitText | undefined;
    let titleSplit: SplitText | undefined;
    let descSplit: SplitText | undefined;

    // Selectors
    const nav = root.querySelector(".nav-wrapper");
    const overlay = root.querySelector(".preloader-overlay");
    const preloader = root.querySelector(".preloader");
    const preloaderCopy = root.querySelector(".preloader-copy p");
    const title = root.querySelector(".hero-title");
    const description = root.querySelector(".hero-description");
    const skills = root.querySelectorAll(".hero-skill");

    if (
      !nav ||
      !overlay ||
      !preloader ||
      !preloaderCopy ||
      !title ||
      !description
    ) {
      console.error("HeroReveal: Required elements are missing.");
      return;
    }

    try {
      // 1. Split Text
      preloaderSplit = new SplitText(preloaderCopy, {
        type: "chars",
        charsClass: "char opacity-0",
      });

      titleSplit = new SplitText(title, {
        type: "lines",
        linesClass: "block-line",
      });

      descSplit = new SplitText(description, {
        type: "lines",
        linesClass: "block-line",
      });

      // 2. Create Reveal Blocks for Title
      const titleLines: HTMLElement[] = [];
      const titleReveals: { orange: HTMLDivElement; white: HTMLDivElement }[] =
        [];

      titleSplit.lines.forEach((line) => {
        const wrapper = document.createElement("div");
        wrapper.className = "relative block w-max max-w-full";

        line.parentNode?.insertBefore(wrapper, line);
        wrapper.appendChild(line);

        const white = document.createElement("div");
        white.className =
          "absolute inset-0 z-[1] bg-[var(--background)] pointer-events-none";

        const orange = document.createElement("div");
        orange.className =
          "absolute inset-0 z-[2] bg-[var(--main)] pointer-events-none";

        wrapper.appendChild(white);
        wrapper.appendChild(orange);

        titleLines.push(line as HTMLElement);
        titleReveals.push({ orange, white });
      });

      // 3. Create Reveal Blocks for Description
      const descLines: HTMLElement[] = [];
      const descReveals: { orange: HTMLDivElement; white: HTMLDivElement }[] =
        [];

      descSplit.lines.forEach((line) => {
        const wrapper = document.createElement("div");
        wrapper.className = "relative block w-max max-w-full";

        line.parentNode?.insertBefore(wrapper, line);
        wrapper.appendChild(line);

        const white = document.createElement("div");
        white.className =
          "absolute inset-0 z-[1] bg-[var(--background)] pointer-events-none";

        const orange = document.createElement("div");
        orange.className =
          "absolute inset-0 z-[2] bg-[var(--main)] pointer-events-none";

        wrapper.appendChild(white);
        wrapper.appendChild(orange);

        descLines.push(line as HTMLElement);
        descReveals.push({ orange, white });
      });

      const allBlocks = [
        ...titleReveals.flatMap((item) => [item.orange, item.white]),
        ...descReveals.flatMap((item) => [item.orange, item.white]),
      ];

      const preloaderBlocks = Array.from(
        root.querySelectorAll<HTMLElement>(".preloader-block"),
      );

      // 4. Main Animation Timeline
      ctx = gsap.context(() => {
        // Initial States
        
        gsap.set(titleLines, { opacity: 0 });
        gsap.set(descLines, { opacity: 0 });
        gsap.set(allBlocks, { scaleX: 0, transformOrigin: "left center" });
        gsap.set(skills, { y: 20, opacity: 0 });
        gsap.set(preloaderBlocks.slice(1), {
          rotation: -180,
          transformOrigin: "left center",
        });

        const tl = gsap.timeline({ delay: 0.5 });

        // Preloader Sequence
        tl.to(".preloader-copy .char", {
          opacity: 1,
          duration: 0.15,
          stagger: 0.1,
        });
        tl.from(
          preloader,
          {
            scale: 0,
            duration: 0.35,
            ease: "back.out(1.8)",
            transformOrigin: "25% center",
          },
          "<",
        );
        tl.to(
          preloaderBlocks.slice(1),
          {
            rotation: 0,
            duration: 0.65,
            ease: "power3.inOut",
            stagger: 0.75,
          },
          "<",
        );
        tl.to([preloaderCopy, ...preloaderBlocks], {
          opacity: 0,
          duration: 0.5,
        });

        // Overlay Wipe - FIXED
        tl.to(
          overlay,
          {
            "--wipe": "360deg",
            duration: 1,
            ease: "power3.inOut",
            // CRITICAL: Disable pointer events and hide the overlay so it stops blocking clicks
            onComplete: () => {
              gsap.set(overlay, { pointerEvents: "none", display: "none" });
            },
          }
        );

        // Navbar Drop
        tl.to(nav, { y: 0, duration: 1, ease: "power3.out" }, "-=0.65");

        // Title Reveal
        titleReveals.forEach((reveal, index) => {
          const lineTl = gsap.timeline();
          [reveal.orange, reveal.white].forEach((block, blockIndex) => {
            const blockTl = gsap.timeline({ delay: blockIndex * 0.15 });
            blockTl.to(block, {
              scaleX: 1,
              duration: 0.5,
              ease: "power4.inOut",
            });
            blockTl.set(block, { transformOrigin: "right center" });
            blockTl.to(block, {
              scaleX: 0,
              duration: 0.5,
              ease: "power4.inOut",
            });
            lineTl.add(blockTl, 0);
          });
          lineTl.set(titleLines[index], { opacity: 1 }, 0.5);
          tl.add(lineTl, index === 0 ? "-=0.65" : "-=0.75");
        });

        // Description Reveal
        descReveals.forEach((reveal, index) => {
          const lineTl = gsap.timeline();
          [reveal.orange, reveal.white].forEach((block, blockIndex) => {
            const blockTl = gsap.timeline({ delay: blockIndex * 0.15 });
            blockTl.to(block, {
              scaleX: 1,
              duration: 0.5,
              ease: "power4.inOut",
            });
            blockTl.set(block, { transformOrigin: "right center" });
            blockTl.to(block, {
              scaleX: 0,
              duration: 0.5,
              ease: "power4.inOut",
            });
            lineTl.add(blockTl, 0);
          });
          lineTl.set(descLines[index], { opacity: 1 }, 0.5);
          tl.add(lineTl, "-=0.75");
        });

        // Skills Reveal
        tl.to(
          skills,
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.5",
        );
      }, root);
    } catch (error) {
      console.error("Hero animation error:", error);
      gsap.set(overlay, { display: "none" });
      gsap.set(nav, { y: 0 });
    }

    return () => {
      ctx?.revert();
      preloaderSplit?.revert();
      titleSplit?.revert();
      descSplit?.revert();
    };
  }, []);

  return (
    <main
      ref={rootRef}
      className={`${manrope.variable} ${jetbrains.variable} relative min-h-screen w-full overflow-hidden bg-[var(--background)] text-[var(--foreground)]`}
    >
      {/* PRELOADER */}
      <div
        className="preloader-overlay fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 overflow-hidden bg-[var(--main)]"
        style={
          {
            "--wipe": "0deg",
            WebkitMask:
              "conic-gradient(from 0deg at 0% 100%, transparent var(--wipe), #0a0a0a var(--wipe))",
            mask: "conic-gradient(from 0deg at 0% 100%, transparent var(--wipe), #0a0a0a var(--wipe))",
          } as React.CSSProperties
        }
      >
        <div className="preloader relative h-4 w-[70px]">
          <div className="preloader-block absolute left-0 top-0 h-4 w-4 bg-[#0a0a0a]">
            <div className="preloader-block absolute left-[calc(100%+2px)] top-0 h-4 w-4 bg-[#0a0a0a]">
              <div className="preloader-block absolute left-[calc(100%+2px)] top-0 h-4 w-4 bg-[#0a0a0a]">
                <div className="preloader-block absolute left-[calc(100%+2px)] top-0 h-4 w-4 bg-[#0a0a0a]" />
              </div>
            </div>
          </div>
        </div>
        <div className="preloader-copy">
          <p className="font-[var(--font-manrope)] text-base font-semibold uppercase text-[#0a0a0a]">
            Loading
          </p>
        </div>
      </div>

      {/* NAVBAR */}
<div
  className="nav-wrapper pointer-events-auto fixed left-0 top-0 z-[110] w-full"
  style={{ transform: "translateY(-300px)" }}
>
  <Navbar />
</div>

      {/* HERO SECTION */}
      <section
        id="hero"
        className="mt-15 flex px-[4vw] min-h-[87vh] w-full flex-col items-start justify-center overflow-hidden pt-24"
      >
        {/* Title */}
        <h2 className="hero-title mb-4 text-2xl font-[var(--font-manrope)]">
          Elvis Mboya Designs
        </h2>

        {/* Image container */}
        <div className="hero-image relative mb-6 w-full max-w-8xl">
          <img
            src="/images/portfolio.png"
            alt="portfolio"
            className="h-auto w-full object-cover"
          />
        </div>

        {/* Description */}
        <div className="hero-description w-full justify-center flex text-lg md:text-left md:text-xl lg:text-2xl">
          <div><p className="text-xl font-thin md:text-2xl lg:text-2xl">
            Designing with precision, coding with intention{" "}
            <br className="hidden md:block" />
            for brands, startups, and entrepreneurs ready{" "}
            <br className="hidden md:block" />
            to grow through smart digital experiences.
          </p></div>
        </div>
        {/* Skills */}
        <div className="mt-10 flex w-full flex-wrap justify-center gap-4 text-left text-lg font-[var(--font-jetbrains)] md:justify-between md:text-2xl">
          <p className="hero-skill">Graphic Design</p>
          <p className="hero-skill">Visual Artist</p>
          <p className="hero-skill">UI/UX Design</p>
          <p className="hero-skill">Web Development</p>
        </div>
      </section>
    </main>
  );
}