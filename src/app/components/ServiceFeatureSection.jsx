"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "./Container";

gsap.registerPlugin(ScrollTrigger);

const ServiceFeatureSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".feature-bg", {
        scale: 1.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 overflow-hidden">
      <Container>
        <div className="relative h-[500px] md:h-[600px] rounded-[50px] overflow-hidden flex items-center justify-center text-center">
          {/* Background Image with Parallax */}
          <div className="feature-bg absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center"></div>
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
          
          {/* Content */}
          <div className="relative z-10 max-w-4xl px-6">
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
              Design That <span className="text-transparent bg-clip-text bg-[#053b5b]">Speaks</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-200 leading-relaxed">
              We don't just build websites; we craft digital experiences that resonate, engage, and convert.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ServiceFeatureSection;
