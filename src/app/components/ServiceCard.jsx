
"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

function ServiceCard({ title, image }) {
  const cardRef = useRef(null);
  const imgGroupRef = useRef(null);
  const imgRefs = useRef([]);

  useEffect(() => {
    const card = cardRef.current;
    const imgs = imgRefs.current;
    const imgGroup = imgGroupRef.current;

    gsap.set(imgGroup, {
      opacity: 0,
      scale: 0.3,
      transformOrigin: "center center",
    });

    const hoverIn = () => {
      gsap.to(card, {
        borderColor: "#5f5bce",
        duration: 0.3,
        ease: "power2.out",
      });

      gsap.fromTo(
        imgGroup,
        { opacity: 0, scale: 0.3 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: "back.out(1.7)",
        }
      );

      gsap.to(imgs[1], {
        x: -20,
        y: 10,
        rotate: -5,
        opacity: 0.6,
        duration: 0.5,
        ease: "power3.out",
      });
    };

    const hoverOut = () => {
      gsap.to(card, { borderColor: "transparent", duration: 0.3 });

      gsap.to(imgGroup, {
        opacity: 0,
        scale: 0.3,
        duration: 0.4,
        ease: "power2.inOut",
      });
    };

    card.addEventListener("mouseenter", hoverIn);
    card.addEventListener("mouseleave", hoverOut);

    return () => {
      card.removeEventListener("mouseenter", hoverIn);
      card.removeEventListener("mouseleave", hoverOut);
    };
  }, []);

  return (
    <>
    <div
      ref={cardRef}
      className="
      
        relative flex items-center justify-between text-white 
        md:p-4 md:px-8 px-2
        cursor-pointer transition-all duration-500
      "
    >
      {/* TITLE */}
      <h3 className="text-white font-bold   md:text-3xl lg:text-5xl whitespace-nowrap hover:text-[#053b5b]">
        {title}
      </h3>
  

      {/* Image Stack */}
      <div
        ref={imgGroupRef}
        className="relative me-[30px] md:me-[55px] w-[100px] h-[100px] md:w-[150px] md:h-[150px] pr-4 pt-2 md:pt-4"
      >
        {[0, 1].map((i) => (
          <div
            key={i}
            ref={(el) => (imgRefs.current[i] = el)}
            className="absolute top-0 right-0 w-[100px] h-[100px] md:w-[150px] md:h-[150px] rounded-2xl overflow-hidden shadow-xl"
            style={{
              zIndex: 2 - i,
              opacity: i === 0 ? 1 : 0,
            }}
          >
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        ))}
      </div>
    </div>
    </>
  );
}

export default ServiceCard;
