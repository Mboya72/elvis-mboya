// providers/TransitionProvider.tsx
"use client";
import { useRef, useEffect } from "react";
import { TransitionRouter } from "next-transition-router";
import gsap from "gsap";
import CustomEase from "gsap/CustomEase";
import SplitText from "gsap/SplitText";

gsap.registerPlugin(CustomEase, SplitText);
CustomEase.create("hop", "0.9, 0, 0.1, 1");

const ROWS = 4;

export default function TransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const gridRef = useRef<HTMLDivElement>(null);
  const blocksRef = useRef<HTMLDivElement[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const wordsRef = useRef<HTMLElement[]>([]);
  const splitRef = useRef<SplitText | null>(null);

  // Hard lock: grid never shows until a real client navigation happens
  const hasNavigated = useRef(false);

  useEffect(() => {
    if (!headingRef.current) return;

    splitRef.current = new SplitText(headingRef.current, {
      type: "words",
      wordsClass: "word",
      mask: "words",
    });
    wordsRef.current = splitRef.current.words as HTMLElement[];
    gsap.set(wordsRef.current, { y: "100%" });

    // Grid starts completely hidden and inert
    gsap.set(gridRef.current, { opacity: 0, pointerEvents: "none", visibility: "hidden" });
    gsap.set(blocksRef.current, { scaleX: 0 });

    return () => splitRef.current?.revert();
  }, []);

  const animateIn = (next: () => void) => {
    const tl = gsap.timeline({ onComplete: next });

    // Reveal grid visually first
    tl.set(gridRef.current, {
      visibility: "visible",
      opacity: 1,
      pointerEvents: "all",
    });
    tl.set(blocksRef.current, { transformOrigin: "left center", scaleX: 0 });
    tl.set(wordsRef.current, { y: "100%" });

    tl.to(blocksRef.current, {
      scaleX: 1,
      duration: 1,
      ease: "hop",
      stagger: 0.075,
    });

    tl.to(
      wordsRef.current,
      { y: "0%", duration: 1, ease: "power4.out", stagger: 0.1 },
      "-=0.6"
    );

    return tl;
  };

  const animateOut = (next: () => void) => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(gridRef.current, {
          pointerEvents: "none",
          opacity: 0,
          visibility: "hidden",
        });
        next();
      },
    });

    tl.set(blocksRef.current, { transformOrigin: "right center", scaleX: 1 });

    tl.to(wordsRef.current, {
      y: "100%",
      duration: 0.8,
      ease: "power4.out",
      stagger: 0.1,
    });

    tl.to(
      blocksRef.current,
      { scaleX: 0, duration: 1, ease: "hop", stagger: 0.075 },
      "-=0.6"
    );

    return tl;
  };

  return (
    <TransitionRouter
      auto
      leave={(next) => {
        // First navigation: this IS a real click, so mark it
        hasNavigated.current = true;
        const tl = animateIn(next);
        return () => tl.kill();
      }}
      enter={(next) => {
        // First-ever enter (initial page load) — skip entirely.
        // Only play the reveal if we actually navigated client-side.
        if (!hasNavigated.current) {
          next();
          return;
        }

        const tl = animateOut(next);
        return () => tl.kill();
      }}
    >
      <div ref={gridRef} className="transition-grid">
        {Array.from({ length: ROWS }).map((_, i) => (
          <div
            key={i}
            className="transition-block"
            ref={(el) => {
              if (el) blocksRef.current[i] = el;
            }}
          />
        ))}
      </div>
      <div className="transition-text">
        <h1 ref={headingRef}>EM Designs</h1>
      </div>
      {children}
    </TransitionRouter>
  );
}