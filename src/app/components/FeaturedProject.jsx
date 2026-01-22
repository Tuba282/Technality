"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "./Container";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const FeaturedProject = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax Image
      gsap.to(imageRef.current, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Text Reveal
      gsap.fromTo(
        textRef.current.children,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 md:py-24 overflow-hidden">
      <Container>
        <div className="relative rounded-[40px] overflow-hidden h-[80vh] w-full group">
          {/* Background Image with Parallax */}
          <div
            ref={imageRef}
            className="absolute inset-0 w-full h-[120%] bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/workCardsImages/7.webp')",
              transform: "translateY(-10%)" // Initial offset
            }}
          >
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-500"></div>
          </div>

          {/* Content Overlay */}
          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16">
            <div ref={textRef} className="max-w-4xl">
              <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-md text-white text-sm font-bold rounded-full mb-6 border border-white/10">
                FEATURED PROJECT
              </span>
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-none">
                Neon <br /> Future
              </h2>
              <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
                <p className="text-white/80 text-lg md:text-xl max-w-xl leading-relaxed">
                  A futuristic e-commerce platform designed to redefine the shopping experience with immersive 3D visuals and AI-driven recommendations.
                </p>
                <Link href="/work/neon-future" className="group/btn flex items-center gap-4 bg-white text-black px-8 py-4 rounded-full font-bold text-lg transition-all hover:bg-[#053b5b] hover:text-white">
                  View Case Study
                  <ArrowUpRight className="transition-transform group-hover/btn:rotate-45" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default FeaturedProject;
