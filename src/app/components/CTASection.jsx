"use client";
import Image from "next/image";
import React from "react";
import Container from "./Container";
import { innerServicesData } from "@/utils/innerServicesData";

const CTASection = ({ slug }) => {
  const service = innerServicesData[slug];

  if (!service) return null; // safety check

  return (
    <section className="py-16 md:py-24 bg-[#EAEAF3]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* LEFT COLUMN */}
          <div className="flex flex-col justify-center text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-bold text-black mb-6">
              {service.serviceHeading}
            </h2>

            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              {service.servicePara}
            </p>

            {/* Dynamic List */}
            {service.list && (
              <ul className="list-disc pl-7 text-gray-500 text-lg space-y-2 text-left">
                {service.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}
          </div>

          {/* RIGHT COLUMN – IMAGE */}
          <div className="relative w-full h-[300px] md:h-[530px] flex justify-center items-center">
            <Image
              src={service.serviceImage }
              alt={service.serviceImageTitle || "Service Image"}
              fill
              className="object-contain"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CTASection;