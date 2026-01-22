
"use client";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { servicesData } from "@/utils/servicespagedata";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import Container from "./Container";
import { X } from "lucide-react";

export default function HeroSection() {
  const rotateRef = useRef(null);
  const [showVideo, setShowVideo] = useState(false);
  const [activeService, setActiveService] = useState(null);

  // Lock scroll when video opens
  useEffect(() => {
    if (showVideo) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showVideo]);

  useLayoutEffect(() => {
    if (window.innerWidth >= 768 && rotateRef.current) {
      gsap.to(rotateRef.current, {
        rotation: 360,
        duration: 12,
        repeat: -1,
        ease: "linear",
        transformOrigin: "center center",
      });

      gsap.from(".main-image-wrap", {
        opacity: 0,
        y: 50,
        duration: 1.2,
        ease: "power2.out",
      });
    }
  }, []);

  return (
    <>
      <Container>
        <div className="relative w-full -mt-[45px] md:mt-[50px] rounded-b-3xl rounded-t-[40px] md:rounded-t-[90px] md:rounded-b-[70px]">
          <div className="rounded-t-[80px]">

            {/* ROTATING CIRCLE */}
            <div className="hidden md:block absolute top-[-120px] left-1/2 -translate-x-1/2 w-40 h-40 z-99 pointer-events-none">
              <Image
                ref={rotateRef}
                src="/images/orbit-circle.webp"
                alt="Rotating Circle"
                width={160}
                height={160}
                className="w-full h-full object-contain"
              />
            </div>

            {/* MAIN WRAPPER */}
            <div className="w-full max-w-[520px] md:max-w-full mx-auto overflow-hidden rounded-[30px] md:rounded-[80px] bg-[#2B2934]">

              {/* ===================== BANNER IMAGE ===================== */}
              <div className="md:px-0 mt-0 md:mt-0 mb-12">
                <div className="relative max-w-[750px] overflow-hidden rounded-[20px] sm:rounded-[30px] md:rounded-[50px] w-full mx-auto max-w-[520px] md:max-w-full">

                  <div className="hidden md:block absolute -top-10 left-1/2 -translate-x-1/2 w-48 h-24 bg-[#eaeaf3] rounded-b-full z-20"></div>

                  <video
                    src="/video/designvideo.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-[150px] sm:h-[230px] md:h-[480px] object-cover object-center rounded-[20px] sm:rounded-[30px] md:rounded-[80px]"
                  />

                </div>
              </div>

              {/* ===================== SERVICES SECTION ===================== */}
              <div className="flex -mt-12 flex-col bg-gradient-to-b from-[#2C2A35] to-[#1F1D28] rounded-b-4xl md:rounded-b-[40px] md:rounded-b-[80px] md:p-8 max-w-[520px] md:max-w-full mx-auto">
                <div className="flex flex-col gap-4">
                  {servicesData
                    .filter(
                      (service) =>
                        service.title !== "Content Writing" &&
                        service.title !== "Artificial Intelligence"
                    )
                    .slice(0, 4)
                    .map((service) => (
                      <div
                        key={service.id}
                        className="group relative border-b border-[#484456] last:border-none py-8 md:py-12 transition-all duration-500 hover:bg-[#363440] rounded-3xl px-4 md:px-8 overflow-hidden"
                        onMouseEnter={() => setActiveService(service.id)}
                        onMouseLeave={() => setActiveService(null)}
                      >
                        {/* Image Preview on Hover (Background) */}
                        <div
                          className={`hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[300px] rounded-l-3xl overflow-hidden shadow-2xl pointer-events-none transition-all duration-500 z-0 ${activeService === service.id
                            ? "opacity-20 scale-100 translate-x-0"
                            : "opacity-0 scale-90 translate-x-20"
                            }`}
                        >
                          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#2C2A35] z-10"></div>
                          <Image
                            src={service.image}
                            alt={service.title}
                            width={400}
                            height={300}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
                          {/* Service Title */}
                          <h3 className="text-3xl md:text-5xl font-bold text-white transition-colors duration-300">
                            {service.title}
                          </h3>

                          <ArrowUpRight className="text-white w-8 h-8 md:w-12 md:h-12 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-2 group-hover:-translate-y-2" />
                        </div>

                        {/* Sub Services (Visible on Hover) */}
                        <div
                          className={`relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6 overflow-hidden transition-all duration-500 ${activeService === service.id
                            ? "max-h-[500px] opacity-100 translate-y-0"
                            : "max-h-0 opacity-0 translate-y-4"
                            }`}
                        >
                          {service.subServices.map((sub, idx) => (
                            <Link
                              key={idx}
                              href={`/services/${sub
                                .toLowerCase()
                                .replace(/\s+/g, "-")}`}
                              className="flex items-center gap-3 text-gray-200 hover:text-white transition-colors p-3 rounded-xl hover:bg-white/10 backdrop-blur-sm border border-transparent hover:border-white/10"
                            >
                              <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
                              <span className="text-base md:text-lg font-medium tracking-wide">
                                {sub}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                </div>
              </div>

            </div>
            {/* END WRAPPER */}

          </div>
        </div>
      </Container>
    </>
  );
}
