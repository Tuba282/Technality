"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Send } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ContactFormSection = () => {
  const formRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        formRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
        }
      );
    }, formRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={formRef} className="w-full">
      <div className="mb-10">
        <span className="text-[#053b5b]  font-bold tracking-widest uppercase text-sm block mb-2">Get in Touch</span>
        <h2 className="text-4xl md:text-5xl font-bold text-[#111] leading-tight">
          Let's Start a <br/> Conversation
        </h2>
        <p className="text-gray-500 mt-4 text-lg">
          We're here to help you create something amazing. Fill out the form and we'll be in touch.
        </p>
      </div>

      <form className="space-y-8">
        <div className="group relative">
          <input
            type="text"
            id="name"
            className="peer w-full bg-transparent border-b-2 border-gray-200 py-3 text-[#111] focus:border-[#053b5b] focus:outline-none transition-colors duration-300 placeholder-transparent"
            placeholder="Name"
          />
          <label 
            htmlFor="name"
            className="absolute left-0 -top-3.5 text-sm text-gray-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-[#053b5b] peer-focus:text-sm"
          >
            Your Name
          </label>
        </div>

        <div className="group relative">
          <input
            type="email"
            id="email"
            className="peer w-full bg-transparent border-b-2 border-gray-200 py-3 text-[#111] focus:border-[#053b5b] focus:outline-none transition-colors duration-300 placeholder-transparent"
            placeholder="Email"
          />
          <label 
            htmlFor="email"
            className="absolute left-0 -top-3.5 text-sm text-gray-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-[#053b5b] peer-focus:text-sm"
          >
            Email Address
          </label>
        </div>

        <div className="group relative">
          <textarea
            id="message"
            rows="4"
            className="peer w-full bg-transparent border-b-2 border-gray-200 py-3 text-[#111] focus:border-[#053b5b] focus:outline-none transition-colors duration-300 placeholder-transparent resize-none"
            placeholder="Message"
          ></textarea>
          <label 
            htmlFor="message"
            className="absolute left-0 -top-3.5 text-sm text-gray-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-[#053b5b] peer-focus:text-sm"
          >
            Tell us about your project
          </label>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            className="group flex items-center gap-3 bg-[#111] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#053b5b] transition-all duration-300"
          >
            Send Message
            <Send size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactFormSection;
