
"use client";

import { useState } from "react";
import InnerHeader from "./InnerHeader";
import { ArrowUpRight, Disc } from "lucide-react";
import Fifthsec from "./Fifthsec";
import Link from "next/link";
import { servicesData } from "@/utils/servicespagedata";

export default function ServicesPage() {
  const [hoveredSub, setHoveredSub] = useState(null);

  return (
    <div className="mb-8 overflow-x-hidden"> {/* Horizontal scroll fix */}
      <div className="max-w-7xl mx-auto px-6 py-12">

        <InnerHeader
          title="Our Services"
          subtitle="Transforming ideas into powerful digital solutions"
        />

        {/* FIFTH SECTION */}
        <div className="mb-12 md:mb-0">
          <Fifthsec
            name="Our Specialities"
            bgcolour="bg-blue-600"
            desc="We specialize in the art of transforming vision into visual identity. With expertise in branding, digital design, and creative direction, we design experiences that captivate audiences."
          />
        </div>

        {/* MAIN SECTION */}
        <div className="space-y-24">
          {servicesData.map((service, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={service.id}
                className="grid lg:grid-cols-2 gap-20 md:gap-32 items-center"
              >
                {/* ==========================
                     EVEN INDEX LAYOUT
                   ========================== */}
                {isEven ? (
                  <>
                    {/* LEFT CARD */}
                    <div className="order-2 lg:order-1 space-y-6">
                      <h3
                        className={`text-4xl font-bold mb-4 bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}
                      >
                        {service.title}
                      </h3>

                      <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                        {service.description} We are experts in developing:
                      </p>

                      <div className="space-y-1">
                        {service.subServices.map((sub, sIndex) => (
                          <Link
                            key={sIndex}
                            href={`/${sub.toLowerCase().replace(/\s+/g, "-")}`}
                            className="group block "
                            onMouseEnter={() =>
                              setHoveredSub(`${service.id}-${sIndex}`)
                            }
                            onMouseLeave={() => setHoveredSub(null)}
                          >
                            <div className="py-5 px-4 border-b border-gray-300 flex justify-between items-center transition-all duration-300">

                              {/* LEFT ICON + TEXT */}
                              <div className="flex items-center gap-3">
                                <Disc
                                  className={`w-3 h-3 transition-all duration-300 ${hoveredSub === `${service.id}-${sIndex}`
                                      ? "opacity-100 text-[#053b5b]"
                                      : "opacity-0"
                                    }`}
                                  fill="currentColor"
                                />

                                <span
                                  className={`text-xl md:text-2xl  font-bold transition-all duration-300 ${hoveredSub === `${service.id}-${sIndex}`
                                      ? "text-[#053b5b]"
                                      : "text-gray-800"
                                    }`}
                                >
                                  {sub}
                                </span>
                              </div>

                              {/* RIGHT ICON */}
                              <ArrowUpRight
                                className={`w-8 h-8 transition-all duration-300 ${hoveredSub === `${service.id}-${sIndex}`
                                    ? "opacity-100 text-[#053b5b] rotate-12 translate-x-2 -translate-y-1"
                                    : "opacity-0"
                                  }`}
                              />
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* RIGHT IMAGE */}
                    <div className="order-1 lg:order-2 flex justify-center items-center">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full max-w-md rounded-3xl shadow-2xl object-cover"
                      />
                    </div>

                  </>
                ) : (
                  <>
                    {/* ==========================
                         ODD INDEX LAYOUT
                       ========================== */}

                    <div className="order-1 lg:order-2 flex justify-center items-center">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full max-w-md rounded-3xl shadow-2xl object-cover"
                      />
                    </div>


                    {/* RIGHT CARD */}
                    <div className="order-2 lg:order-2 space-y-6">
                      <h3
                        className={`text-4xl font-bold mb-4 bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}
                      >
                        {service.title}
                      </h3>

                      <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                        {service.description} We are experts in developing:
                      </p>

                      <div className="space-y-1">
                        {service.subServices.map((sub, sIndex) => (
                          <Link
                            key={sIndex}
                            href={`/${sub.toLowerCase().replace(/\s+/g, "-")}`}
                            className="group block"
                            onMouseEnter={() =>
                              setHoveredSub(`${service.id}-${sIndex}`)
                            }
                            onMouseLeave={() => setHoveredSub(null)}
                          >
                            <div className="py-5 px-4 border-b border-gray-300 flex justify-between items-center transition-all duration-300">

                              {/* LEFT ICON + TEXT */}
                              <div className="flex items-center gap-3">
                                <Disc
                                  className={`w-3 h-3 transition-all duration-300 ${hoveredSub === `${service.id}-${sIndex}`
                                      ? "opacity-100 text-[#053b5b]"
                                      : "opacity-0"
                                    }`}
                                  fill="currentColor"
                                />

                                <span
                                  className={`text-xl md:text-2xl font-bold transition-all duration-300 ${hoveredSub === `${service.id}-${sIndex}`
                                      ? "text-[#053b5b]"
                                      : "text-gray-800"
                                    }`}
                                >
                                  {sub}
                                </span>
                              </div>

                              {/* RIGHT ICON */}
                              <ArrowUpRight
                                className={`w-8 h-8 transition-all duration-300 ${hoveredSub === `${service.id}-${sIndex}`
                                    ? "opacity-100 text-[#053b5b] rotate-12 translate-x-2 -translate-y-1"
                                    : "opacity-0"
                                  }`}
                              />
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
