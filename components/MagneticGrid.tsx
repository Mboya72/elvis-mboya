"use client";

import { useEffect, useRef } from "react";
import Link from "next/link"; // if using Next.js

export default function MagneticGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const highlight = highlightRef.current;
    if (!container || !highlight) return;

    const gridItems = container.querySelectorAll<HTMLElement>(".grid-item");
    const firstItem = container.querySelector<HTMLElement>(".grid-item");

    const highlightColors = [
      "#E24E1B", "#4381C1", "#F79824", "#04A777",
      "#5B8C5A", "#2176FF", "#818D92", "#22AAA1",
    ];

    gridItems.forEach((item, index) => {
      item.dataset.color = highlightColors[index % highlightColors.length];
    });

    const moveToElement = (element: HTMLElement) => {
      if (element) {
        const rect = element.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();

        highlight.style.transform = `translate(${
          rect.left - containerRect.left
        }px, ${rect.top - containerRect.top}px)`;
        highlight.style.width = `${rect.width}px`;
        highlight.style.height = `${rect.height}px`;
        highlight.style.backgroundColor = element.dataset.color || "#fff";
      }
    };

    const moveHighlight = (e: MouseEvent) => {
      const hoveredElement = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement;

      if (hoveredElement && hoveredElement.classList.contains("grid-item")) {
        moveToElement(hoveredElement);
      } else if (
        hoveredElement &&
        hoveredElement.parentElement &&
        hoveredElement.parentElement.classList.contains("grid-item")
      ) {
        moveToElement(hoveredElement.parentElement);
      }
    };

    if (firstItem) moveToElement(firstItem);

    container.addEventListener("mousemove", moveHighlight);

    return () => {
      container.removeEventListener("mousemove", moveHighlight);
    };
  }, []);

  // Define your clients with their project links
  const clients = [
    { name: "Dentists at the Place", img: "/images/dentists-at-the-place.png", alt: "Dentists", href: "/projects/dentists-at-the-place", imgWidth: "w-[60%]", bg: "bg-[#ccff00]" },
    { name: "Konfidental", img: "/images/konfidental.png", alt: "Konfidental", href: "/projects/konfidental", imgWidth: "w-[70%]", bg: "bg-white" },
    { name: "32 Studio", img: "/images/32tech.png", alt: "32 Studio", href: "/projects/32-studio", imgWidth: "w-[80%]", bg: "bg-[#1a1a1a]" },
    { name: "Engsoft", img: "/images/engsoft.png", alt: "Engsoft", href: "/projects/engsoft", imgWidth: "w-[40%]", bg: "bg-white" },
    { name: "VYEE", img: "/images/vyee.png", alt: "vyee", href: "/projects/vyee", imgWidth: "w-[40%]", bg: "bg-[#eef5fc]" },
  ];

  return (
    <div id="clients" className="bg-[#0a0a0a] w-full min-h-screen flex flex-col relative py-16">
      <h2 className="text-[var(--foreground)] text-center text-3xl md:text-7xl font-bold mb-10 z-10">
        Clients
      </h2>

      <div
        ref={containerRef}
        className="relative w-full h-full flex items-center justify-center flex-1"
      >
        <div className="relative w-[90%] max-w-8xl flex flex-col border border-white/20">
          {/* Top Row (3 columns) */}
          <div className="flex-1 flex flex-col md:flex-row justify-center items-center h-full border-b border-white/20">
            {clients.slice(0, 3).map((client, i) => (
              <Link
                key={client.name}
                href={client.href}
                className={`grid-item flex-1 flex justify-center items-center w-full py-[60px] md:py-0 md:h-[250px] cursor-crosshair ${client.bg} overflow-hidden ${
                  i < 2 ? "border-b md:border-b-0 md:border-r border-white/20" : ""
                }`}
              >
                <img
                  src={client.img}
                  alt={client.alt}
                  className={`${client.imgWidth} h-full object-contain`}
                />
              </Link>
            ))}
          </div>

          {/* Bottom Row (2 columns) */}
          <div className="flex-1 flex flex-col md:flex-row justify-center items-center h-full">
            {clients.slice(3, 5).map((client, i) => (
              <Link
                key={client.name}
                href={client.href}
                className={`grid-item flex-1 flex justify-center items-center w-full py-[60px] md:py-0 md:h-[250px] cursor-crosshair ${client.bg} overflow-hidden ${
                  i === 0 ? "border-b md:border-b-0 md:border-r border-white/20" : ""
                }`}
              >
                <img
                  src={client.img}
                  alt={client.alt}
                  className={`${client.imgWidth} h-full object-contain`}
                />
              </Link>
            ))}
          </div>
        </div>

        {/* The Highlight Box */}
        <div
          ref={highlightRef}
          className="absolute top-0 left-0 pointer-events-none opacity-80 mix-blend-multiply transition-all duration-[250ms] ease-in-out hidden md:block z-20"
        />
      </div>
    </div>
  );
}