"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "./Container";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { label: "Projects Delivered", value: 150, suffix: "+" },
  { label: "Client Satisfaction", value: 99, suffix: "%" },
  { label: "Awards Won", value: 12, suffix: "" },
  { label: "Years Experience", value: 8, suffix: "+" },
];

const ResultShowcase = () => {
  const sectionRef = useRef(null);
  const statsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      statsRef.current.forEach((el, index) => {
        const value = stats[index].value;
        
        gsap.fromTo(
          el,
          { innerText: 0, opacity: 0, y: 20 },
          {
            innerText: value,
            opacity: 1,
            y: 0,
            duration: 2,
            ease: "power2.out",
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
            },
            onUpdate: function () {
              el.innerText = Math.ceil(this.targets()[0].innerText) + stats[index].suffix;
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-[#053b5b] text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-black rounded-full mix-blend-overlay filter blur-3xl animate-pulse" style={{animationDelay: "2s"}}></div>
      </div>

      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center relative z-10">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center">
              <span
                ref={(el) => (statsRef.current[index] = el)}
                className="text-5xl md:text-7xl font-bold mb-4 block"
              >
                0
              </span>
              <span className="text-white/80 text-sm md:text-base font-bold uppercase tracking-widest">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ResultShowcase;
