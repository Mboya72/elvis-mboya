"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const PROJECT_NAMES = [
  "Human Form Study",
  "Interior Light",
  "Project 21",
  "Shadow Portraits",
  "Everyday Objects",
  "Unit 07 Care",
  "Motion Practice",
  "Noonlight Series",
  "Material Stillness",
  "Quiet Walk",
];

const PROJECT_IMAGES = [
  "/img1.jpg",
  "/img2.jpg",
  "/img3.jpg",
  "/img4.jpg",
  "/img5.jpg",
  "/img6.jpg",
  "/img7.jpg",
  "/img8.jpg",
  "/img9.jpg",
  "/img10.jpg",
];

export default function Spotlight() {
  const spotlightRef = useRef<HTMLElement>(null);
  const indexRef = useRef<HTMLHeadingElement>(null);
  const imagesContainerRef = useRef<HTMLDivElement>(null);
  const namesContainerRef = useRef<HTMLDivElement>(null);
  const imgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const nameRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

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

    const projectImgs = imgRefs.current.filter(Boolean) as HTMLDivElement[];
    const projectNames = nameRefs.current.filter(Boolean) as HTMLParagraphElement[];
    const totalProjectCount = projectNames.length;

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

        gsap.set(projectIndex, {
          y: progress * moveDistanceIndex,
        });

        gsap.set(projectImagesContainer, {
          y: progress * moveDistanceImages,
        });

        projectImgs.forEach((img) => {
          const imgRect = img.getBoundingClientRect();
          const imgTop = imgRect.top;
          const imgBottom = imgRect.bottom;

          if (
            imgTop <= imgActivationThreshold &&
            imgBottom >= imgActivationThreshold
          ) {
            gsap.set(img, { opacity: 1 });
          } else {
            gsap.set(img, { opacity: 0.5 });
          }
        });

        projectNames.forEach((p, index) => {
          const startProgress = index / totalProjectCount;
          const endProgress = (index + 1) / totalProjectCount;
          const projectProgress = Math.max(
            0,
            Math.min(
              1,
              (progress - startProgress) / (endProgress - startProgress)
            )
          );

          gsap.set(p, {
            y: -projectProgress * moveDistanceNames,
          });

          if (projectProgress > 0 && projectProgress < 1) {
            gsap.set(p, { color: "#fff" });
          } else {
            gsap.set(p, { color: "#4a4a4a" });
          }
        });
      },
    });

    return () => {
      trigger.kill();
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
    };
  }, []);

  return (
    <>

      {/* Spotlight */}
      <section
        ref={spotlightRef}
        className="spotlight relative h-svh w-full overflow-hidden p-8"
      >
        {/* Project Index */}
        <div className="project-index">
          <h1
            ref={indexRef}
            className="text-5xl font-normal uppercase leading-none will-change-transform sm:text-6xl md:text-7xl lg:text-8xl"
            style={{ fontSize: "clamp(3rem, 5vw, 7rem)" }}
          >
            01/10
          </h1>
        </div>

        {/* Project Images */}
        <div
          ref={imagesContainerRef}
          className="project-images absolute left-1/2 top-0 z-[-1] flex w-[35%] -translate-x-1/2 flex-col gap-2 will-change-transform max-[1000px]:w-[calc(100%-4rem)] max-[1000px]:gap-[25svh]"
          style={{ padding: "50svh 0" }}
        >
          {PROJECT_IMAGES.map((src, i) => (
            <div
              key={i}
              ref={(el) => {
                imgRefs.current[i] = el;
              }}
              className="project-img aspect-video w-full overflow-hidden opacity-50 transition-all duration-300 ease-out"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Project Names */}
        <div
          ref={namesContainerRef}
          className="project-names absolute bottom-8 right-8 flex flex-col items-end"
        >
          {PROJECT_NAMES.map((name, i) => (
            <p
              key={i}
              ref={(el) => {
                nameRefs.current[i] = el;
              }}
              className="project-name text-2xl font-medium leading-tight will-change-transform transition-colors duration-300 ease-out max-[1000px]:!text-white"
              style={{ color: "#4a4a4a" }}
            >
              {name}
            </p>
          ))}
        </div>
      </section>
    </>
  );
}