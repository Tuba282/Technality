
"use client";
import React, { useEffect, useRef } from "react";
import Fifthsec from "../components/Fifthsec";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "../components/Container";

gsap.registerPlugin(ScrollTrigger);

const Forthsec = () => {
  const statsRef = useRef([]);

  useEffect(() => {
    statsRef.current.forEach((el, i) => {
      if (!el) return;

      const finalValues = [8, 46, 5.3, 100]; // final numbers
      const suffixes = ["K+", "%", "K+", "+"]; // suffixes to display

      // Animate numbers with small shuffle effect
      gsap.fromTo(
        el,
        { y: -20, opacity: 0, innerText: 0 },
        {
          y: 0,
          opacity: 1,
          innerText: finalValues[i],
          duration: 1.5,
          ease: "power2.out",
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          onUpdate: function () {
            // Random shuffle effect before final settle
            const rand = Math.floor(Math.random() * finalValues[i]);
            if (this.progress() < 0.9) {
              el.innerText = rand + suffixes[i];
            } else {
              el.innerText = finalValues[i] + suffixes[i]; // final number
            }
          },
        }
      );
    });
  }, []);

  return (

    <Container>

      {/* FIX: Reduce gap between Thirdsec & Forthsec on all screens */}
      <div className="mt-[-80px] sm:mt-[-70px] md:mt-[-70px] lg:mt-[-90px]">
        <Fifthsec
          name={"Introduction"}
          bgcolour={"bg-[#053b5b]"}
          // desc={
          //   "We're a digital innovation studio specializing in web development, design, and technology solutions. Our passion is transforming ambitious ideas into powerful digital products that captivate users and accelerate business success."
          // }
          desc={
            "Being one of the leading custom software company, Webtechnality’s success lies in its great team of experts. Our developers craft websites and design amazing solutions, considering users’ demands. Our creative digital agency is the only solution to your business queries. We build cost-effective, impressive and unique solutions. Our web design and marketing agency has years of experience to analyse the latest trends in the market. Our high-performing websites drive engagement and deliver unexpected results."
          }
        />

      </div>

      {/* Stats Section */}
      <div className="flex flex-wrap justify-between mt-8 md:mt-3 items-center px-6  py-8 gap-y-8 sm:mb-0  md:mb-12">
        {/* Stat 1 */}
        <div className="w-[48%] md:w-[23%] text-center md:text-left">
          <span
            ref={(el) => (statsRef.current[0] = el)}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#3D4048]"
          >
            2
          </span>
          <p className=" text-md mt-2 font-bold   text-base text-gray-600">Brands Designed</p>
        </div>

        {/* Stat 2 */}
        <div className="w-[48%] md:w-[23%] text-center">
          <span
            ref={(el) => (statsRef.current[1] = el)}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#3D4048]"
          >
            35
          </span>
          <p className="text-md mt-2 font-bold  text-base text-gray-600">Conversion Rate</p>
        </div>

        {/* Stat 3 */}
        <div className="w-[48%] md:w-[23%] text-center">
          <span
            ref={(el) => (statsRef.current[2] = el)}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#3D4048]"
          >
            2
          </span>
          <p className="text-md mt-2 font-bold text-base text-gray-600">Projects Delivered</p>
        </div>

        {/* Stat 4 */}
        <div className="w-[48%] md:w-[23%] text-center md:text-right">
          <span
            ref={(el) => (statsRef.current[3] = el)}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#3D4048]"
          >
            90
          </span>
          <p className="text-md mt-2 font-bold  text-base text-gray-600">Measurable Results</p>
        </div>
      </div>
    </Container>
  );
};

export default Forthsec;
