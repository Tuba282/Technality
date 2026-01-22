"use client";
import React, { useEffect, useRef, useState } from "react";
import Container from "../components/Container";
import { Check } from "lucide-react";

const Recentworksec = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const sectionTop = rect.top;
      const sectionHeight = rect.height;
      const windowHeight = window.innerHeight;

      // Start progress when the section hits 30% from the top
      const start = windowHeight * 0.3;
      // We want to finish well before the section height is exhausted
      const range = sectionHeight - windowHeight * 2;

      // Progress 0-4 for 5 cards
      const rawProgress = ((start - sectionTop) / range) * 4.5; // Scaled to ensure we reach the end
      const progress = Math.max(0, Math.min(4, rawProgress));

      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobile]);

  const services = [
    {
      id: 1,
      number: "01",
      title: "UX/UI Design",
      description:
        "Being a web design and marketing agency, we design engaging user interfaces and deliver top-notch user experience. We believe in excellence, and our work goes beyond ordinary. We strategise, envision, create and deliver visually appealing layouts.",
      points: [
        "Designs are human-centred and can blend clarity with purpose",
        "Visuals are stunning and reflect your brand’s identity",
        "Pixels are perfect for converting visitors towards a call to action"
      ],
      image: "/images/recentimg1.webp",
      stats: [
        { label: "Design Precision", value: "100%" },
        { label: "User Engagement", value: "+85%" },
      ],
    },
    {
      id: 2,
      number: "02",
      title: "Web Development",
      description:
        "Our exceptional web design and development service possesses a robust content management system that will meet your website’s demands perfectly. Our expert developers use CMS platforms like Drupal, WordPress and Webflow for designing amazing websites.",
      points: [
        "Get fast, secure and scalable solutions to grow",
        "Features are crafted to solve the real-world issues",
        "Codes that boost conversion and deliver performance"
      ],
      image: "/images/recentimg2.webp",
      stats: [
        { label: "Load Speed", value: "< 2s" },
        { label: "Security", value: "Ironclad" },
      ],
    },
    {
      id: 3,
      number: "03",
      title: "Web App Development",
      description:
        "Scale your business with our tailored web design agency near me. It doesn’t matter if you need internal tools or want SAAS, our amazing web app development solutions are just one click away. Our team of experts works tirelessly to customise to your needs.",
      points: [
        "Powerful apps designed for robust user experiences",
        "Smart functionality and steep UX design for the digital experience",
        "The app build is effortless and can grow with the audience"
      ],
      image: "/images/recentimg6.webp",
      stats: [
        { label: "Architecture", value: "Cloud" },
        { label: "Scalability", value: "Infinite" },
      ],
    },
    {
      id: 4,
      number: "04",
      title: "Content Development",
      description:
        "Your web content speaks the most authentic voice in your favour. With our creative web design agency, you can engage in the most collaborative process. Gain a deep understanding of your business and craft tailored content.",
      points: [
        "Interesting and story-driven content that catches buyers",
        "Smart SEO writing that ranks high without sounding vague",
        "Clear message that speaks your true brand image"
      ],
      image: "/images/recentimg4.webp",
      stats: [
        { label: "Visibility", value: "High" },
        { label: "Rank Improvement", value: "Top 3" },
      ],
    },
    {
      id: 5,
      number: "05",
      title: "Digital Marketing",
      description:
        "With a marketing digital agency, we help your business flourish and reach the right audience. Through search engine optimisation and paid advertising. We build brand awareness, drive organic traffic and can turn your web visitors into potential customers.",
      points: [
        "Transform clicks into customers with a data-driven strategy",
        "Campaign blends creativity with curated ROI",
        "The visibility keeps your brand alive everywhere"
      ],
      image: "/images/recentimg5.webp",
      stats: [
        { label: "ROI Growth", value: "300%" },
        { label: "Traffic Surge", value: "24/7" },
      ],
    },
  ];

  const getCardStyle = (index) => {
    const cardProgress = scrollProgress - index;
    if (cardProgress < -0.2)
      return {
        opacity: 0,
        transform:
          "perspective(2000px) translateZ(-200px) translateY(100vh) scale(0.9)",
        zIndex: index,
        pointerEvents: "none",
      };
    if (cardProgress < 0) {
      const enterProgress = (cardProgress + 0.2) / 0.2;
      return {
        opacity: enterProgress * 0.3,
        transform: `perspective(2000px) translateZ(${-200 + enterProgress * 200
          }px) translateY(${(1 - enterProgress) * 30}vh) scale(${0.9 + enterProgress * 0.1
          })`,
        zIndex: index,
        pointerEvents: "none",
      };
    }
    if (cardProgress < 0.6)
      return {
        opacity: 1,
        transform:
          "perspective(2000px) translateZ(0px) translateY(0px) scale(1)",
        zIndex: 10 + index,
        pointerEvents: "auto",
      };
    if (cardProgress < 1.1) {
      const progress = (cardProgress - 0.6) / 0.5;
      const rotateX = progress * 25;
      const translateZ = -progress * 300;
      const translateY = -progress * 50;
      const scale = 1 - progress * 0.15;
      const opacity = 1 - progress * 0.6;
      return {
        opacity,
        transform: `perspective(2000px) translateZ(${translateZ}px) translateY(${translateY}px) rotateX(${rotateX}deg) scale(${scale})`,
        zIndex: index,
        pointerEvents: "none",
      };
    }
    return {
      opacity: 0.2,
      transform:
        "perspective(2000px) translateZ(-300px) translateY(-50px) rotateX(25deg) scale(0.8)",
      zIndex: index,
      pointerEvents: "none",
    };
  };

  // Mobile View
  if (isMobile) {
    return (
      <div className="px-4 py-12">
        <div className="text-center mb-16 px-4">
          <h2 className="text-[#3D4048] text-4xl font-bold mb-4 leading-tight">
            Transform Your Business with Web Design and Development Services
          </h2>
          <p className="text-gray-500 font-bold text-lg">Our creative web design agency offers amazing services</p>
        </div>
        <div className="space-y-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-[#053b5b] rounded-[40px] p-8 text-white  shadow-2xl"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-white"></div>
                <p className="text-sm font-bold opacity-80">{service.number}</p>
              </div>
              <h5 className="text-3xl font-bold mb-4">{service.title}</h5>
              <p className="text-base font-medium mb-6 leading-relaxed opacity-90">
                {service.description}
              </p>

              <div className="w-full h-56 rounded-2xl overflow-hidden mb-6 bg-white/10">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4 mb-8">
                {service.points.map((point, idx) => (
                  <div key={idx} className="flex gap-3 items-start">
                    <Check size={18} className="shrink-0 mt-1 text-white/70" />
                    <p className="text-sm font-bold leading-snug">{point}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-6 pt-6 border-t border-white/20">
                {service.stats.map((stat, idx) => (
                  <div key={idx} className="flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-widest opacity-70 mb-1">
                      {stat.label}
                    </p>
                    <h3 className="text-2xl font-bold">{stat.value}</h3>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Desktop View
  return (
    <Container>
      <div ref={sectionRef} className="py-20 min-h-[900vh]">
        <div className="text-center max-w-5xl mx-auto mb-20 md:mb-32">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#3D4048] mb-6 leading-[1.1]">
            Transform Your Business with Web Design and Development Services <span className="text-[#053b5b]">by WebTechnality</span>
          </h2>
          <p className="text-lg md:text-xl font-bold text-gray-400">Our creative web design agency offers the following amazing services</p>
        </div>

        <div className="sticky top-0 h-screen flex items-center justify-center overflow-visible py-4 md:py-8">
          <div className="relative w-full max-w-7xl h-[92vh] mx-auto">
            {services.map((service, index) => {
              const style = getCardStyle(index);
              return (
                <div
                  key={service.id}
                  className="absolute inset-0 transition-all duration-700 ease-out"
                  style={{
                    ...style,
                    transformStyle: "preserve-3d",
                    transformOrigin: "center center",
                  }}
                >
                  <div className="h-full flex shadow-[0_50px_100px_rgba(0,0,0,0.15)] rounded-[30px] md:rounded-[40px] overflow-hidden">
                    {/* Left Side - Content Panel */}
                    <div className="w-1/2 bg-[#053b5b] p-10 lg:p-8 flex flex-col justify-between text-white relative">
                      {/* Brand Pattern Background */}
                      <div className="absolute top-0 right-0 p-8 md:p-12 opacity-5 pointer-events-none">
                        <img src="/images/Wlogimg.webp" alt="" className="w-48 h-48 md:w-64 md:h-64 object-contain invert" />
                      </div>

                      <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-4 md:mb-6">
                          <div className="w-10 h-0.5 rounded-full bg-white/30"></div>
                          <p className="text-base md:text-lg font-bold tracking-widest opacity-60">{service.number}</p>
                        </div>
                        <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight tracking-tight">
                          {service.title}
                        </h3>
                        <p className="text-base md:text-lg lg:text-xl font-medium leading-relaxed opacity-80 mb-6 md:mb-8 max-w-lg">
                          {service.description}
                        </p>

                        <div className="space-y-3 md:space-y-4">
                          {service.points.map((point, idx) => (
                            <div key={idx} className="flex gap-3 md:gap-4 items-start group">
                              <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-1 transition-colors group-hover:bg-white/20">
                                <Check size={12} className="md:size-[14px] text-white" />
                              </div>
                              <p className="text-base md:text-lg font-bold leading-snug tracking-tight text-white/90">{point}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="flex gap-8 md:gap-16 pt-6 md:pt-8 border-t border-white/10 relative z-10">
                        {service.stats.map((stat, idx) => (
                          <div key={idx}>
                            <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] opacity-50 mb-2">
                              {stat.label}
                            </p>
                            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold">{stat.value}</h3>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right Side - Image Panel */}
                    <div className="w-1/2  h-full flex items-center justify-center ">
                      <div className="relative w-full h-full rounded-r-2xl  overflow-hidden shadow-inner group">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors"></div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Recentworksec;
