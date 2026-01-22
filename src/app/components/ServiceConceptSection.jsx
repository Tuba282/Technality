"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "./Container";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { number: "01", title: "Strategy", desc: "We define the roadmap to success." },
  { number: "02", title: "Design", desc: "We craft visual stories that captivate." },
  { number: "03", title: "Develop", desc: "We build robust, scalable solutions." },
  { number: "04", title: "Launch", desc: "We deploy and optimize for growth." },
];

const ServiceConceptSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".concept-step",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-[#FDFCFF]">
      <Container>
        {/* Specific Heading Style Requested by User */}
        <div className="text-center mb-20">
          <span className="text-[#053b5b] font-bold tracking-widest uppercase text-sm">Our Process</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#111] mt-2 mb-6">How We Make It Happen</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            A proven workflow that ensures transparency, efficiency, and exceptional results every time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="concept-step relative group">
              <div className="absolute top-0 left-0 text-9xl font-bold text-gray-100 -z-10 group-hover:text-[#F3F0FF] transition-colors duration-500">
                {step.number}
              </div>
              <div className="pt-16 pl-8">
                <div className="w-16 h-1 bg-[#053b5b] mb-6 group-hover:w-24 transition-all duration-500"></div>
                <h3 className="text-2xl font-bold text-[#111] mb-3">{step.title}</h3>
                <p className="text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ServiceConceptSection;
