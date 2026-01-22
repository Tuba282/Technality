"use client";
import React, { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "./Container";
import { techCategories } from "@/utils/techCategories";
gsap.registerPlugin(ScrollTrigger);



const TechSection = () => {
  const [activeTab, setActiveTab] = useState("design");
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current.children,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: "power2.out"
        }
      );
    }
  }, [activeTab]);

  return (
    <section ref={sectionRef} className="py-20 md:py-32 bg-[#F5F5FA]">
      <Container>
        <div className="text-center mb-16">
          <span className="text-[#053b5b] font-bold tracking-widest uppercase text-sm">Our Stack</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#111] mt-2 mb-6">Technologies We Master</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            We leverage the latest and most robust tools to build scalable, high-performance digital solutions.
          </p>
        </div>

        {/* Horizontal Divider */}
        <div className="w-full h-[1px] bg-gray-200 max-w-6xl mx-auto"></div>

        <div className="flex flex-col md:flex-row gap-8 md:gap-0 max-w-6xl mx-auto">
          {/* Sidebar */}
          <div className="w-full md:w-1/4 flex flex-col gap-2 md:pr-8 border-r-0 md:border-r border-gray-200 mt-4">
            {techCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`text-left px-6 py-4 rounded-full font-medium transition-all duration-300 flex items-center justify-between group relative overflow-hidden ${activeTab === category.id
                  ? "text-[#053b5b] shadow-sm"
                  : "bg-transparent text-gray-500 hover:text-[#053b5b]"
                  }`}
              >
                {/* Active Tab Gradient Background */}
                {activeTab === category.id && (
                  <div className="absolute inset-0 bg-gradient-to-r from-[#E6F0F5] to-white opacity-100 transition-opacity duration-300 -z-10"></div>
                )}

                <span className="text-lg relative z-10">{category.label}</span>
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="w-full md:w-3/4 md:pl-12 mt-4">
            <div ref={contentRef} className="space-y-12">
              {techCategories
                .find((c) => c.id === activeTab)
                ?.sections.map((section, idx) => (
                  <div key={idx}>
                    <h3 className="text-2xl font-bold text-[#111] mb-6 border-b border-gray-100 pb-2 inline-block">
                      {section.title}
                    </h3>
                    <div className="flex flex-wrap gap-4">
                      {section.techs.map((tech, techIdx) => (
                        <div
                          key={techIdx}
                          className="group flex items-center gap-3 px-6 py-3 rounded-full bg-white border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300 cursor-default min-w-[150px]"
                        >
                          <div
                            className="text-xl transition-all duration-300 group-hover:scale-110 text-black group-hover:text-[var(--tech-color)]"
                            style={{ "--tech-color": tech.color }}
                          >
                            {tech.icon}
                          </div>
                          <span className="font-medium text-gray-600 text-sm group-hover:text-[#053b5b] transition-colors">
                            {tech.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default TechSection;
