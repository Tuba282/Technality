"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

function Sixthsec() {
  const topMarqueeRef = useRef(null);
  const bottomMarqueeRef = useRef(null);

  useEffect(() => {
    if (topMarqueeRef.current) {
      const topWidth = topMarqueeRef.current.scrollWidth / 2;
      const animation = topMarqueeRef.current.animate(
        [
          { transform: 'translateX(0)' },
          { transform: `translateX(-${topWidth}px)` }
        ],
        {
          duration: 30000,
          iterations: Infinity,
          easing: 'linear'
        }
      );
    }

    if (bottomMarqueeRef.current) {
      const bottomWidth = bottomMarqueeRef.current.scrollWidth / 2;
      const animation = bottomMarqueeRef.current.animate(
        [
          { transform: `translateX(-${bottomWidth}px)` },
          { transform: 'translateX(0)' }
        ],
        {
          duration: 35000,
          iterations: Infinity,
          easing: 'linear'
        }
      );
    }

    const style = document.createElement("style");
    style.textContent = `
      @keyframes twinkle {
        0%, 100% { opacity: 0.5; transform: scale(0.9); }
        50% { opacity: 1; transform: scale(1.2); }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const services1 = [
    "Expert Developers",
    "Modern Technologies",
    "Client Satisfaction",
    "Global Reach",
    "Expert Developers",
    "Modern Technologies",
    "Client Satisfaction",
    "Global Reach",
  ];

  const services2 = [
    "Web Development",
    "Mobile Apps",
    "Logo Design",
    "Cloud Solutions",
    "UI/UX Design",
    "Digital Marketing",
    "SEO Optimization",
    "E-Commerce",
    "Branding",
    "Content Writing",
    "Web Development",
    "Mobile Apps",
    "Logo Design",
    "Cloud Solutions",
    "UI/UX Design",
    "Digital Marketing",
    "SEO Optimization",
    "E-Commerce",
    "Branding",
    "Content Writing",
  ];

  return (
    <div className="relative w-full h-48 sm:h-56 md:h-64 overflow-hidden   md:mt-18">

      {/* TOP MARQUEE - Black Background, Tilted Down-Right */}
      <div
        className="absolute w-[200%] h-20 sm:h-24 md:h-28 overflow-hidden"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%) rotate(-5deg)",
          transformOrigin: "center center",
          clipPath: "polygon(0 0, 100% 0, 95% 100%, 5% 100%)",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-black to-gray-900">
          <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-r from-gray-900 to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-l from-gray-900 to-transparent z-10"></div>

          <div ref={topMarqueeRef} className="flex items-center h-full whitespace-nowrap">
            {services1.map((service, idx) => (
              <div key={idx} className="inline-flex items-center px-6 sm:px-10">
                <h4 className="text-lg sm:text-2xl md:text-3xl font-bold text-gray-400 uppercase">
                  {service}
                </h4>
                <Image
                  src="/images/star-icon.svg"
                  alt="Star"
                  width={32}
                  height={32}
                  className="w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8 mx-5 sm:mx-8 opacity-80"
                  style={{ animation: `twinkle ${2 + (idx % 3) * 0.5}s infinite` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM MARQUEE - Purple Background, Tilted Down-LEFT (Creates X) */}
      <div
        className="absolute w-[200%] h-20 sm:h-24 md:h-28 overflow-hidden"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%) rotate(5deg)",
          transformOrigin: "center center",
          clipPath: "polygon(5% 0, 95% 0, 100% 100%, 0 100%)",
        }}
      >
        <div className="absolute inset-0 bg-[#053b5b]">
          <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 bg-[#053b5b]"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 bg-[#053b5b]"></div>

          <div ref={bottomMarqueeRef} className="flex items-center h-full whitespace-nowrap">
            {services2.map((service, idx) => (
              <div key={idx} className="inline-flex items-center px-6 sm:px-10">
                <h6 className="text-lg sm:text-2xl md:text-3xl font-bold text-white uppercase">
                  {service}
                </h6>
                <Image
                  src="/images/star-icon.svg"
                  alt="Star"
                  width={32}
                  height={32}
                  className="w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8 mx-5 sm:mx-8"
                  style={{ animation: `twinkle ${2.5 + (idx % 3) * 0.5}s infinite` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}

export default Sixthsec;