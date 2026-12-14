// components/ServiceSection.tsx
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SERVICES = [
  {
    title: "Custom Web Development",
    description:
      "We provide bespoke web development solutions tailored to your business needs. Our team ensures top-notch performance and scalability.",
    image: "/images/img1.jpg",
    alt: "Web Development",
  },
  {
    title: "Mobile App Development",
    description:
      "Crafting intuitive and engaging mobile applications for both Android and iOS platforms. Enhance your user experience with our expert team.",
    image: "/images/img2.jpg",
    alt: "App Development",
  },
  {
    title: "Digital Marketing",
    description:
      "Comprehensive digital marketing services to boost your online presence. From SEO to social media campaigns, we cover it all.",
    image: "/images/img3.jpg",
    alt: "Digital Marketing",
  },
  {
    title: "Cloud Solutions",
    description:
      "Reliable and secure cloud solutions to streamline your business operations. Leverage the power of the cloud with our expertise.",
    image: "/images/img4.jpg",
    alt: "Cloud Solutions",
  },
  {
    title: "IT Consultancy",
    description:
      "Expert IT consultancy services to guide your business through digital transformation. Optimize your IT infrastructure with our insights.",
    image: "/images/img5.jpg",
    alt: "IT Consultancy",
  },
];

export function ServiceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  // Lenis smooth scroll wired into GSAP's ticker
  useEffect(() => {
    const lenis = new Lenis();

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // All the ScrollTrigger logic, scoped to the section
  useGSAP(
    () => {
      const services = gsap.utils.toArray<HTMLElement>(".service");

      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const service = entry.target as HTMLElement;
            const imgContainer = service.querySelector<HTMLElement>(".img");
            if (!imgContainer) return;

            // Grow the image container as the service scrolls past
            ScrollTrigger.create({
              trigger: service,
              start: "bottom bottom",
              end: "top top",
              scrub: true,
              onUpdate: (self) => {
                const newWidth = 30 + 70 * self.progress;
                gsap.to(imgContainer, {
                  width: `${newWidth}%`,
                  duration: 0.1,
                  ease: "none",
                });
              },
            });

            // Grow the row height as it enters
            ScrollTrigger.create({
              trigger: service,
              start: "top bottom",
              end: "top top",
              scrub: true,
              onUpdate: (self) => {
                const newHeight = 150 + 300 * self.progress;
                gsap.to(service, {
                  height: `${newHeight}px`,
                  duration: 0.1,
                  ease: "none",
                });
              },
            });

            obs.unobserve(service);
          });
        },
        { root: null, rootMargin: "0px", threshold: 0.1 }
      );

      services.forEach((service) => observer.observe(service));

      return () => {
        observer.disconnect();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="bg-black px-[2em] py-[8em] flex flex-col"
    >
      {/* HEADER */}
      <div className="w-full flex gap-[4em]">
        <div className="flex-[2]" />
        <div className="flex-[5] p-[1em]">
          <h1 className="text-white text-3xl md:text-[36px] font-medium">
            All Services
          </h1>
        </div>
      </div>

      {/* ROWS */}
      {SERVICES.map((service) => (
        <div
          key={service.title}
          className="service flex gap-[2em] h-[150px] border-t border-white/20 overflow-hidden"
        >
          {/* Left: text */}
          <div className="flex-[2] w-full h-full flex flex-col justify-between p-[1em]">
            <h1 className="text-white text-2xl md:text-[36px] font-medium leading-tight">
              {service.title}
            </h1>
            <p className="text-white text-sm md:text-[15px] font-normal leading-[150%]">
              {service.description}
            </p>
          </div>

          {/* Right: image */}
          <div className="flex-[5] w-full h-full p-[1em]">
            <div className="img w-[30%] h-full rounded-[10px] overflow-hidden">
              <Image
                src={service.image}
                alt={service.alt}
                width={800}
                height={600}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}