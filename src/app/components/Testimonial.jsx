"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Container from "../components/Container";

const TestimonialCarousel = () => {
  const testimonials = [
    {
      name: "Luna Mars",
      role: "Marketer",
      text: "Working with PIXGRO was a turning point for our brand. Their creativity, precision and strategy transformed our visiual identity and helped us connect with our audience like never before.",
      profileImage: "/images/first.webp",
      mockImage: "/images/laptop.png",
    },
    {
      name: "Roberts Fox",
      role: "Marketer",
      text: "They didn't just design for us — they designed with us. Every detail, every color, every idea reflected our story perfectly. Truly a world-class creative team!",
      profileImage: "/images/second.webp",
      mockImage: "/images/mobile2.webp",
    },
    {
      name: "Jane Cooper",
      role: "Marketer",
      text: "They didn't just design for us — they designed with us. Every detail, every color, every idea reflected our story perfectly. Truly a world-class creative team!",
      profileImage: "/images/third.webp",
      mockImage: "/images/mobile3.webp",
    },
  ];

  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const items = container.children;
    const totalHeight = Array.from(items).reduce(
      (acc, item) => acc + item.offsetHeight + 32, // 32 is gap-8
      0
    );

    gsap.to(container, {
      y: -totalHeight / 2,
      duration: 40,
      ease: "none",
      repeat: -1,
    });
  }, []);

  return (
    <section className="py-24 bg-white overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div>
            <span className="text-[#053b5b] font-bold tracking-widest uppercase text-sm">Testimonials</span>
            <h2 className="text-4xl md:text-6xl font-bold text-[#111] mt-4 mb-8 leading-tight">
              Loved by <br/> <span className="text-[#053b5b]">Innovators</span>
            </h2>
            <p className="text-gray-500 text-lg mb-12 max-w-md">
              Don't just take our word for it. Here's what our partners have to say about their journey with us.
            </p>
            
            <div className="flex items-center gap-4">
               <div className="flex -space-x-4">
                  {[1,2,3,4].map(i => (
                     <div key={i} className="w-12 h-12 rounded-full bg-gray-200 border-2 border-white"></div>
                  ))}
               </div>
               <div className="text-sm font-bold text-[#111]">
                  500+ Happy Clients
               </div>
            </div>
          </div>

          {/* Right Carousel */}
          <div className="relative h-[600px] overflow-hidden rounded-[40px] bg-[#F5F5FA] p-8 border border-gray-100 shadow-inner">
            {/* Gradient Overlays for smooth fade */}
            <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-[#F5F5FA] to-transparent z-10 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#F5F5FA] to-transparent z-10 pointer-events-none"></div>

            <div ref={containerRef} className="flex flex-col gap-8">
              {[...testimonials, ...testimonials].map((t, i) => (
                <div
                  key={i}
                  className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
                >
                  <p className="text-[#111] text-lg font-medium leading-relaxed mb-6">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <img
                      src={t.profileImage}
                      alt={t.name}
                      className="w-12 h-12 rounded-full object-cover bg-gray-200"
                    />
                    <div>
                      <h4 className="font-bold text-[#111]">{t.name}</h4>
                      <p className="text-gray-400 text-sm">{t.role}</p>
                    </div>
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

export default TestimonialCarousel;
