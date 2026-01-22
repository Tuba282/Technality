"use client";
import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import Container from "./Container";
import { ArrowUpRight } from "lucide-react";

const awards = [
  {
    id: 1,
    title: "Site of the Day",
    organization: "Awwwards",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Best UX Design",
    organization: "Webby Awards",
    year: "2023",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Developer Choice",
    organization: "CSS Design Awards",
    year: "2023",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Innovation Award",
    organization: "FWA",
    year: "2022",
    image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?q=80&w=1000&auto=format&fit=crop",
  },
];

const AwardsSection = () => {
  const component = useRef(null);
  const revealRef = useRef(null);
  const revealImgRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const items = document.querySelectorAll(".award-item");
      
      items.forEach((item) => {
        item.addEventListener("mouseenter", (e) => {
          const img = item.getAttribute("data-img");
          revealImgRef.current.style.backgroundImage = `url(${img})`;
          
          gsap.to(revealRef.current, {
            opacity: 1,
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
          });
        });

        item.addEventListener("mouseleave", () => {
          gsap.to(revealRef.current, {
            opacity: 0,
            scale: 0.8,
            duration: 0.3,
            ease: "power2.out"
          });
        });

        item.addEventListener("mousemove", (e) => {
          gsap.to(revealRef.current, {
            x: e.clientX - component.current.getBoundingClientRect().left + 20,
            y: e.clientY - component.current.getBoundingClientRect().top - 100,
            duration: 0.5,
            ease: "power2.out"
          });
        });
      });
    }, component);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={component} className="py-24 bg-[#111] text-white relative overflow-hidden cursor-default">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
          <div>
            <span className="text-[#053b5b] font-bold tracking-widest uppercase text-sm">Recognition</span>
            <h2 className="text-4xl md:text-6xl font-bold mt-2">Awards & Honors</h2>
          </div>
          <p className="text-gray-400 max-w-md text-right hidden md:block">
            We are humbled to be recognized by industry leaders for our commitment to design excellence and innovation.
          </p>
        </div>

        <div className="flex flex-col">
          {awards.map((award) => (
            <div
              key={award.id}
              className="award-item group relative flex items-center justify-between py-12 border-b border-white/10 hover:border-white/30 transition-colors duration-300"
              data-img={award.image}
            >
              <div className="flex items-center gap-8 md:gap-16">
                <span className="text-gray-500 font-mono text-sm md:text-base">0{award.id}</span>
                <h3 className="text-2xl md:text-4xl font-bold group-hover:text-[#053b5b] transition-colors duration-300">
                  {award.title}
                </h3>
              </div>
              
              <div className="flex items-center gap-8 md:gap-16">
                <div className="text-right">
                  <p className="text-white font-bold text-lg">{award.organization}</p>
                  <p className="text-gray-500 text-sm">{award.year}</p>
                </div>
                <ArrowUpRight className="text-gray-500 group-hover:text-white group-hover:rotate-45 transition-all duration-300" />
              </div>
            </div>
          ))}
        </div>
      </Container>

      {/* Hover Reveal Image */}
      <div
        ref={revealRef}
        className="pointer-events-none absolute top-0 left-0 w-[300px] h-[200px] rounded-2xl overflow-hidden z-20 opacity-0 scale-75"
        style={{ transform: "translate(-50%, -50%)" }}
      >
        <div
          ref={revealImgRef}
          className="w-full h-full bg-cover bg-center"
        ></div>
      </div>
    </section>
  );
};

export default AwardsSection;
