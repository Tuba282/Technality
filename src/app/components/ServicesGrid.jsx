"use client";
import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "./Container";
import { ArrowUpRight, Code, Palette, Smartphone, Megaphone } from "lucide-react";
import Link from "next/link";
import { servicesData } from "@/utils/servicespagedata";

gsap.registerPlugin(ScrollTrigger);

const ServicesGrid = () => {
  const sectionRef = useRef(null);
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".service-card",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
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
    <section ref={sectionRef} className="py-20 bg-[#FDFCFF]">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicesData.map((service, index) => (
            <div
              key={service.id}
              className="service-card group relative bg-white rounded-[40px] p-8 md:p-12 border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden cursor-pointer"
              onMouseEnter={() => setActiveId(service.id)}
              onMouseLeave={() => setActiveId(null)}
            >
              {/* Background Gradient Reveal */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div className="w-16 h-16 bg-[#F5F5FA] rounded-2xl flex items-center justify-center text-[#111] group-hover:bg-[#053b5b] group-hover:text-white transition-all duration-500">
                    {/* Icon Placeholder - Dynamic icon mapping would go here */}
                    <span className="text-2xl font-bold">{index + 1}</span>
                  </div>
                  <ArrowUpRight className="w-8 h-8 text-gray-300 group-hover:text-[#053b5b] group-hover:rotate-45 transition-all duration-500" />
                </div>

                <h3 className="text-3xl md:text-4xl font-bold text-[#111] mb-4 group-hover:translate-x-2 transition-transform duration-300">
                  {service.title}
                </h3>
                
                <p className="text-gray-500 text-lg mb-8 line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                  {service.description}
                </p>

                {/* Expandable Sub-services */}
                <div className={`space-y-3 overflow-hidden transition-all duration-500 ${activeId === service.id ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}>
                  <div className="h-px w-full bg-gray-100 mb-4"></div>
                  <p className="text-sm font-bold text-[#053b5b] uppercase tracking-wider mb-2">Includes</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.subServices.map((sub, idx) => (
                      <Link 
                        key={idx} 
                        href={`/${sub.toLowerCase().replace(/\s+/g, "-")}`}
                        className="flex items-center gap-2 text-gray-600 hover:text-[#053b5b] transition-colors"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-[#053b5b]"></div>
                        <span className="text-sm font-medium">{sub}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ServicesGrid;
