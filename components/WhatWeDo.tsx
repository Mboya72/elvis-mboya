"use client";

import Image from "next/image";

export default function WhatWeDo() {
  const services = [
    {
      title: "Brand Building & Strategy.",
      description: "Lorem ipsum do adipiscing elit Ut elit tellus luctus nec ullamcorper mattis pulvinar dapibus leo.",
      image: "/card-img-1.jpg", // Replace with your image
      isCenter: false,
      theme: "dark",
    },
    {
      title: "Creative Digital Solution.",
      description: "Lorem ipsum do adipiscing elit Ut elit tellus luctus nec ullamcorper mattis pulvinar dapibus leo.",
      image: "/card-img-2.jpg", // Replace with your image
      isCenter: true,
      theme: "blue",
    },
    {
      title: "Marketing & Campaign.",
      description: "Lorem ipsum do adipiscing elit Ut elit tellus luctus nec ullamcorper mattis pulvinar dapibus leo.",
      image: "/card-img-3.jpg", // Replace with your image
      isCenter: false,
      theme: "dark",
    },
  ];

  return (
    <section className="flex min-h-screen flex-col justify-center bg-[#1e1e1e] px-[4vw] py-12 text-white lg:h-screen lg:py-16">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col lg:h-full">
        
        {/* Header Area */}
        <div className="mb-8 flex flex-col items-start justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end">
          <div className="flex flex-col">
            <div className="mb-4 flex items-center gap-4">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" fill="#b8ff00"/>
              </svg>
              <span className="font-[family-name:var(--font-barlow)] text-sm font-bold uppercase tracking-widest text-white">
                What We Do
              </span>
            </div>
            
            <h2 className="max-w-[900px] font-[family-name:var(--font-barlow)] text-4xl font-black uppercase leading-[0.9] tracking-tight md:text-5xl lg:text-6xl xl:text-7xl">
              Designing and Developing for seamless and enjoyable interactions.
            </h2>
          </div>

          <a 
            href="#services" 
            className="group flex shrink-0 items-center gap-4 border border-[#b8ff00] px-6 py-3 font-[family-name:var(--font-barlow)] text-sm font-bold uppercase tracking-widest transition-colors hover:bg-[#b8ff00] hover:text-[#1e1e1e]"
          >
            All Services
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>

        {/* Cards Grid */}
        <div className="grid flex-1 grid-cols-1 gap-6 md:grid-cols-3">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`flex flex-col overflow-hidden ${
                service.theme === "blue" ? "bg-[#0000ee]" : "bg-[#2a2a2a]"
              }`}
            >
              {/* Top half (Text) - Only for non-center cards */}
              {!service.isCenter && (
                <div className="flex flex-col p-6 md:p-8">
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <h3 className="font-[family-name:var(--font-barlow)] text-2xl font-bold uppercase leading-none md:text-3xl lg:text-4xl">
                      {service.title}
                    </h3>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#b8ff00] text-[#1e1e1e] md:h-12 md:w-12">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 17L17 7M17 7H7M17 7V17"/>
                      </svg>
                    </div>
                  </div>
                  <div className="mb-6 h-[1px] w-full bg-gray-500/30"></div>
                  <p className="font-[family-name:var(--font-dm-mono)] text-xs leading-relaxed text-gray-400 md:text-sm">
                    {service.description}
                  </p>
                </div>
              )}

              {/* Image section - flex-1 makes it fill remaining height on large screens */}
              <div className={`relative w-full flex-1 ${!service.isCenter ? "min-h-[200px]" : ""}`}>
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover grayscale transition-all duration-500 hover:grayscale-0"
                />
              </div>

              {/* Bottom half (Text) - Only for center card */}
              {service.isCenter && (
                <div className="flex flex-col p-6 md:p-8">
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <h3 className="font-[family-name:var(--font-barlow)] text-2xl font-bold uppercase leading-none md:text-3xl lg:text-4xl">
                      {service.title}
                    </h3>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#b8ff00] text-[#1e1e1e] md:h-12 md:w-12">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 17L17 7M17 7H7M17 7V17"/>
                      </svg>
                    </div>
                  </div>
                  <div className="mb-6 h-[1px] w-full bg-gray-500/30"></div>
                  <p className="font-[family-name:var(--font-dm-mono)] text-xs leading-relaxed text-blue-200 md:text-sm">
                    {service.description}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}