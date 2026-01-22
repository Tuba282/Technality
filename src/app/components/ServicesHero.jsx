"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "./Container";

gsap.registerPlugin(ScrollTrigger);

const ServicesHero = () => {
  const heroRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        ".hero-text-line",
        { y: 100, opacity: 0, rotateX: 45 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.2,
          stagger: 0.2,
          ease: "power4.out",
        }
      )
      .fromTo(
        ".hero-sub",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
        },
        "-=0.5"
      );

      // Parallax Background
      gsap.to(".hero-bg-blob", {
        y: "30%",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-[#FDFCFF] pt-20">
      {/* Background Elements */}
      <div className="hero-bg-blob absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-[#053b5b] rounded-full mix-blend-multiply filter blur-[120px] opacity-10 animate-pulse-slow pointer-events-none"></div>
      <div className="hero-bg-blob absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-[#053b5b] rounded-full mix-blend-multiply filter blur-[100px] opacity-10 animate-pulse-slow delay-1000 pointer-events-none"></div>

      <Container>
        <div ref={textRef} className="text-center relative z-10">
          <div className="overflow-hidden mb-2">
            <h1 className="hero-text-line text-6xl md:text-8xl lg:text-9xl font-bold text-[#111] tracking-tighter leading-[0.9]">
              We Build
            </h1>
          </div>
          <div className="overflow-hidden mb-6">
            <h1 className="hero-text-line text-6xl md:text-8xl lg:text-9xl font-bold text-transparent bg-clip-text bg-[#053b5b] tracking-tighter leading-[0.9]">
              Digital Empires
            </h1>
          </div>
          
          <div className="max-w-2xl mx-auto mt-8 overflow-hidden">
            <p className="hero-sub text-xl md:text-2xl text-gray-500 leading-relaxed">
              Transforming visionary ideas into powerful, scalable, and beautiful digital realities.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ServicesHero;
