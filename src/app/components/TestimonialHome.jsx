"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Container from "../components/Container";

const TestimonialHome = () => {
  const testimonials = [
    {
      name: "Luna Mars",
      role: "Marketer",
      text: "Working with PIXGRO was a turning point for our brand. Their creativity, precision and strategy transformed our visiual identity and helped us connect with our audience like never before.",
      profileImage: "/images/first.webp",
      mockImage: "/images/Reviews/1.webp",
    },
    {
      name: "Roberts Fox",
      role: "Marketer",
      text: "They didn't just design for us — they designed with us. Every detail, every color, every idea reflected our story perfectly. Truly a world-class creative team!",
      profileImage: "/images/second.webp",
      mockImage: "/images/Reviews/2.webp",
    },
    {
      name: "Jane Cooper",
      role: "Marketer",
      text: "They didn't just design for us — they designed with us. Every detail, every color, every idea reflected our story perfectly. Truly a world-class creative team!",
      profileImage: "/images/third.webp",
      mockImage: "/images/Reviews/3.webp",
    },
    {
      name: "Michael Chen",
      role: "CEO",
      text: "The level of professionalism and attention to detail exceeded our expectations. They transformed our vision into reality with stunning results that drove real business growth.",
      profileImage: "/images/first.webp",
      mockImage: "/images/Reviews/4.webp",
    },
    {
      name: "Sarah Williams",
      role: "Product Manager",
      text: "Outstanding work from start to finish! Their strategic approach and creative solutions helped us stand out in a crowded market. Highly recommend their services!",
      profileImage: "/images/second.webp",
      mockImage: "/images/Reviews/5.webp",
    },
    {
      name: "David Rodriguez",
      role: "Founder",
      text: "Working with this team was an absolute game-changer. They brought fresh ideas, executed flawlessly, and delivered beyond what we imagined possible.",
      profileImage: "/images/third.webp",
      mockImage: "/images/Reviews/6.webp",
    }
  ];

  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const items = container.children;
    const totalHeight = Array.from(items).reduce(
      (acc, item) => acc + item.offsetHeight + 48,
      0
    );

    gsap.to(container, {
      y: -totalHeight / 2,
      duration: 30,
      ease: "none",
      repeat: -1,
    });
  }, []);

  return (

    <Container>
      <div className="mb-8">
        <div className="bg-[#1B1A21] mt-16 text-white py-12 sm:py-16 md:py-20 relative overflow-hidden rounded-3xl md:rounded-[80px]">
          {/* Background Ellipse Image with Purple Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-30 sm:h-80 md:h-96 flex items-center justify-center pointer-events-none z-10 overflow-hidden">
            <img
              src="https://cdn.prod.website-files.com/6597ccea909e42269476248f/68e9c9b71a0a43eaeb11857b_18de58b31fa04da29c18beac43a7bb64_Mask%20group%20%2817%29.svg"
              loading="lazy"
              alt="Ellipse Shadow"
              className="w-full max-w-8xl h-auto object-contain opacity-60"
            />
            {/* Purple glow overlay on image */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#053b5b]/90 via-[#053b5b]/70 to-transparent blur-[85px] z-10">

              {/* Left Shadow */}
              <div className="absolute bottom-0 left-0 w-1/3 h-[220px] 
                      bg-gradient-to-t from-[#053b5b]/70 via-[#053b5b]/40 to-transparent 
                      pointer-events-none blur-[90px] z-20">
              </div>

              {/* Center Shadow */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/3 h-[220px] 
                      bg-gradient-to-t from-[#053b5b]/70 via-[#053b5b]/40 to-transparent 
                      pointer-events-none blur-[90px] z-20">
              </div>

              {/* Right Shadow */}
              <div className="absolute bottom-0 right-0 w-1/3 h-[220px] 
                      bg-gradient-to-t from-[#053b5b]/70 via-[#053b5b]/40 to-transparent 
                      pointer-events-none blur-[90px] z-20">
              </div>

            </div>

          </div>


          {/* Heading */}
          <div className="relative z-20 text-center mb-12 sm:mb-16 md:mb-20 px-4">
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight">
              Testimonial
            </h2>
          </div>

          {/* Carousel Container */}
          <div className="relative h-[500px] sm:h-[550px] md:h-[600px] overflow-hidden max-w-6xl mx-auto px-4 sm:px-6 md:px-8 z-10">
            <div
              ref={containerRef}
              className="flex flex-col gap-8 sm:gap-10 md:gap-12"
            >
              {[...testimonials, ...testimonials].map((t, i) => (
                <div
                  key={i}
                  className="flex flex-col md:flex-row border border-[#434247] items-center justify-between min-h-[400px] sm:min-h-[420px] md:h-[450px] bg-[#2C2B32] p-6 sm:p-8 md:p-10 lg:p-8 rounded-2xl md:rounded-3xl shadow-2xl relative overflow-hidden"
                >
                  {/* LEFT SIDE CONTENT */}
                  <div className="w-full md:max-w-[60%] lg:max-w-[65%] flex flex-col justify-between h-full">
                    <p className="text-gray-200 text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-3xl font-bold leading-relaxed mb-6 md:mb-0">
                      "{t.text}"
                    </p>

                    <div className="flex items-center gap-3 sm:gap-4 mt-auto pt-6 sm:pt-8">
                      <img
                        src={t.profileImage}
                        alt={t.name}
                        className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full border-2 border-[#434247] object-cover"
                      />
                      <div>
                        <h4 className="font-bold text-base sm:text-lg md:text-xl">
                          {t.name}
                        </h4>
                        <p className="text-gray-400 text-sm sm:text-base md:text-lg font-semibold">
                          {t.role}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT SIDE IMAGE */}
                  <div className="w-full md:w-64 lg:w-80 h-48 sm:h-64 md:h-[300px] lg:h-[350px] mt-6 md:mt-0 flex-shrink-0">
                    <img
                      src={t.mockImage}
                      alt="mock"
                      className="w-full h-full object-cover rounded-xl md:rounded-2xl shadow-lg"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Fade Shadow - Smooth */}
          <div className="absolute bottom-0 left-0 right-0 h-48 sm:h-56 md:h-64 bg-gradient-to-t from-[#1B1A21] via-[#1B1A21]/90 to-transparent z-10 pointer-events-none"></div>
        </div>
      </div>
    </Container>
  );
};

export default TestimonialHome;