"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "./Container";

gsap.registerPlugin(ScrollTrigger);

const MissionSection = () => {
  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftColRef.current,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      gsap.fromTo(
        rightColRef.current,
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          delay: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 md:py-24 overflow-hidden">
      <Container>
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
          {/* Left Column: Text */}
          <div ref={leftColRef} className="w-full md:w-1/2">
            <h2 className="text-3xl md:text-5xl font-bold text-[#111] mb-6 leading-tight">
              Crafting Digital <span className="text-[#053b5b]">Excellence</span>
            </h2>
            <p className="text-base md:text-lg text-gray-600 mb-6 leading-relaxed">
              At Web-Technality, our mission is to bridge the gap between imagination and reality. We believe that every brand has a unique story, and our job is to tell it through immersive design and robust technology.
            </p>
            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
              We don't just build websites; we create digital ecosystems that drive growth, engage users, and leave a lasting impression.
            </p>
          </div>

          {/* Right Column: Visual/Image */}
          <div ref={rightColRef} className="w-full md:w-1/2 md:mb-0 mb-16">
            <div className="relative w-full aspect-square md:aspect-[4/3] bg-gray-200 rounded-2xl overflow-hidden shadow-2xl">
               <img 
                 src="/images/aboutimg.webp" 
                 alt="Innovation and teamwork" 
                 className="w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-gradient-to-br from-[#053b5b]/20 to-transparent"></div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default MissionSection;
