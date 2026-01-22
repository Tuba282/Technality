"use client"

import { useState, useRef } from "react";
import { ChevronDown } from "lucide-react";
import Container from "../components/Container";

export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);
  const itemRefs = useRef([]);

  const defaultFaqs = [
    {
      q: "What services does your agency offer?",
      a: "We specialize in web development, mobile app development, UI/UX design, branding, and digital marketing. Our team delivers comprehensive end-to-end solutions from initial concept to final deployment."
    },
    {
      q: "Do you create custom web applications?",
      a: "Yes! We create custom web applications tailored to your business needs using React, Next.js, and Node.js. Whether it's a SaaS platform, e-commerce site, or enterprise solution, we deliver excellence."
    },
    {
      q: "Can you develop mobile applications?",
      a: "Absolutely! We develop native and cross-platform mobile apps for iOS and Android using React Native and Flutter. Our apps deliver seamless, high-performance user experiences across all devices."
    },
    {
      q: "Do you provide UI/UX design services?",
      a: "Yes! Our design team creates intuitive, user-centered interfaces that enhance engagement."
    },
    {
      q: "How long does a typical project take?",
      a: "Timelines vary by complexity. A simple website takes 2-4 weeks, while complex applications need 2-3 months."
    }
  ];

  const faqs = items || defaultFaqs;

  const animateOpen = (ref) => {
    if (ref) {
      ref.style.height = ref.scrollHeight + "px";
      ref.style.opacity = "1";
    }
  };

  const animateClose = (ref) => {
    if (ref) {
      ref.style.height = "0";
      ref.style.opacity = "0";
    }
  };

  const toggleFAQ = (i) => {
    if (openIndex === i) {
      animateClose(itemRefs.current[i]);
      setOpenIndex(null);
    } else {
      if (openIndex !== null) animateClose(itemRefs.current[openIndex]);
      animateOpen(itemRefs.current[i]);
      setOpenIndex(i);
    }
  };

  return (
    <Container>
      <div className="w-full max-w-4xl mx-auto mt-10 mb-20 flex flex-col gap-5">
        {faqs.map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-gray-100 p-6 md:p-9 cursor-pointer hover:shadow-md transition-all duration-300"
            onClick={() => toggleFAQ(i)}
          >
            <div className="flex justify-between items-center gap-6">
              <h5 className="text-lg md:text-xl lg:text-2xl font-bold text-[#3D4048] leading-tight">
                {i + 1}. {item.q}
              </h5>

              <div
                className={`min-w-[32px] w-8 h-8 md:min-w-[40px] md:w-10 md:h-10 rounded-full bg-[#053b5b] text-white flex items-center justify-center transition-transform duration-300 ${openIndex === i ? "rotate-180" : "rotate-0"
                  }`}
              >
                <ChevronDown size={20} />
              </div>
            </div>

            <div
              ref={(el) => (itemRefs.current[i] = el)}
              style={{
                height: 0,
                opacity: 0,
                overflow: "hidden",
                transition: "all 0.3s ease-in-out"
              }}
              className="text-[#3D4048]/80 text-base md:text-lg lg:text-xl font-medium"
            >
              <div className="pt-4 transition-all duration-300">
                {item.a}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}
