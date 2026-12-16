"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const Navbar = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Add a shadow and slightly darker glass when scrolling
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Works", href: "/work" },
    { name: "About", href: "/about" },
    { name: "Shop", href: "/shop" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    // Added backdrop-blur-xl, bg-white/50, border-white/20, and sticky positioning
    <nav
      className={`sticky top-0 z-50 w-full backdrop-blur-lg border-b border-white/20 transition-all duration-300 ${
        isScrolled
          ? "bg-black/70 shadow-lg" // Stronger glass when scrolled
          : "bg-black/40" // Lighter glass at the very top
      } text-[var(--foreground)] py-4`}
    >
      <div className="flex justify-between items-center px-[4vw]">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <img src="/logo.png" alt="logo" className="h-8 md:h-10 w-auto" />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex gap-8 xl:gap-16">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative transition-colors hover:text-[var(--main)] ${
                  isActive ? "text-[var(--main)] font-semibold" : ""
                }`}
              >
                {link.name}
                {/* Active Page Indicator */}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 h-[2px] w-full bg-[var(--main)]" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right Side (CTA + Mobile Toggle) */}
        <div className="flex items-center gap-4">
          <Link
            // Glass-like button styling
            className="border border-[var(--foreground)]/10 bg-black/50 backdrop-blur-md font-medium hover:border-[var(--main)] hover:text-[var(--main)] py-2 px-4 text-sm md:text-base whitespace-nowrap transition-all hidden md:block shadow-sm hover:shadow-md"
            href="/#book"
          >
            Get In Touch
          </Link>

          {/* Mobile Menu Button (Hamburger) */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            <span
              className={`block h-0.5 w-6 bg-current transition-transform duration-300 ${
                isMobileMenuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-current transition-opacity duration-300 ${
                isMobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-current transition-transform duration-300 ${
                isMobileMenuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown - also glass-like */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen
            ? "max-h-96 opacity-100 mt-4 border-t border-white/20"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col px-[4vw] gap-4 py-6 bg-white/30 backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-lg transition-colors ${
                  isActive
                    ? "text-[var(--main)] font-semibold"
                    : "text-[var(--foreground)]"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <Link
            href="/#book"
            onClick={() => setIsMobileMenuOpen(false)}
            className="border border-[var(--foreground)]/10 bg-[var(--background)]/50 text-center font-medium py-2 px-4 mt-2 hover:border-[var(--main)] hover:text-[var(--main)] transition-all shadow-sm"
          >
            Get In Touch
          </Link>
        </div>
      </div>
    </nav>
  );
};
