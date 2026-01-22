
"use client";
import Image from "next/image";
import React from "react";
import Container from "./Container";
import { ChevronRight } from "lucide-react";
import Link from "next/link";


const UiuxRecentWork = () => {
  const cards = [
    {
      id: 1,
      title: "Created a new look and an app for rental products business",
      desc: "Data can be found in spreadsheets or in various web sources, allowing us to create visually appealing designs.",
      img1: "/images/iphone1.webp",
      img2: "/images/iphone2.webp",
      img1Style: "rotate-[4deg] -translate-x-12 sm:-translate-x-16 md:-translate-x-[70px]",
      img2Style: "rotate-[5deg] translate-x-10 sm:translate-x-12 md:translate-x-[60px] z-10 -top-4 sm:-top-6 md:-top-7",
      img1Width: "w-[180px] sm:w-[200px] md:w-[230px] lg:w-[270px]",
      img2Width: "w-[180px] sm:w-[200px] md:w-[230px] lg:w-[270px]",
      bgImage: "/images/iphonebg1.webp",
      pagelink: "./case-study/case-study-1",
    },
    {
      id: 2,
      title: "Created a new look and an app for salon",
      desc: "Data can be found in spreadsheets or in various web sources, allowing us to create visually appealing designs.",
      img1: "/images/iphone4.webp",
      img2: "/images/iphone3.webp",
      img1Style: "rotate-[-5deg] -translate-x-16 sm:-translate-x-20 md:-translate-x-[90px] translate-y-12 sm:translate-y-14 md:translate-y-[60px]",
      img2Style: "translate-x-14 sm:translate-x-16 md:translate-x-[80px] -translate-y-10 sm:-translate-y-12 md:-translate-y-[55px] z-10",
      img1Width: "w-[200px] sm:w-[220px] md:w-[250px] lg:w-[320px]",
      img2Width: "w-[180px] sm:w-[200px] md:w-[220px] lg:w-[320px]",
      bgImage: "/images/iphonebg2.webp",
      pagelink: "./case-study/case-study-2",
    },
    {
      id: 3,
      title: "Created a new look app for event tickets",
      desc: "Data can be found in spreadsheets or in various web sources, allowing us to create visually appealing designs.",
      img1: "/images/iphone6.webp",
      img2: "/images/iphone5.webp",
      img1Style: "rotate-[0deg] -translate-x-16 sm:-translate-x-20 md:-translate-x-[95px] translate-y-16 sm:translate-y-18 md:translate-y-[80px]",
      img2Style: "translate-x-20 sm:translate-x-28 md:translate-x-36 lg:translate-x-[180px] translate-y-0 z-10",
      img1Width: "w-[190px] sm:w-[220px] md:w-[240px] lg:w-[350px]",
      img2Width: "w-[180px] sm:w-[200px] md:w-[230px] lg:w-[230px]",
      bgImage: "/images/iphonebg.webp",
      pagelink: "./case-study/case-study-3",
    },
  ];

  return (
    <Container>
      <div className="py-12 sm:py-16 md:py-20">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 sm:mb-16 md:mb-20 px-4">
          Recent Work
        </h2>

        <div className="flex flex-col gap-8 sm:gap-10 md:gap-12">
          {cards.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-1 md:grid-cols-2 min-h-[400px] sm:min-h-[450px] md:min-h-[500px] overflow-hidden rounded-lg shadow-lg"
            >
              {/* LEFT CONTENT */}
              <div className="bg-white p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-center order-2 md:order-1">
                <h3 className="text-xl sm:text-2xl md:text-2xl font-bold mb-3 sm:mb-4 leading-snug">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4 sm:mb-5 md:mb-6 text-sm sm:text-base">
                  {item.desc}
                </p>

                <Link href={item.pagelink}>
                  <button className="w-fit cursor-pointer px-5 sm:px-6 py-2.5 sm:py-3 bg-[#053b5b] hover:bg-[#042d45] transition-colors text-white rounded-full text-xs sm:text-sm font-semibold flex items-center gap-2">
                    Read Full Case Study
                    <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                </Link>
              </div>

              {/* RIGHT IMAGE PANEL */}
              <div
                className="relative flex items-center justify-center overflow-hidden p-6 sm:p-8 bg-cover bg-center order-1 md:order-2 min-h-[350px] sm:min-h-[400px]"
                style={{
                  backgroundImage: `url(${item.bgImage})`,
                }}
              >
                {/* Phones Container */}
                <div className="relative flex items-center justify-center w-full h-full mt-3 sm:mt-4 md:mt-5">
                  <Image
                    src={item.img1}
                    width={270}
                    height={580}
                    className={`absolute top-6 sm:top-7 md:top-8 ${item.img1Width} transition-transform duration-500 hover:scale-105 ${item.img1Style}`}
                    alt="Phone mockup 1"
                    style={{
                      filter: "drop-shadow(0 15px 20px rgba(0,0,0,0.25)) drop-shadow(0 25px 25px rgba(0,0,0,0.3))",
                    }}
                  />

                  <Image
                    src={item.img2}
                    width={270}
                    height={580}
                    className={`absolute ${item.img2Width} transition-transform duration-500 hover:scale-105 ${item.img2Style}`}
                    alt="Phone mockup 2"
                    style={{
                      filter: "drop-shadow(0 15px 20px rgba(0,0,0,0.25)) drop-shadow(0 25px 25px rgba(0,0,0,0.3))",
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default UiuxRecentWork;
