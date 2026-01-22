"use client";

import React, { useEffect, useRef } from "react";
import { SiReact } from "react-icons/si";
import Container from "../components/Container";

const BrandVisibilityCards = () => {
  const capsulesRef = useRef([]);
  const counterRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Simple fade in animation
      if (sectionRef.current) {
        sectionRef.current.style.opacity = "0";
        sectionRef.current.style.transform = "translateY(-100px)";

        setTimeout(() => {
          sectionRef.current.style.transition = "all 1.5s ease-out";
          sectionRef.current.style.opacity = "1";
          sectionRef.current.style.transform = "translateY(0)";
        }, 100);
      }

      // Counter animation
      if (counterRef.current) {
        const numbers = [3, 4, 5, 6, 7, 8];
        let index = 0;

        const counterInterval = setInterval(() => {
          if (index < numbers.length && counterRef.current) {
            counterRef.current.textContent = numbers[index];
            index++;
          } else {
            clearInterval(counterInterval);
            // Bounce effect
            if (counterRef.current) {
              counterRef.current.style.transform = "translateY(-10px)";
              setTimeout(() => {
                if (counterRef.current) {
                  counterRef.current.style.transition =
                    "transform 0.2s ease-out";
                  counterRef.current.style.transform = "translateY(0)";
                }
              }, 100);
            }
          }
        }, 250);
      }

      // Capsules animation
      capsulesRef.current.forEach((capsule, index) => {
        if (capsule) {
          capsule.style.opacity = "0";
          capsule.style.transform = `translateY(-300px) translateX(${capsule.dataset.translatex}%) rotate(${capsule.dataset.rotate}deg)`;

          setTimeout(() => {
            capsule.style.transition =
              "all 1.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)";
            capsule.style.opacity = "1";
            capsule.style.transform = `translateY(0) translateX(${capsule.dataset.translatex}%) rotate(${capsule.dataset.rotate}deg)`;
          }, 500 + index * 100);
        }
      });
    }
  }, []);

  return (

    <Container>
      <div
        ref={sectionRef}
        className=""
      >
        <div className="w-full max-w-8xl">
          {/* Cards Container */}
          <div className="flex flex-col lg:flex-row gap-6 md:gap-8 py-8 md:py-0">
            {/* Left Card */}
            <div className="flex-1 bg-[#053b5b] rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 shadow-2xl min-h-[300px] sm:min-h-[320px] md:min-h-[350px]">
              <div className="counter-content h-full flex flex-col justify-between">
                <div className="flex items-end mb-4 sm:mb-6">
                  <h1
                    ref={counterRef}
                    className="text-white text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight"
                  >
                    0
                  </h1>
                  <span className="text-white text-5xl sm:text-6xl md:text-7xl font-bold ml-1">
                    K+
                  </span>
                </div>

                <h6 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold leading-tight mb-4 sm:mb-6">
                  Enhanced Brand Visibility
                </h6>
                <p className="text-purple-100 font-bold text-sm sm:text-base md:text-lg leading-relaxed">
                  Experience the joy of life through simple pleasures. Find
                  happiness in the little things.
                </p>
              </div>
            </div>

            {/* Right Card */}
            <div
              className="flex-1 bg-cover bg-center bg-no-repeat rounded-2xl sm:rounded-3xl shadow-2xl relative overflow-hidden min-h-[300px] sm:min-h-[320px] md:min-h-[350px] px-4 sm:px-5 md:px-6 py-6 sm:py-8"
              style={{ backgroundImage: "url('/images/featurebg.webp')" }}
            >
              <div className="relative flex justify-start items-center gap-2 sm:gap-3">
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-[#053b5b] flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <p className="text-gray-700 text-base sm:text-lg md:text-xl font-medium">
                  A variety of features
                </p>

              </div>

              <div className="relative h-px bg-gray-200 mb-8 sm:mb-10 md:mb-12 mt-3 sm:mt-4"></div>

              {/* Capsules - Now visible on ALL screens */}
              <div className="relative p-3 sm:p-5 h-[150px] sm:h-[180px] md:h-[200px]">
                {[
                  {
                    text: "Collaboration",
                    top: "20%",
                    left: "2%",
                    rotate: -40,
                    translateX: -5,
                  },
                  {
                    text: "Customer Support",
                    top: "20%",
                    right: "-5%",
                    rotate: 28,
                    translateX: -2,
                  },
                  {
                    text: "Passion",
                    top: "45%",
                    left: "22%",
                    rotate: 28,
                    translateX: -8,
                  },
                  {
                    text: "Customer Support",
                    top: "45%",
                    right: "5%",
                    rotate: -18,
                    translateX: -20,
                  },
                  {
                    text: "Collaboration",
                    bottom: "1%",
                    left: "-2%",
                    rotate: 15,
                    translateX: 10,
                  },
                  {
                    text: "Personalization",
                    bottom: "-5%",
                    left: "52%",
                    rotate: 3,
                    translateX: -45,
                  },
                  {
                    text: "Long Term",
                    bottom: "2%",
                    right: "4%",
                    rotate: -20,
                    translateX: 22,
                  },
                ].map((cap, i) => (
                  <div
                    key={i}
                    ref={(el) => (capsulesRef.current[i] = el)}
                    data-rotate={cap.rotate}
                    data-translatex={cap.translateX}
                    className="absolute bg-[#053b5b] rounded-full px-4 sm:px-5 md:px-8 lg:px-5 xl:px-6 py-1.5 sm:py-2 md:py-2.5 lg:py-3 shadow-xl flex items-center gap-1.5 sm:gap-2 md:gap-3 whitespace-nowrap text-white font-medium text-[10px] sm:text-xs md:text-sm lg:text-base"
                    style={{
                      top: cap.top,
                      bottom: cap.bottom,
                      left: cap.left,
                      right: cap.right,
                      transform: `translateX(${cap.translateX}%) rotate(${cap.rotate}deg)`,
                    }}
                  >
                    <SiReact className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 flex-shrink-0" />
                    {cap.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default BrandVisibilityCards;
