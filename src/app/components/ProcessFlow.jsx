"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "./Container";
import { Search, PenTool, Code, Rocket } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    id: 1,
    title: "Discovery",
    desc: "We dive deep into your brand, goals, and audience to build a solid foundation.",
    icon: <Search size={32} />,
  },
  {
    id: 2,
    title: "Design",
    desc: "Crafting visual experiences that are both beautiful and functional.",
    icon: <PenTool size={32} />,
  },
  {
    id: 3,
    title: "Development",
    desc: "Turning designs into pixel-perfect, high-performance code.",
    icon: <Code size={32} />,
  },
  {
    id: 4,
    title: "Launch",
    desc: "Deploying your project to the world with ongoing support and optimization.",
    icon: <Rocket size={32} />,
  },
];

const ProcessFlow = () => {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const stepsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate connecting line
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 1.5,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          },
        }
      );

      // Animate steps
      gsap.fromTo(
        stepsRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-32 bg-[#111] text-white overflow-hidden">
      <Container>
        <div className="text-center mb-20">
          <span className="text-[#053b5b] font-bold tracking-widest uppercase text-sm">How We Work</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">Our Process</h2>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-[#333]">
            <div ref={lineRef} className="absolute top-0 left-0 w-full h-full bg-[#053b5b]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, index) => (
              <div
                key={step.id}
                ref={(el) => (stepsRef.current[index] = el)}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 bg-[#1F1F1F] rounded-full border-4 border-[#111] flex items-center justify-center text-[#053b5b] mb-8 group-hover:border-[#053b5b] group-hover:scale-110 transition-all duration-300 shadow-xl relative">
                  {step.icon}
                  {/* Number Badge */}
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#053b5b] rounded-full flex items-center justify-center text-white font-bold text-sm border-2 border-[#111]">
                    {step.id}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-[#053b5b] transition-colors">
                  {step.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ProcessFlow;
