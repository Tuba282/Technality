"use client";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "../components/Container";

gsap.registerPlugin(ScrollTrigger);

// Counter animation
const Counter = ({
  from = 0,
  to = 100,
  duration = 2000,
  suffix = "",
  prefix = "",
}) => {
  const [count, setCount] = useState(from);
  const ref = useRef(from);
  const numberRef = useRef(null);

  useEffect(() => {
    let start = null;

    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = timestamp - start;
      const value = Math.min(from + ((to - from) * progress) / duration, to);

      ref.current = value;
      setCount(Math.floor(value));

      if (numberRef.current) {
        gsap.fromTo(
          numberRef.current,
          { y: -4 },
          { y: 0, duration: 0.2, ease: "power1.out" }
        );
      }

      if (progress < duration) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [from, to, duration]);

  return (
    <span ref={numberRef} className="inline-block">
      {prefix}
      {count}
      {suffix}
    </span>
  );
};

const Eightsec = () => {
  const circleRef = useRef(null);
  const containerRef = useRef(null);

  // rotation
  useEffect(() => {
    if (circleRef.current) {
      gsap.to(circleRef.current, {
        rotation: 360,
        duration: 10,
        repeat: -1,
        ease: "linear",
      });
    }
  }, []);

  // scroll animations
  useEffect(() => {
    let ctx = gsap.context(() => {
      // Animations for desktop/laptop
      if (window.innerWidth >= 768) {
        gsap.from(".left-card", {
          x: -100,
          opacity: 0,
          duration: 1,
          scrollTrigger: {
            trigger: ".left-card",
            start: "top 85%",
          },
        });

        gsap.from(".right-card", {
          x: 100,
          opacity: 0,
          duration: 1,
          scrollTrigger: {
            trigger: ".right-card",
            start: "top 85%",
          },
        });
      } else {
        // Ensure visibility on mobile if animation is skipped
        gsap.set(".left-card, .right-card", { opacity: 1, x: 0 });
      }
    }, containerRef);

    return () => ctx.revert(); // Clean up GSAP animations
  }, []);

  return (

    <Container>
      <section ref={containerRef} className="w-full  mb-5 mt-10 md:mt-0 sm:py-12 md:py-5 flex justify-center items-center  overflow-x-hidden">
        <div className="max-w-8xl w-full flex flex-col lg:flex-row gap-6 sm:gap-8 md:gap-12">
          {/* LEFT CARD */}
          <div
            className="relative bg-white rounded-3xl md:rounded-[40px] 
                        p-8 sm:p-10 md:p-12 overflow-hidden flex flex-col 
                        min-h-[380px] sm:min-h-[400px] md:min-h-[450px] 
                        lg:flex-[1.2] flex-1 left-card"
          >
            {/* Rotating Circle */}
            <div
              className="flex justify-start order-1 
                          md:absolute md:right-10 md:bottom-8 md:mb-5"
            >
              <Image
                ref={circleRef}
                src="/images/rotatingwhitecircle.svg"
                alt="Rotating Circle"
                width={112}
                height={112}
                className="w-24 sm:w-28 md:w-45"
              />
            </div>

            {/* Background top strip */}
            <Image
              src="/images/curveleft.webp"
              alt="Curve"
              width={800}
              height={100}
              className="absolute top-0 left-24 h-[20px] md:w-[88vw] lg-w-[50vw] sm:h-[70px] md:h-[60px]  w-full object-cover"
            />

            {/* Paragraph */}
            <div className="flex flex-col gap-2 z-20 order-2 md:mt-8 py-8">
              <p className="text-[#444] text-base md:text-lg font-medium">
                Discover the beauty of nature in every moment.
              </p>
              <p className="text-[#444] text-base md:text-lg font-medium">
                Embrace the tranquility that surrounds you.
              </p>
            </div>

            {/* Counter Section */}
            <div className="flex flex-col mt-auto mb-2 pt-2 md:pt-10 z-20 order-3">
              <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#2c2c38]">
                <Counter from={0} to={150} duration={800} suffix="%" />
              </div>
              <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#2c2c38] mt-2">
                Average Traffic Increase
              </h4>
            </div>
          </div>
          {/* RIGHT CARD */}
          <div
            className="relative bg-[#053b5b]  rounded-3xl md:rounded-[40px] 
                        p-8 sm:p-10 md:p-12 text-white overflow-hidden 
                        min-h-[380px] sm:min-h-[400px] md:min-h-[420px] 
                        flex flex-col lg:flex-[0.8] flex-1 right-card"
          >
            {/* FIX: overflow removed (left-0) */}
            <Image
              src="/images/vector-curve.webp"
              alt="Vector Curve"
              width={800}
              height={100}
              className="absolute top-0 left-0 h-[70px] md:w-[25vw] sm:h-[65px] md:h-[70px] w-full object-cover"
            />

            <div className="relative z-20 mt-14 flex flex-col flex-1">
              <div>
                <div className="text-4xl sm:text-5xl md:text-6xl font-bold">
                  <Counter
                    from={0}
                    to={845}
                    duration={700}
                    prefix="$"
                    suffix="M"
                  />
                </div>
                <h5 className="text-xl sm:text-2xl md:text-3xl font-bold mt-1">
                  Revenue Generated
                </h5>
              </div>

              <div className="mt-auto pt-16">
                <p className="text-sm sm:text-base font-bold text-gray-200 leading-relaxed">
                  Explore the wonders of the world. Let your curiosity guide you
                  on new adventures.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
};

export default Eightsec;