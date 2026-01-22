"use client";
import React, { useEffect, useRef } from "react";
import Container from "../components/Container";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AwardsSection = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const awards = [
    {
      image: "/images/award1.svg",
      count: "1X",
      title: "Best Web Development Agency",
      desc: "Recognized for delivering high-performance, scalable web solutions.",
      year: "2022",
    },
    {
      image: "/images/award2.svg",
      count: "1X",
      title: "Top Creative Design Award",
      desc: "Honored for exceptional UI/UX design and brand identity creation.",
      year: "2023",
    },
    {
      image: "/images/award3.svg",
      count: "1X",
      title: "Excellence in Digital Innovation",
      desc: "Awarded for groundbreaking mobile app and digital transformation strategies.",
      year: "2024",
    },
  ];

  // Removed scroll animation to ensure cards are always visible
  // useEffect(() => { ... }, []);

  return (
    <Container>
      <section ref={sectionRef} className="py-16 md:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {awards.map((award, index) => (
              <div
                key={index}
                ref={(el) => (cardsRef.current[index] = el)}
                className="group relative bg-white rounded-[30px] p-8 overflow-hidden border border-gray-100 hover:border-[#053b5b]/30 transition-all duration-500 hover:shadow-[0_0_30px_rgba(5,59,91,0.1)] h-full flex flex-col"
              >
                {/* Background Gradient Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#053b5b]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative z-10 flex flex-col items-center text-center gap-6 h-full">
                  {/* Image Container with Glow */}
                  <div className="relative w-24 h-24 md:w-32 md:h-32 flex items-center justify-center shrink-0">
                    <div className="absolute inset-0 bg-[#053b5b] opacity-10 blur-2xl rounded-full group-hover:opacity-20 transition-opacity duration-500"></div>
                    <img
                      src={award.image}
                      alt={award.title}
                      className="w-full h-full object-contain drop-shadow-lg transform group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Count Badge */}
                  <div className="bg-gray-50 backdrop-blur-sm px-4 py-1 rounded-full border border-gray-100 shrink-0">
                    <span className="text-xl font-bold bg-gradient-to-r from-[#053b5b] to-[#053b5b]/70 text-transparent bg-clip-text">
                      {award.count} Winner
                    </span>
                  </div>

                  {/* Content */}
                  <div className="space-y-2 flex-grow flex flex-col justify-center w-full">
                    <h3 className="text-2xl md:text-3xl font-bold text-[#1b1525] group-hover:text-[#053b5b] transition-colors duration-300 min-h-[3.5rem] md:min-h-[4.5rem] flex items-center justify-center">
                      {award.title}
                    </h3>
                    <p className="text-[#6b6780] text-sm md:text-base line-clamp-2">
                      {award.desc}
                    </p>
                  </div>

                  {/* Year */}
                  <div className="mt-auto pt-4 border-t border-gray-100 w-full shrink-0">
                    <span className="text-lg font-semibold text-[#6b6780] group-hover:text-[#053b5b] transition-colors duration-300">
                      {award.year}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Container>
  );
};

export default AwardsSection;
