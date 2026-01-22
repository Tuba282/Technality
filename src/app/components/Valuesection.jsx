"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "./Container";
import { Heart, Zap, Globe, Shield, Users, Lightbulb } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ValuesSection = () => {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gridRef.current.children;
      
      gsap.fromTo(
        items,
        { y: 100, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-32 bg-white">
      <Container>
        <div className="text-center mb-16">
          <span className="text-[#053b5b] font-bold tracking-widest uppercase text-sm">Our DNA</span>
          <h2 className="text-4xl md:text-6xl font-bold text-[#111] mt-2 mb-6">Core Values</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            The principles that guide every pixel we push and every line of code we write.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          
          {/* Large Card 1 */}
          <div className="md:col-span-2 row-span-1 bg-[#F3F0FF] rounded-3xl p-8 relative overflow-hidden group hover:shadow-2xl transition-all duration-500">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#053b5b] rounded-full mix-blend-multiply filter blur-3xl opacity-10 group-hover:opacity-20 transition-opacity duration-500 translate-x-1/2 -translate-y-1/2"></div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#053b5b] shadow-sm mb-4">
                <Heart size={24} />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-[#111] mb-2">Passion First</h3>
                <p className="text-gray-600 text-lg">We don't just work; we create with love. Every project is a masterpiece in the making.</p>
              </div>
            </div>
          </div>

          {/* Tall Card */}
          <div className="md:col-span-1 md:row-span-2 bg-[#111] rounded-3xl p-8 relative overflow-hidden group hover:shadow-2xl transition-all duration-500 text-white">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#053b5b]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="w-12 h-12 bg-[#333] rounded-2xl flex items-center justify-center text-white shadow-sm mb-4">
                <Zap size={24} />
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-2">Lightning Fast</h3>
                <p className="text-gray-400 text-lg">Performance isn't an afterthought; it's a feature. We build for speed and efficiency.</p>
              </div>
              <div className="mt-8 w-full h-32 bg-gradient-to-r from-[#053b5b] to-[#053b5b] rounded-2xl opacity-50 group-hover:opacity-80 transition-opacity duration-500 blur-xl"></div>
            </div>
          </div>

          {/* Small Card 1 */}
          <div className="bg-white border border-gray-100 rounded-3xl p-8 relative overflow-hidden group hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
            <div className="w-12 h-12 bg-[#F5F5FA] rounded-2xl flex items-center justify-center text-[#111] shadow-sm mb-4">
              <Globe size={24} />
            </div>
            <h3 className="text-xl font-bold text-[#111] mb-2">Global Mindset</h3>
            <p className="text-gray-500">Thinking beyond borders to create universal experiences.</p>
          </div>

          {/* Small Card 2 */}
          <div className="bg-white border border-gray-100 rounded-3xl p-8 relative overflow-hidden group hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
            <div className="w-12 h-12 bg-[#F5F5FA] rounded-2xl flex items-center justify-center text-[#111] shadow-sm mb-4">
              <Shield size={24} />
            </div>
            <h3 className="text-xl font-bold text-[#111] mb-2">Pixel Perfect</h3>
            <p className="text-gray-500">Attention to detail is what separates good from great.</p>
          </div>

          {/* Wide Card */}
          <div className="md:col-span-2 bg-[#053b5b] rounded-3xl p-8 relative overflow-hidden group hover:shadow-2xl transition-all duration-500 text-white">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 h-full">
              <div className="flex-1">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white shadow-sm mb-4">
                  <Lightbulb size={24} />
                </div>
                <h3 className="text-3xl font-bold mb-2">Innovation Hub</h3>
                <p className="text-white/90 text-lg">Constantly pushing boundaries and exploring new technologies to stay ahead of the curve.</p>
              </div>
              <div className="w-full md:w-1/3 h-full flex items-center justify-center">
                 <div className="text-6xl animate-bounce">💡</div>
              </div>
            </div>
          </div>

          {/* Small Card 3 */}
          <div className="bg-[#F5F5FA] rounded-3xl p-8 relative overflow-hidden group hover:shadow-xl transition-all duration-500">
             <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#111] shadow-sm mb-4">
              <Users size={24} />
            </div>
            <h3 className="text-xl font-bold text-[#111] mb-2">Client Centric</h3>
            <p className="text-gray-500">Your success is our success. We build partnerships, not just projects.</p>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default ValuesSection;
