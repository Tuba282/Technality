"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Container from "../components/Container";
import {
  ShoppingBag,
  Utensils,
  HeartPulse,
  BadgeDollarSign,
  GraduationCap,
  Home,
  Plane,
  Music
} from "lucide-react";

const LogoCarousel = () => {
  const sliderRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;

    // Infinite horizontal scrolling effect
    gsap.to(slider, {
      xPercent: -50,
      duration: 15,
      ease: "linear",
      repeat: -1,
    });
  }, []);

  const logos = [
    { src: "/images/logos/ecommerce_logo.png", name: "E-Commerce", icon: <ShoppingBag size={32} className="text-[#053b5b]" /> },
    { src: "/images/logos/food_delivery_logo.png", name: "Food & Delivery", icon: <Utensils size={32} className="text-[#053b5b]" /> },
    { src: "/images/logos/healthcare_logo.png", name: "Healthcare", icon: <HeartPulse size={32} className="text-[#053b5b]" /> },
    { src: "/images/logos/finance_logo.png", name: "Finance & Fintech", icon: <BadgeDollarSign size={32} className="text-[#053b5b]" /> },
    { src: "/images/logos/education_logo.png", name: "Education", icon: <GraduationCap size={32} className="text-[#053b5b]" /> },
    { src: "/images/logos/real_estate_logo.png", name: "Real Estate", icon: <Home size={32} className="text-[#053b5b]" /> },
    { src: "/images/logos/travel_hospitality_logo.png", name: "Travel & Hospitality", icon: <Plane size={32} className="text-[#053b5b]" /> },
    { src: "/images/logos/entertainment_logo.png", name: "Entertainment", icon: <Music size={32} className="text-[#053b5b]" /> },
  ];

  return (
    <section className="mt-6 md:mt-0 py-12 mb-12 overflow-hidden ">
      <Container>
        <div className="relative w-full">
          {/* Scrolling Track */}
          <div
            ref={sliderRef}
            className="flex w-max gap-8 md:gap-12"
          >
            {[...logos, ...logos].map((logo, index) => (
              <div
                key={index}
                className="flex-shrink-0 px-10 py-8 bg-white rounded-[2rem] shadow-sm border border-gray-100 flex flex-col items-center justify-center min-w-[200px] transition-transform hover:scale-105 duration-300"
              >
                <div className="w-16 h-16 mb-4 flex items-center justify-center">
                  {logo.src ? (
                    <img
                      src={logo.src}
                      alt={logo.name}
                      className="w-full h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                    />
                  ) : (
                    <div className="p-3 rounded-2xl bg-gray-50">
                      {logo.icon}
                    </div>
                  )}
                </div>
                <p className="text-sm md:text-base font-bold text-[#053b5b] tracking-tight">{logo.name}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default LogoCarousel;
