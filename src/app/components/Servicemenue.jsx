
"use client"
import Image from "next/image";
import { servicesData } from "@/utils/data";
import React, { useState, useRef, useEffect } from "react";
import Container from "../components/Container";
import Link from "next/link";


const categoryWidth = {
  Design: "8vw",
  Development: "10vw",
  "Digital Marketing": "13vw",
  "Mobile Development": "14vw",
  "Content Writing": "12vw",
  "Artificial Intelligence": "15vw",
};

const MegaMenu = ({ isOpen, setIsOpen }) => {
  const [activeCategory, setActiveCategory] = useState("Design");

  const servicesRef = useRef(null);

  // 🔥 ADD THIS LINE (fix)
  const dropdownRef = useRef(null);

  // drag state for text selection scroll
  const isDragging = useRef(false);
  const startY = useRef(0);
  const startScroll = useRef(0);

  useEffect(() => {
    if (isOpen && dropdownRef.current) {
      const children = dropdownRef.current.querySelectorAll(".animate-item");
      children.forEach((child, i) => {
        child.style.opacity = "0";
        child.style.transform = "translateY(-20px)";
        setTimeout(() => {
          child.style.transition = "all 0.5s ease-out";
          child.style.opacity = "1";
          child.style.transform = "translateY(0)";
        }, i * 50);
      });
    }
  }, [isOpen]);


  useEffect(() => {
    if (servicesRef.current && servicesRef.current.children.length > 0) {
      Array.from(servicesRef.current.children).forEach((child, i) => {
        child.style.opacity = "0";
        child.style.transform = "translateY(20px)";
        setTimeout(() => {
          child.style.transition = "all 0.4s ease-out";
          child.style.opacity = "1";
          child.style.transform = "translateY(0)";
        }, i * 80);
      });
    }
  }, [activeCategory]);


  // ✅ CLOSE MEGA MENU ON PAGE SCROLL
  useEffect(() => {
    if (!isOpen) return;

    const handleScroll = () => {
      setIsOpen(false);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isOpen, setIsOpen]);


  // Close mega menu on scroll
  useEffect(() => {

    const el = servicesRef.current;
    if (!el) return;

    const onMouseDown = (e) => {
      if (e.button !== 0) return;
      isDragging.current = true;
      startY.current = e.clientY;
      startScroll.current = el.scrollTop;
      document.body.style.userSelect = "none"; // prevent unwanted text selection outside
    };

    const onMouseMove = (e) => {
      if (!isDragging.current) return;
      const dy = e.clientY - startY.current;
      el.scrollTop = startScroll.current - dy;
    };

    const onMouseUp = () => {
      isDragging.current = false;
      document.body.style.userSelect = "";
    };

    el.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      el.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      document.body.style.userSelect = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed top-[90px] left-0 right-0 w-full bg-[#f4f4ff] backdrop-blur-lg shadow-2xl z-40 border-t border-gray-200"
      onMouseLeave={() => setIsOpen(false)}
    >
      <Container maxWidth="7xl">
        <div ref={dropdownRef} className="py-8">
          <div className="flex gap-6">
            {/* LEFT IMAGE */}
            <div className="w-[420px] relative">
              <Image
                src="/images/megamenue.webp"
                alt="Team"
                width={420}
                height={400}
                className="w-full object-cover"
                priority
              />
            </div>

            {/* CATEGORY BUTTONS */}
            <div className="flex flex-col justify-center gap-3 h-[400px]">
              {Object.keys(servicesData).map((category) => (
                <Link
                  key={category}
                  href={`/services/${category.toLowerCase().replace(/\s+/g, '-')}`}
                  onMouseEnter={() => setActiveCategory(category)}
                  className={`rounded-full transition-all duration-300 py-3 text-sm md:text-lg font-medium whitespace-nowrap block text-center
                ${activeCategory === category
                      ? "bg-[#053b5b] text-white shadow-lg scale-105"
                      : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300 hover:border-[#053b5b]"}
              `}
                  style={{ width: categoryWidth[category] }}
                >
                  {category}
                </Link>
              ))}
            </div>

            {/* SERVICES LIST */}
            <div className="flex-1 h-[462px]">

              <div
                ref={servicesRef}
                className="flex flex-col gap-4   w-[400px] max-h-[450px] overflow-hidden pr-3"
              >
                {servicesData[activeCategory].services.filter(s => !s.hideInMegaMenu).map((service, index) => {
                  const slug = service.title.toLowerCase().replace(/\s+/g, '-');
                  return (
                    <Link
                      key={index}
                      href={`/services/${slug}`}
                      className="group flex items-start gap-4 p-3 rounded-2xl hover:shadow-lg transition-all duration-300 cursor-pointer select-text"
                    >
                      <div
                        className={`flex-shrink-0 w-16 h-16 rounded-xl flex items-center justify-center 
                      bg-[#095b8a] group-hover:bg-[#053b5b] transition-all duration-300 shadow-sm overflow-hidden`}
                      >
                        <Image
                          src={service.image}
                          alt={service.title}
                          width={40}
                          height={40}
                          className="w-10 h-10 object-contain filter brightness-2 invert"
                        />
                      </div>

                      <div className="flex-1">
                        <h6 className="text-base font-bold text-[#3D4048] mb-1 ">
                          {service.title}
                        </h6>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Container>


      <style jsx>{`
        /* Hide default scrollbar */
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #053b5b;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #6958cc;

        }
      `}</style>
    </div>
  );
};

export default MegaMenu;
