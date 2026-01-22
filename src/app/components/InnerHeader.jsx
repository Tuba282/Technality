"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const InnerHeader = ({
  title = "Page Title",
  subtitle = ""
}) => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const lineRef = useRef(null);
  const watermarkRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Content Animations
      tl.fromTo(
        titleRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
        }
      )
        .fromTo(
          subtitleRef.current,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.5"
        )
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.4,
            ease: "power2.out",
          },
          "-=0.4"
        );

      // Watermark Parallax & Reveal
      gsap.fromTo(watermarkRef.current,
        { opacity: 0, scale: 0.8, rotate: -5 },
        {
          opacity: 0.5, // Increased opacity for better visibility
          scale: 1,
          rotate: 0,
          duration: 2,
          ease: "power3.out"
        }
      );

      gsap.to(watermarkRef.current, {
        y: "30%", // Parallax movement
        scrollTrigger: {
          trigger: watermarkRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    });

    return () => ctx.revert();
  }, [title, subtitle]);

  return (
    <section className="w-full pt-20 pb-24 md:pt-12 md:pb-12 text-center relative overflow-hidden ">

      {/* Watermark Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
        <img
          ref={watermarkRef}
          src="/images/technality-hero.webp"
          alt="Watermark"
          className="w-[80%] md:w-[80%] lg:w-[80%] object-contain opacity-0" // Initial opacity 0, handled by GSAP
        />
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">

        {/* Title */}
        <h1
          ref={titleRef}
          className="text-4xl md:text-5xl lg:text-7xl font-bold text-[#053b5b] mb-6 leading-tight"
        >
          {title}
        </h1>

        {/* Decorative Line */}
        <div
          ref={lineRef}
          className="w-24 h-1 bg-[#053b5b] mx-auto rounded-full mb-8 origin-center"
        />

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="text-lg md:text-xl lg:text-2xl text-gray-500 max-w-3xl mx-auto leading-relaxed font-light"
        >
          {subtitle}
        </p>

      </div>
    </section>
  );
};

export default InnerHeader;