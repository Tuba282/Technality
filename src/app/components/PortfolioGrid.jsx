"use client";
import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "./Container";
import { ArrowUpRight } from "lucide-react";

import { caseStudies } from "@/utils/caseStudiesData";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);


const PortfolioGrid = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const gridRef = useRef(null);

  // Filter out the featured project "Neon Future" if desired, or keep it. 
  // For now, let's show all except the featured one to avoid duplication if it's already shown above.
  const projects = caseStudies.filter(p => p.slug !== "neon-future");

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter(p => p.category === activeCategory);

  useEffect(() => {
    // Animate items when filter changes
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-card",
        { y: 50, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "all" // Clear styles after animation to avoid conflicts
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <section className="py-16 md:py-24 bg-white">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
          <h2 className="text-4xl md:text-5xl font-bold text-[#111]">Selected Works</h2>

        </div>

        {/* Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => {
            // Map specific slugs to case study pages
            let href = `/work/${project.slug}`;
            if (project.slug === "celebration-share") {
              href = "/services/case-study/case-study-2";
            } else if (project.slug === "elements") {
              href = "/services/case-study/case-study-1";
            } else if (project.slug === "ticks-hr") {
              href = "/services/case-study/case-study-3";
            }

            return (
              <Link key={project.id} href={href} className="project-card group cursor-pointer block">
                <div className="relative overflow-hidden rounded-3xl aspect-[4/3] mb-6">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors z-10"></div>
                  <img
                    src={project.cardImage}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl transform scale-50 group-hover:scale-100 transition-transform duration-300">
                      <ArrowUpRight className="text-[#111]" size={24} />
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-2xl font-bold text-[#111] mb-1">{project.title}</h3>
                    <p className="text-gray-500 font-medium">{project.category}</p>
                  </div>
                  <span className="text-[#053b5b] font-bold text-sm opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                    View Project
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default PortfolioGrid;
