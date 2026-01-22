"use client";
import React, { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus, Minus } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "We specialize in branding, UI/UX design, web development, and digital marketing. We create cohesive digital experiences that elevate your brand.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Project timelines vary depending on scope. A standard website typically takes 4-8 weeks, while complex applications may take 3-6 months.",
  },
  {
    question: "Do you provide ongoing support?",
    answer:
      "Yes, we offer various maintenance and support packages to ensure your digital products remain secure, up-to-date, and optimized.",
  },
  {
    question: "What is your pricing structure?",
    answer:
      "We tailor our pricing to each project's specific needs. Contact us for a detailed quote based on your requirements.",
  },
  {
    question: "Can you help with rebranding?",
    answer:
      "Absolutely. We love breathing new life into existing brands. We can help you redefine your visual identity and voice to better connect with your audience.",
  },
];

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(0); // Open first one by default
  const containerRef = useRef(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".faq-item",
        { x: 20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full pl-0 md:pl-12 pt-12 md:pt-0">
      <h3 className="text-2xl font-bold text-[#111] mb-8">Common Questions</h3>
      
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="faq-item border-b border-gray-100 pb-4"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex items-start justify-between text-left group py-2"
            >
              <span className={`text-lg font-medium transition-colors duration-300 pr-8 ${activeIndex === index ? "text-[#053b5b]" : "text-[#111] group-hover:text-[#053b5b]"}`}>
                {faq.question}
              </span>
              <div className={`mt-1 transition-transform duration-300 flex-shrink-0 ${activeIndex === index ? "rotate-180" : ""}`}>
                 {activeIndex === index ? <Minus size={18} className="text-[#053b5b]" /> : <Plus size={18} className="text-gray-400 group-hover:text-[#053b5b]" />}
              </div>
            </button>
            
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                activeIndex === index ? "max-h-48 opacity-100 mt-2" : "max-h-0 opacity-0"
              }`}
            >
              <div className="text-gray-500 leading-relaxed text-sm md:text-base pr-8">
                {faq.answer}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQSection;
