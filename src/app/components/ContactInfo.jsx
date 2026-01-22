"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Phone, MapPin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ContactInfo = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".info-item",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 90%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full mt-20 pt-10 border-t border-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Email */}
        <div className="info-item flex items-center gap-4 group cursor-pointer">
          <div className="w-12 h-12 bg-[#F5F5FA] rounded-full flex items-center justify-center text-[#111] group-hover:bg-[#053b5b] group-hover:text-white transition-all duration-300">
            <Mail size={20} />
          </div>
          <div>
            <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Email Us</span>
            <a href="mailto:info@webtechnality.com" className="text-[#111] font-medium group-hover:text-[#053b5b] transition-colors">
              info@webtechnality.com
            </a>
          </div>
        </div>

        {/* Phone */}
        <div className="info-item flex items-center gap-4 group cursor-pointer">
          <div className="w-12 h-12 bg-[#F5F5FA] rounded-full flex items-center justify-center text-[#111] group-hover:bg-[#053b5b] group-hover:text-white transition-all duration-300">
            <Phone size={20} />
          </div>
          <div>
            <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Call Us</span>
            <a href="tel:+17027066841" className="text-[#111] font-medium group-hover:text-[#053b5b] transition-colors">
              +1 (702) 706-6841
            </a>
          </div>
        </div>

        {/* Address */}
        <div className="info-item flex items-center gap-4 group cursor-pointer">
          <div className="w-12 h-12 bg-[#F5F5FA] rounded-full flex items-center justify-center text-[#111] group-hover:bg-[#053b5b] group-hover:text-white transition-all duration-300">
            <MapPin size={20} />
          </div>
          <div>
            <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Visit Us</span>
            <span className="text-[#111] font-medium group-hover:text-[#053b5b] transition-colors block">
              1901 Johnson Avenue, 3814, KINGMAN, AZ 86402, USA
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactInfo;
