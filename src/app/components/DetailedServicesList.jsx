"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "./Container";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { servicesData } from "@/utils/servicespagedata";

gsap.registerPlugin(ScrollTrigger);

const DetailedServicesList = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const rows = document.querySelectorAll(".service-row");

      rows.forEach((row, index) => {
        const textCol = row.querySelector(".text-col");
        const imgCol = row.querySelector(".img-col");
        const bgNumber = row.querySelector(".bg-number");

        // Parallax for Background Number
        gsap.to(bgNumber, {
          y: 100,
          scrollTrigger: {
            trigger: row,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });

        gsap.fromTo(
          textCol,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 60%",
            },
          }
        );

        gsap.fromTo(
          imgCol,
          { scale: 0.9, opacity: 0, rotate: index % 2 === 0 ? -2 : 2 },
          {
            scale: 1,
            opacity: 1,
            rotate: 0,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 60%",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-[#FDFCFF] overflow-hidden">
      <Container>
        <div className="space-y-40">
          {servicesData.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <div key={service.id} className="service-row relative grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">

                {/* Large Background Number */}
                <div className={`bg-number absolute top-[-10%] ${isEven ? "left-[-5%]" : "right-[-5%]"} text-[200px] md:text-[300px] font-bold text-[#F3F0FF] leading-none -z-10 select-none`}>
                  0{index + 1}
                </div>

                {/* Text Column */}
                <div className={`text-col ${isEven ? "order-1 lg:order-1" : "order-1 lg:order-2"}`}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-12 h-1 bg-gradient-to-r ${service.color}`}></div>
                    <span className="text-[#053b5b] font-bold tracking-widest uppercase text-sm">
                      {service.title}
                    </span>
                  </div>

                  <h3 className="text-4xl md:text-6xl font-bold text-[#111] mb-8 leading-tight">
                    {service.title}
                  </h3>

                  <p className="text-gray-500 text-lg md:text-xl mb-10 leading-relaxed">
                    {service.description} We craft digital experiences that are not just functional, but unforgettable.
                  </p>

                  {/* Modern Pills for Sub-services */}
                  <div className="flex flex-wrap gap-3 mb-12">
                    {service.subServices.map((sub, idx) => (
                      <Link
                        key={idx}
                        href={`/services/${sub.toLowerCase().replace(/\s+/g, "-")}`}
                        className="group relative px-6 py-3 rounded-full bg-white border border-gray-200 hover:border-[#053b5b] transition-all duration-300 overflow-hidden"
                      >
                        <div className="absolute inset-0 bg-[#053b5b] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                        <span className="relative z-10 text-sm font-bold text-gray-600 group-hover:text-white transition-colors duration-300">
                          {sub}
                        </span>
                      </Link>
                    ))}
                  </div>

                  <Link href="/contact" className="inline-flex items-center gap-2 text-[#111] font-bold text-lg group hover:text-[#053b5b] transition-colors">
                    Start Project
                    <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  </Link>
                </div>

                {/* Image Column */}
                <div className={`img-col ${isEven ? "order-2 lg:order-2" : "order-2 lg:order-1"} relative`}>
                  {/* Glow Effect */}
                  {/* <div className={`absolute inset-0 bg-gradient-to-r ${service.color} opacity-20 blur-[80px] rounded-full transform scale-75`}></div> */}

                  <div className="relative">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                    />

                    {/* Glass Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end">
                      <p className="text-white font-medium">
                        Explore {service.title} Solutions
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default DetailedServicesList;
