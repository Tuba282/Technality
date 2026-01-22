
"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function CircleWithText() {
  const circleRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    // GSAP animation: fade in & slight scale up
    gsap.from(circleRef.current, {
      opacity: 0,
      scale: 0.5,
      duration: 1.2,
      ease: "power2.out",
    });

    gsap.from(textRef.current, {
      opacity: 0,
      y: -20,
      duration: 1,
      delay: 0.5,
      ease: "power2.out",
    });
  }, []);

  return (
    <div className="flex justify-center items-center h-screen bg-white">
      <div className="relative">
        {/* Circle */}
        <svg
          ref={circleRef}
          width="250"
          height="250"
          viewBox="0 0 100 100"
          className="block"
        >
          <circle
            cx="50"
            cy="50"
            r="48"
            stroke="black"
            strokeWidth="2"
            fill="none"
          />
        </svg>

        {/* Centered Text */}
        <div
          ref={textRef}
          className="absolute inset-0 flex justify-center items-center text-black font-bold text-lg text-center px-4"
        >
          {/* Yeha apka content likhe jo circle ke andar show hoga */}
        </div>
      </div>
    </div>
  );
}
