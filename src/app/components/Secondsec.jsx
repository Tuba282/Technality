"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Star } from "lucide-react";
import Thirdsec from "../components/Thirdsec";
import Button from "./Button";
import Container from "../components/Container";
import { useRouter } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

const Secondsec = () => {
  const sectionRef = useRef(null);
  const bannerImageRef = useRef(null);
  const contentRef = useRef(null);
  const counterRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const section = sectionRef.current;
    const image = bannerImageRef.current;
    const content = contentRef.current;

    // Page load
    gsap.fromTo(
      section,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.1, ease: "power3.out" }
    );

    // Section parallax
    gsap.to(section, {
      y: -100,
      ease: "power1.out",
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5,
      },
    });

    // Content parallax
    gsap.to(content, {
      y: -50,
      ease: "power1.out",
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.2,
      },
    });

    // Image parallax
    gsap.to(image, {
      y: -80,
      ease: "power1.out",
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.8,
      },
    });

    // Counter Animation
    gsap.fromTo(
      counterRef.current,
      { innerText: 0 },
      {
        innerText: 1000,
        duration: 2,
        ease: "power1.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          once: true,
        },
        snap: { innerText: 1 },
        onUpdate: function () {
          if (counterRef.current) {
            counterRef.current.innerText =
              Math.ceil(this.targets()[0].innerText).toLocaleString() + "+";
          }
        },
      }
    );
  }, []);

  let router = useRouter();

  const handleClick = () => {
    router.push("/contact");
  };

  return (

    <Container>
      <section
        ref={sectionRef}
        className="relative py-8 md:py-8 mt-8 md:mt-4 flex flex-col items-center text-center overflow-hidden"
      >
        {/* CONTENT */}
        <div
          ref={contentRef}
          className="flex flex-col  items-center justify-center mb-10 "
        >
          {/* Rating */}
          <div className="flex flex-wrap justify-center items-center gap-2 md:gap-3 mb-6">
            <p className="text-xl md:text-2xl font-bold flex items-center gap-1 text-black">
              5.0 <Star className="text-amber-400 fill-amber-400" size={18} />
            </p>
            <div className="flex -space-x-2 md:-space-x-3">
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-full border-2 border-white bg-gray-300">
                <img src="/images/first.webp" alt="" />
              </div>
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-full border-2 border-white bg-gray-400">
                <img src="/images/second.webp" alt="" />
              </div>
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-full border-2 border-white bg-gray-500">
                <img src="/images/third.webp" alt="" />
              </div>

            </div>
            <p className="text-gray-600 text-sm md:text-lg font-medium">
              <span ref={counterRef} className="text-[#053b5b] font-bold">0+</span>{" "}
              Satisfied Clients
            </p>
          </div>

          {/* Heading */}
          <div className="max-w-6xl">
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-[85px] font-bold text-gray-900 ">
              {/* Transform Your Vision Into Digital Reality */}
              Creative Web Design & Development Agency
            </h1>
            <p className="font-semibold text-gray-600 mt-4 md:mt-6 text-sm sm:text-base md:text-lg lg:text-xl  max-w-4xl mx-auto">
              {/* Elevate your business with cutting-edge web solutions, stunning
              designs, and strategic digital experiences that drive measurable
              growth. */}
              At webtechnality, we accelerate your ambitions, build digital products and grow brands. The well-known web design and development agency is crafting solutions that bring change, innovation and growth. WebTechnality specialises in web development solutions; our team is high-performing, transformative, and user-friendly. With fully functional strategies, we make sure your business touches new heights.

            </p>


            {/* Get Started Button */}
            <div className="mt-10 flex justify-center">
              <Button
                onClick={handleClick}
                istrue={true}
                name={"Get Started"}
                className="pr-12  sm:pr-14 md:pr-16 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Banner image */}
        <div className="relative w-full z-[-10] md:px-8  -mt-[100px] md:-mt-[180px] lg:-mt-[200px]">
          <div
            ref={bannerImageRef}
            className="relative w-full max-w-7xl mx-auto h-[250px] sm:h-[350px] md:h-[450px] lg:h-[550px] overflow-visible"
          >
            <img
              src="/images/technality-hero.webp"
              alt="Banner"
              className="w-full h-full object-contain z-10"
            />
          </div>
        </div>

        {/* Third Section */}

        <div className="relative w-full -mt-10 sm:-mt-0 md:-mt-48 lg:-mt-70 z-20 ">
          <Thirdsec />
        </div>
      </section>
    </Container>

  );
};

export default Secondsec;

















