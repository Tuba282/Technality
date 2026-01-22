


"use client";
import Image from "next/image";
import React from "react";

import Container from "./Container";

const WebdesignRecentwork = () => {
  const works = [
    {
      id: 1,
      imgFront: "/images/webdesignserv1.webp",
      imgBack: "/images/webdesignserv2.webp",
      imgf: "w-[75%] sm:w-[70%] md:w-[75%] ",
      imgb: "w-[70%] sm:w-[65%] md:w-[70%]",

      topf: "top-4 sm:top-6 md:-top-5 lg:top-8",
      topb: "top-6 sm:top-8 md:top-8 lg:top-10",
      leftb: "left-20 sm:left-28 md:left-20 lg:left-40",
      rightf: "right-[40px] sm:right-[60px] md:right-[50px] lg:right-[80px]",
      bg: "bg-[#B45309]",
    },
    {
      id: 2,
      imgFront: "/images/webdesignserv3.webp",
      imgBack: "/images/webdesignserv4.webp",
      imgf: "w-[75%] sm:w-[70%] md:w-[75%]",
      imgb: "w-[70%] sm:w-[65%] md:w-[70%]",
      topf: "top-4 sm:top-6 md:-top-6 lg:top-8",
      topb: "top-6 sm:top-8 md:top-8 lg:top-10",
      leftb: "left-20 sm:left-28 md:left-20 lg:left-40",
      rightf: "right-[40px] sm:right-[60px] md:right-[50px] lg:right-[80px]",
      bg: "bg-white",
    },
    {
      id: 3,
      imgFront: "/images/webdesignserv5.webp",
      imgBack: "/images/webdesignserv6.webp",
      imgf: "w-[70%] sm:w-[65%] md:w-[70%]",
      imgb: "w-[70%] sm:w-[65%] md:w-[70%]",
      topf: "top-8 sm:top-12 md:-top-5 lg:top-17",
      topb: "top-6 sm:top-8 md:top-5 lg:top-10",
      leftb: "left-20 sm:left-28 md:left-20 lg:left-40",
      rightf: "right-[40px] sm:right-[60px] md:right-[50px] lg:right-[80px]",
      bg: "bg-white",
    },
    {
      id: 4,
      imgFront: "/images/webdesignserv7.webp",
      imgBack: "/images/webdesignserv8.webp",
      imgf: "w-[75%] sm:w-[70%] md:w-[75%]",
      imgb: "w-[70%] sm:w-[65%] md:w-[70%]",
      topf: "top-4 sm:top-6 md:-top-8 lg:top-8",
      topb: "top-6 sm:top-8 md:top-5 lg:top-10",
      leftb: "left-20 sm:left-28 md:left-20 lg:left-40",
      rightf: "right-[40px] sm:right-[60px] md:right-[50px] lg:right-[80px]",
      bg: "bg-[#FFD6AE]",
    },
  ];

  return (
    <section className="bg-[#f3f4f8] py-12 sm:py-16 md:py-20">
      <Container>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-10 sm:mb-12 md:mb-16 px-4">
          Recent Work
        </h2>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 md:gap-8">
          {works.map((item) => (
            <div
              key={item.id}
              className={`relative rounded-2xl sm:rounded-3xl ${item.bg} p-6 sm:p-7 md:p-8 flex items-center justify-center overflow-hidden min-h-[280px] sm:min-h-[320px] md:min-h-[400px]`}
            >
              {/* BACK IMAGE (LEFT SIDE) */}
              <Image
                src={item.imgBack}
                alt="Background design"
                width={800}
                height={600}
                className={`absolute ${item.leftb} ${item.topb}  object-contain ${item.imgb}`}
              />

              {/* FRONT IMAGE (RIGHT SIDE) */}
              <Image
                src={item.imgFront}
                alt="Main design"
                width={800}
                height={600}
                className={`relative ${item.rightf} z-10 ${item.topf} ${item.imgf} object-contain`}
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default WebdesignRecentwork;











