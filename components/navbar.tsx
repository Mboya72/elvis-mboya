import React from "react";

export const Navbar = () => {
  return (
    <nav className="w-full">
      <div className="flex justify-between items-center mt-6 px-[4vw]">
        <a href="#">
          {" "}
          <img src="/logo.png" alt="logo" className="h-8 md:h-10 w-auto" />
        </a>

        {/* Hidden on mobile/tablet, shows on large screens */}
        <div className="hidden lg:flex gap-8 xl:gap-16">
          <a href="/Homepage" className="hover:text-[var(--main)] transition-colors">Home</a>
          <a href="/Work" className="hover:text-[var(--main)] transition-colors">Works</a>
          <a href="/about" className="hover:text-[var(--main)] transition-colors">About</a>
          <a href="/Shop" className="hover:text-[var(--main)] transition-colors">Shop</a>
          <a href="/Contact" className="hover:text-[var(--main)] transition-colors">Contact</a>
        </div>

        <div>
          <a className="border font-medium hover:border-[#ccff00] hover:text-[var(--main)] border-amber-50 py-2 px-4 text-sm md:text-base whitespace-nowrap" href="#book">
            Get In Touch
          </a>
        </div>
      </div>
    </nav>
  );
};