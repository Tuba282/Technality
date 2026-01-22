
"use client";
import React from "react";
import { Check, ChevronRight, Sparkles } from "lucide-react";
import Container from "../components/Container";
import Link from "next/link";

const PricingSection = () => {
  const plans = [
    {
      name: "Standard",
      price: "$1500",
      period: "/ Per Project",
      description: "Perfect for small businesses looking to establish a strong digital presence.",
      features: [
        "Custom UI/UX Design",
        "Mobile Responsive",
        "SEO Optimization",
        "3 Pages Website",
        "Contact Form Integration",
      ],
      popular: false,
    },
    {
      name: "Professional",
      price: "$5000",
      period: "/ Per Project",
      description: "Comprehensive solution for growing brands requiring advanced functionality.",
      features: [
        "Advanced UI/UX Design",
        "Full Stack Development",
        "CMS Integration",
        "E-commerce Functionality",
        "Performance Optimization",
        "1 Month Support",
      ],
      popular: true,
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-[#FDFCFF]">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-[#053b5b]/5 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#A78BFA]/5 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

      <Container>
        <div className="text-center mb-16 relative z-10">
          <span className="inline-block py-1 px-3 rounded-full bg-[#F3F0FF] text-[#053b5b] text-xs font-bold tracking-widest uppercase mb-4">
            Transparent Pricing
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-[#111] mb-6">
            Invest in Your <span className="text-transparent bg-clip-text bg-[#053b5b]">Growth</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Choose the perfect plan that aligns with your business goals. No hidden fees, just exceptional value.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto relative z-10">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative p-8 md:p-10 rounded-[32px] border transition-all duration-500 group hover:-translate-y-2 flex flex-col ${plan.popular
                  ? "bg-white border-[#053b5b]/30 shadow-[0_20px_50px_-12px_rgba(120,96,191,0.2)]"
                  : "bg-white/60 border-gray-100 shadow-xl hover:shadow-2xl hover:border-[#053b5b]/20 backdrop-blur-sm"
                }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-[#053b5b] text-white text-xs font-bold px-4 py-1.5 rounded-bl-2xl rounded-tr-[30px] flex items-center gap-1">
                  <Sparkles size={12} fill="currentColor" />
                  MOST POPULAR
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-[#111] mb-2">{plan.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{plan.description}</p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-[#053b5b]">
                    {plan.price}
                  </span>
                  <span className="text-gray-400 font-medium">{plan.period}</span>
                </div>
              </div>

              <div className="mb-10">
                <ul className="space-y-4">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-600">
                      <div className={`mt-1 min-w-5 min-h-5 w-5 h-5 rounded-full flex items-center justify-center ${plan.popular ? "bg-[#053b5b] text-white" : "bg-[#F3F0FF] text-[#053b5b]"}`}>
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span className="text-sm md:text-base font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative group/btn mt-auto">
                <div
                  className={`absolute inset-0 bg-[#053b5b] rounded-full blur opacity-40 group-hover/btn:opacity-60 transition-opacity duration-300 ${plan.popular ? "opacity-60" : "opacity-0"
                    }`}
                ></div>

                <Link href="/contact" className="w-full">
                  <button
                    className={`relative w-full py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 ${plan.popular
                        ? "bg-[#053b5b] text-white shadow-lg hover:shadow-xl hover:scale-[1.02]"
                        : "bg-white text-[#111] border border-gray-200 hover:border-[#053b5b]/30 hover:bg-gray-50"
                      }`}
                  >
                    Get Started
                    <ChevronRight
                      size={20}
                      className={`transition-transform duration-300 group-hover/btn:translate-x-1 ${plan.popular ? "text-white" : "text-[#053b5b]"
                        }`}
                    />
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default PricingSection;
