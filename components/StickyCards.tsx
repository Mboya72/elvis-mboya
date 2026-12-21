"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Image from "next/image";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export default function StickyCards() {
  const containerRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    // Smoother Lenis config
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.1,
      touchMultiplier: 1.5,
    });

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    const cards = cardsRef.current.filter(Boolean);
    const totalCards = cards.length;
    const segmentSize = 1 / totalCards;

    const cardYOffset = 5;
    const cardScaleStep = 0.075;

    cards.forEach((card, i) => {
      gsap.set(card, {
        xPercent: -50,
        yPercent: -50 + i * cardYOffset,
        scale: 1 - i * cardScaleStep,
      });
    });

    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      // Shorter scroll distance = faster animation
      end: `+=${window.innerHeight * 5}px`,
      pin: true,
      pinSpacing: true,
      // Lower scrub = more responsive / snappier
      scrub: 0.5,
      onUpdate: (self) => {
        const progress = self.progress;

        const activeIndex = Math.min(
          Math.floor(progress / segmentSize),
          totalCards - 1,
        );
        const segProgress =
          (progress - activeIndex * segmentSize) / segmentSize;

        cards.forEach((card, i) => {
          if (i < activeIndex) {
            gsap.set(card, {
              yPercent: -250,
              rotationX: 35,
            });
          } else if (i === activeIndex) {
            gsap.set(card, {
              yPercent: gsap.utils.interpolate(-50, -200, segProgress),
              rotationX: gsap.utils.interpolate(0, 35, segProgress),
              scale: 1,
            });
          } else {
            const behindIndex = i - activeIndex;
            const currentYOffset = (behindIndex - segProgress) * cardYOffset;
            const currentScale =
              1 - (behindIndex - segProgress) * cardScaleStep;

            gsap.set(card, {
              yPercent: -50 + currentYOffset,
              rotationX: 0,
              scale: currentScale,
            });
          }
        });
      },
    });

    return () => {
      trigger.kill();
      gsap.ticker.remove(tickerFn);
      lenis.off("scroll", onScroll);
      lenis.destroy();
    };
  }, []);

  const cardData = [
    {
      id: "card-1",
      bgClass: "bg-[#3d2fa9]",
      zClass: "z-[5]",
      label: "Quiet Control",
      title: "Dentists @ the place",
      img: "/images/dentists-at-the-place1.png",
      href: "/work/dentists-at-the-place",
    },
    {
      id: "card-2",
      bgClass: "bg-[#ff7722]",
      zClass: "z-[4]",
      label: "Fluid Structures",
      title: "Konfidental Clinic",
      img: "/images/konfidental-clinic1.png",
      href: "/works/skyline-drift",
    },
    {
      id: "card-3",
      bgClass: "bg-[#ff3d33]",
      zClass: "z-[3]",
      label: "Wired Thought",
      title: "Engsoft",
      img: "/images/engsoft1.png",
      href: "/works/neural-assembly",
    },
    {
      id: "card-4",
      bgClass: "bg-[#785f47]",
      zClass: "z-[2]",
      label: "Silent Repetition",
      title: "Vyee Technologies",
      img: "/images/vyee1.png",
      href: "/works/learning-loop",
    },
  ];

  return (
    <section
      ref={containerRef}
      className="relative h-[100svh] w-full overflow-hidden [perspective:1000px] bg-[var(--foreground)]" // Added bg just in case
    >
      {/* Title */}
      <h1 className="absolute left-1/2 top-[6.5vh] z-20 -translate-x-1/2 font-[family-name:var(--font-barlow)] text-[44px] font-extrabold uppercase text-[var(--background)]">
        Works
      </h1>

      {/* Cards Container - shifted up slightly to make room for the button */}
      <div className="absolute inset-0 z-10 flex h-full w-full items-center justify-center top-[-4vh]">
        {cardData.map((card, i) => (
          <Link
            key={card.id}
            href={card.href}
            ref={(el) => {
              if (el) cardsRef.current[i] = el as unknown as HTMLDivElement;
            }}
            className={`absolute left-1/2 top-1/2 flex h-[72%] w-[calc(100%-4rem)] origin-bottom flex-col items-center justify-center gap-4 rounded-2xl p-10 text-white will-change-transform md:h-[60%] md:w-[65%] md:flex-row ${card.bgClass} ${card.zClass}`}
          >
            <div className="flex h-full w-full flex-1 flex-col justify-between p-2 md:w-auto">
              <p className="font-[family-name:var(--font-dm-mono)] text-[0.9rem] uppercase">
                {card.label}
              </p>
              <div className="flex flex-col gap-3">
                <h1 className="font-[family-name:var(--font-barlow)] text-[3rem] font-extrabold uppercase leading-none">
                  {card.title}
                </h1>
                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest opacity-70 transition-opacity duration-300 group-hover:opacity-100">
                  View project
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
            <div className="relative h-full w-full flex-1 overflow-hidden rounded-xl md:w-auto">
              <Image
                src={card.img}
                alt={card.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain rounded-2xl"
              />
            </div>
          </Link>
        ))}
      </div>

      {/* More Works Button - Absolute positioned at the bottom */}
      <div className="absolute bottom-8 left-0 z-20 flex w-full justify-center md:bottom-12">
        <Link
          href="/works"
          className="group relative flex items-center gap-4 overflow-hidden rounded-full border border-[var(--background)]/30 px-8 py-3 md:py-4 font-[family-name:var(--font-jetbrains)] text-xs md:text-sm font-medium uppercase tracking-widest text-[var(--background)] transition-all duration-300 hover:border-[var(--main)]"
        >
          {/* Background Hover Fill */}
          <div className="absolute inset-0 h-full w-0 bg-[var(--main)] transition-all duration-500 ease-out group-hover:w-full" />

          <span className="relative z-10 transition-colors duration-300 group-hover:text-[#0a0a0a]">
            View More Works
          </span>

          <div className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--background)] text-[var(--foreground)] transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-[#0a0a0a] group-hover:text-[var(--main)]">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
        </Link>
      </div>
    </section>
  );
}
