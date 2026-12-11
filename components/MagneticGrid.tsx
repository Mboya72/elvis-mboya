"use client";

import { useEffect, useRef } from "react";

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
        // The highlight color will mix over the logos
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

  return (
    <div id="clients" className="bg-[#0a0a0a] w-full min-h-screen flex flex-col relative py-16">
      
      {/* Added the Clients Title */}
      <h2 className="text-[var(--foreground)] text-center text-3xl md:text-7xl font-bold mb-10 z-10">
        Clients
      </h2>

      <div
        ref={containerRef}
        className="relative w-full h-full flex items-center justify-center flex-1"
      >
        {/* Changed to the 3-over-2 grid layout you wanted */}
        <div className="relative w-[90%] max-w-8xl flex flex-col border border-white/20">
          
          {/* Top Row (3 columns) */}
          <div className="flex-1 flex flex-col md:flex-row justify-center items-center h-full border-b border-white/20">
            {/* Client 1 */}
            <div className="grid-item flex-1 flex justify-center items-center w-full py-[60px] md:py-0 md:h-[250px] border-b md:border-b-0 md:border-r border-white/20 cursor-crosshair bg-[#ccff00] overflow-hidden">
              <img src="/images/dentist.png" alt="Dentists" className="w-full h-full object-cover" />
            </div>
            {/* Client 2 */}
            <div className="grid-item flex-1 flex justify-center items-center w-full py-[60px] md:py-0 md:h-[250px] border-b md:border-b-0 md:border-r border-white/20 cursor-crosshair bg-white overflow-hidden">
              <img src="/images/konfidental.png" alt="Konfidental" className="w-full h-full object-cover" />
            </div>
            {/* Client 3 */}
            <div className="grid-item flex-1 flex justify-center items-center w-full py-[60px] md:py-0 md:h-[250px] cursor-crosshair bg-[#1a1a1a] overflow-hidden">
              <img src="/images/32.png" alt="32 Studio" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Bottom Row (2 columns) */}
          <div className="flex-1 flex flex-col md:flex-row justify-center items-center h-full">
            {/* Client 4 */}
            <div className="grid-item flex-1 flex justify-center items-center w-full py-[60px] md:py-0 md:h-[250px] border-b md:border-b-0 md:border-r border-white/20 cursor-crosshair bg-white overflow-hidden">
              <img src="/images/engsoft.png" alt="Engsoft" className="w-full h-full object-cover" />
            </div>
            {/* Client 5 */}
            <div className="grid-item flex-1 flex justify-center items-center w-full py-[60px] md:py-0 md:h-[250px] cursor-crosshair bg-[#eef5fc] overflow-hidden">
              <img src="/images/wyee.png" alt="Wyee" className="w-full h-full object-cover" />
            </div>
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