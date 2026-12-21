import React from "react";
import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="relative w-full overflow-hidden bg-[#1a1a1a] text-[#a3a3a3] font-[family-name:var(--font-manrope)]">
      {/* Main Footer Content */}
      <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col gap-12 px-[4vw] pt-24 pb-32 md:flex-row md:justify-between">
        {/* Left Column - Logo & Contact */}
        <div className="flex w-full flex-col gap-8 md:w-1/4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src="logo.png" alt="Aurelia Logo" className="h-16 w-16" />
            <div className="flex flex-col leading-none text-white">
              <span className="font-[family-name:var(--font-barlow)] text-3xl font-bold uppercase tracking-wider">
                EM
              </span>
              <span className="text-[1rem] tracking-normal text-[var(--main)] ">
                Designs
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm leading-relaxed">Nairobi, Kenya</p>
          </div>

          <div className="flex flex-col gap-2">
            <h4 className="font-[family-name:var(--font-barlow)] text-sm font-bold uppercase text-white tracking-wider">
              Contact Me
            </h4>
            <p className="text-sm">+254 727 168 320</p>
          </div>
        </div>

        {/* Middle Left - Pages */}
        <div className="flex w-full flex-col gap-6 md:w-1/5">
          <h4 className="font-[family-name:var(--font-barlow)] text-xl font-bold uppercase text-[#b8ff00]">
            Pages
          </h4>
          <ul className="flex flex-col gap-4 text-sm">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="transition-colors hover:text-white"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="transition-colors hover:text-white"
              >
                Our Services
              </Link>
            </li>
            <li>
              <Link
                href="/portfolio"
                className="transition-colors hover:text-white"
              >
                Portfolio
              </Link>
            </li>
            <li>
              <Link href="/faqs" className="transition-colors hover:text-white">
                FAQs
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="transition-colors hover:text-white"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Middle Right - Socials */}
        <div className="flex w-full flex-col gap-6 md:w-1/5">
          <h4 className="font-[family-name:var(--font-barlow)] text-xl font-bold uppercase text-[#b8ff00]">
            Connect With Me
          </h4>
          <ul className="flex flex-col gap-4 text-sm">
            <li>
              <a
                href="https://www.instagram.com/elvis.mboya.designs"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#b8ff00] text-xs font-bold text-black">
                  I
                </span>
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Mboya72"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#b8ff00] text-xs font-bold text-black">
                  G
                </span>
                Github
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/elvis-mboya"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#b8ff00] text-xs font-bold text-black">
                  in
                </span>
                Linkedin
              </a>
            </li>
            <li>
              <a
                href="https://www.behance.net/elvisomboya"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#b8ff00] text-xs font-bold text-black">
                  Be
                </span>
                Behance
              </a>
            </li>
            <li>
              <a
                href="https://dribbble.com/EMdesigns72"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#b8ff00] text-xs font-bold text-black">
                  Dr
                </span>
                Dribbble
              </a>
            </li>
          </ul>
        </div>

        {/* Right Column - Contact Info & Blurb */}
        <div className="flex w-full flex-col gap-8 md:w-1/3">
          <div className="flex flex-col md:flex-row md:items-start md:gap-6">
            <div className="flex flex-col">
              <span className="font-[family-name:var(--font-barlow)] text-3xl font-bold text-white">
                (+254) 727 168 320
              </span>
            </div>
            <div className="flex flex-col mt-2 md:mt-0">
              <span className="font-[family-name:var(--font-barlow)] text-sm font-bold uppercase tracking-wider text-white/50">
                Phone
                <br />
                Number
              </span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-start md:gap-6">
            <div className="flex flex-col">
              <span className="font-[family-name:var(--font-barlow)] text-3xl font-bold text-white">
                elvindio72@gmail.com
              </span>
            </div>
            <div className="flex flex-col mt-2 md:mt-0">
              <span className="font-[family-name:var(--font-barlow)] text-sm font-bold uppercase tracking-wider text-white/50">
                Email
                <br />
                Address
              </span>
            </div>
          </div>

          <p className="max-w-sm text-sm leading-relaxed">
            As an independent web developer and designer, I bridge the gap
            between aesthetics and functionality. I partner with brands,
            startups, and entrepreneurs to craft tailored digital experiences
            that look incredible and perform flawlessly.
          </p>
        </div>
      </div>

      {/* Massive Background Text */}
      <div className="pointer-events-none absolute bottom-16 left-0 flex w-full justify-center overflow-hidden">
        <h1
          className="whitespace-nowrap font-[family-name:var(--font-barlow)] text-[8vw] font-black uppercase leading-[0.75] text-transparent"
          style={{
            WebkitTextStroke: "1px rgba(184, 255, 0, 0.4)", // Lime green outline with low opacity
          }}
        >
          DIGITAL CRAFTSMAN
        </h1>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#161616]">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-[4vw] py-6 text-xs text-white/50 md:flex-row">
          <p>Elvis Mboya Designs © 2024 All rights reserved</p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms of Services
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
