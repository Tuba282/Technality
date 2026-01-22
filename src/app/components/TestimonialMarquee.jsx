"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Container from "./Container";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechStart",
    text: "Web-Technality transformed our digital presence. The attention to detail is unmatched.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    name: "Michael Chen",
    role: "Founder, Innovate",
    text: "A truly partner-centric approach. They didn't just build a site; they built a brand.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    name: "Emily Davis",
    role: "Marketing Dir, Flow",
    text: "The animations and user experience are world-class. Our conversions doubled.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
  {
    name: "David Wilson",
    role: "CTO, Nexus",
    text: "Professional, creative, and technically sound. Highly recommended.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
  },
];

const TestimonialMarquee = () => {
  const marqueeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const content = marqueeRef.current.querySelector(".marquee-content");
      const width = content.offsetWidth;
      
      // Clone content for seamless loop
      const clone = content.cloneNode(true);
      marqueeRef.current.appendChild(clone);

      gsap.to(marqueeRef.current.children, {
        x: -width,
        duration: 30,
        ease: "none",
        repeat: -1,
      });
    }, marqueeRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-20 bg-[#111] overflow-hidden">
      <Container>
        <div className="text-center mb-12">
          <span className="text-[#053b5b] font-bold tracking-widest uppercase text-sm">Testimonials</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-2">Client Stories</h2>
        </div>
      </Container>

      <div className="relative w-full max-w-[100vw] overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#111] to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#111] to-transparent z-10"></div>

        <div ref={marqueeRef} className="flex whitespace-nowrap w-max">
          <div className="marquee-content flex gap-8 px-4">
            {testimonials.map((item, index) => (
              <div
                key={index}
                className="w-[350px] md:w-[450px] bg-[#1F1F1F] p-8 rounded-3xl border border-white/5 hover:border-[#053b5b]/50 transition-colors duration-300 whitespace-normal"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-[#053b5b] text-[#053b5b]" />
                  ))}
                </div>
                <p className="text-gray-300 text-lg mb-6 leading-relaxed">"{item.text}"</p>
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#053b5b]"
                  />
                  <div>
                    <h4 className="text-white font-bold">{item.name}</h4>
                    <p className="text-gray-500 text-sm">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
             {/* Duplicate for spacing in the first set */}
             <div className="w-4"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialMarquee;
