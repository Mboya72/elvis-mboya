import MagneticGrid from "@/components/MagneticGrid";
import { Navbar } from "@/components/navbar";
import React from "react";

export const Homepage = () => {
  return (
    <div>
      <div className="sticky top-4 z-50">
        <Navbar />
      </div>

      <section
        id="hero"
        className="px-[4vw] mt-15 min-h-[87vh] w-full overflow-hidden flex flex-col justify-center"
      >
        <h2 className="text-2xl mb-4">Elvis Mboya Designs</h2>
        <img 
          src="/images/portfolio.png" 
          alt="portfolio" 
          className="w-full max-w-8xl mx-auto object-cover mb-6"
        />
        <p className="text-xl md:text-2xl lg:text-[30px] text-center font-thin leading-tight">
          Designing with precision, coding with intention <br className="hidden md:block" />
          for brands, startups, and entrepreneurs ready <br className="hidden md:block" />
          to grow through smart digital experiences.
        </p>
        <div className="mt-10 flex flex-wrap justify-center md:justify-between gap-4 text-lg md:text-2xl text-center">
          <p>Graphic Design</p>
          <p>Visual Artist</p>
          <p>UI/UX Design</p>
          <p>Web Development</p>
        </div>
      </section>

      <section
        id="about"
        className="min-h-screen px-[4vw] py-20 bg-[var(--foreground)] text-[#0a0a0a] flex flex-col lg:flex-row justify-between gap-10 lg:gap-5"
      >
        {/* Right (Moved to Top on Mobile) */}
        <div className="w-full lg:max-w-xl gap-5 flex flex-col order-1 lg:order-1">
          {/* Profile Image */}
          <img
            src="/images/elvis.png"
            alt="Elvis Portrait"
            className="w-full max-w-sm mx-auto lg:max-w-full h-auto object-contain max-h-[400px] mb-8 lg:mb-12"
          />

          {/* Software Skills */}
          <div className="border border-[#0a0a0a] p-4 rounded-xl">
            <h2 className="text-xl font-bold mb-4">Software Skills</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Photoshop */}
              <div className="flex items-center gap-3">
                <div className="bg-[#0a0a0a] text-[var(--foreground)] font-bold rounded w-10 h-10 flex items-center justify-center text-sm shrink-0">
                  Ps
                </div>
                <div>
                  <p className="text-sm font-bold leading-tight">
                    Adobe Photoshop
                  </p>
                  <p className="text-xs text-gray-400">
                    Design, Photomanipulation
                  </p>
                </div>
              </div>

              {/* After Effects */}
              <div className="flex items-center gap-3">
                <div className="bg-[#0a0a0a] text-[var(--foreground)] font-bold rounded w-10 h-10 flex items-center justify-center text-sm shrink-0">
                  Ae
                </div>
                <div>
                  <p className="text-sm font-bold leading-tight">
                    Adobe After Effects
                  </p>
                  <p className="text-xs text-gray-400">Motion Graphics</p>
                </div>
              </div>

              {/* Illustrator */}
              <div className="flex items-center gap-3">
                <div className="bg-[#0a0a0a] text-[var(--foreground)] font-bold rounded w-10 h-10 flex items-center justify-center text-sm shrink-0">
                  Ai
                </div>
                <div>
                  <p className="text-sm font-bold leading-tight">
                    Adobe Illustrator
                  </p>
                  <p className="text-xs text-gray-400">
                    Illustration, Vector Design
                  </p>
                </div>
              </div>

              {/* Adobe XD */}
              <div className="flex items-center gap-3">
                <div className="bg-[#0a0a0a] text-[var(--foreground)] font-bold rounded w-10 h-10 flex items-center justify-center text-sm shrink-0">
                  Xd
                </div>
                <div>
                  <p className="text-sm font-bold leading-tight">Adobe XD</p>
                  <p className="text-xs text-gray-400">UI Design</p>
                </div>
              </div>

              {/* InDesign */}
              <div className="flex items-center gap-3">
                <div className="bg-[#0a0a0a] text-[var(--foreground)] font-bold rounded w-10 h-10 flex items-center justify-center text-sm shrink-0">
                  Id
                </div>
                <div>
                  <p className="text-sm font-bold leading-tight">
                    Adobe InDesign
                  </p>
                  <p className="text-xs text-gray-400">Advanced typography</p>
                </div>
              </div>

              {/* Figma */}
              <div className="flex items-center gap-3">
                <div className="bg-[#0a0a0a] text-[var(--foreground)] font-bold rounded w-10 h-10 flex items-center justify-center text-sm shrink-0">
                  Figma
                </div>
                <div>
                  <p className="text-sm font-bold leading-tight">Figma</p>
                  <p className="text-xs text-gray-400">
                    UI/UX Design, Prototyping
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Programming Skills */}
          <div className="border border-[#0a0a0a] p-3 rounded-xl">
            <h2 className="text-xl font-bold mb-4">Programming Skills</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* JavaScript */}
              <div className="flex items-center gap-3">
                <div className="bg-[#0a0a0a] text-[var(--foreground)] font-bold rounded w-10 h-10 flex items-center justify-center text-sm shrink-0">
                  JS
                </div>
                <p className="text-sm font-bold">Javascript</p>
              </div>

              {/* HTML */}
              <div className="flex items-center gap-3">
                <div className="bg-[#0a0a0a] text-[var(--foreground)] font-bold rounded w-10 h-10 flex items-center justify-center text-sm shrink-0">
                  H5
                </div>
                <p className="text-sm font-bold">HTML</p>
              </div>

              {/* CSS */}
              <div className="flex items-center gap-3">
                <div className="bg-[#0a0a0a] text-[var(--foreground)] font-bold rounded w-10 h-10 flex items-center justify-center text-sm shrink-0">
                  CSS
                </div>
                <p className="text-sm font-bold">CSS</p>
              </div>

              {/* Python */}
              <div className="flex items-center gap-3">
                <div className="bg-[#0a0a0a] text-[var(--foreground)] font-bold rounded w-10 h-10 flex items-center justify-center text-sm shrink-0">
                  Py
                </div>
                <p className="text-sm font-bold">Python</p>
              </div>

              {/* TypeScript */}
              <div className="flex items-center gap-3">
                <div className="bg-[#0a0a0a] text-[var(--foreground)] font-bold rounded w-10 h-10 flex items-center justify-center text-sm shrink-0">
                  TS
                </div>
                <p className="text-sm font-bold">TypeScript</p>
              </div>

              {/* Tailwind */}
              <div className="flex items-center gap-3">
                <div className="bg-[#0a0a0a] text-[var(--foreground)] font-bold rounded w-10 h-10 flex items-center justify-center text-sm shrink-0">
                  TW
                </div>
                <p className="text-sm font-bold">Tailwind CSS</p>
              </div>
            </div>
          </div>
        </div>

        {/* Middle */}
        <div className="w-full lg:max-w-md flex flex-col gap-6 lg:gap-10 text-[color:var(--background)] order-2 lg:order-2">
          {/* Bio Paragraph */}
          <p className="text-base lg:text-lg leading-relaxed mb-4">
            I'm a multidisciplinary designer and developer passionate about
            turning ideas into meaningful digital experiences. With a strong
            foundation in graphic design, web design, and UI/UX, I craft visuals
            that not only look good but work beautifully. I bridge creativity
            and code to build websites that tell stories, engage users, and
            elevate brands. Every pixel, color, and line of code I create is
            driven by purpose — to design with clarity, develop with precision,
            and deliver results that inspire.
          </p>

          {/* Education */}
          <div className="border border-[#0a0a0a] rounded-xl p-4">
            <h2 className="text-xl font-bold mb-3">Education</h2>
            <div>
              <p className="text-sm font-bold">2024 - 2025</p>
              <p className="text-base font-semibold">Moringa School</p>
              <p className="text-xs text-gray-400">
                Certificate in Software Engineering
              </p>
            </div>
          </div>

          {/* Languages */}
          <div className="border border-[#0a0a0a] rounded-xl p-4">
            <h2 className="text-xl font-bold mb-3">Languages</h2>
            <div className="flex justify-between text-sm">
              <p>Kiswahili</p>
              <p>English</p>
            </div>
          </div>

          {/* Hobbies */}
          <div className="border border-[#0a0a0a] rounded-xl p-4">
            <h2 className="text-xl font-bold mb-3">Hobbies</h2>
            <div className="grid grid-cols-2 gap-y-2 text-sm">
              <p>Painting Artist</p>
              <p>3d Artist</p>
              <p>Pencil Artist</p>
              <p>Part-time Tailor</p>
              <p>Biro Artist</p>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="w-full lg:w-auto flex flex-col items-center justify-start order-3 lg:order-3 mt-6 lg:mt-0">
          <img 
            src="/images/about.png" 
            alt="Elvis" 
            className="w-full max-w-sm lg:max-w-2xl object-contain" 
          />
          <div className="mt-4 text-center">
            <h2 className="text-2xl mb-4">Looking for Inspiration?</h2>
            <a
              href="#works"
              className="inline-block border border-[var(--main)] bg-[var(--background)] text-[var(--foreground)] font-bold py-3 px-10 rounded-full text-lg hover:scale-105 transition-transform"
            >
              See Our Work
            </a>
          </div>
        </div>
      </section>
      <section id="clients" className="min-h-screen px-[4vw]">
        <MagneticGrid />
      </section>
      <section id="works" className="min-h-screen px-[4vw]"></section>
      <section id="book" className="min-h-screen px-[4vw]"></section>
      <footer id="footer" className="min-h-screen px-[4vw]"></footer>
    </div>
  );
};