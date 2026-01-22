
"use client";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { useParams, notFound } from "next/navigation";
import { innerServicesData } from "@/utils/innerServicesData";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import CTASection from "../../components/CTASection";
import Container from "../../components/Container";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, CheckCircle2, Plus, Minus, ArrowRight } from "lucide-react";
import Link from "next/link";
import UiuxRecentWork from "@/app/components/UiUXrecentWork";
import WebdesignRecentwork from "@/app/components/WebdesignRecentwork";
import LogoDesignRecentwork from "@/app/components/LogoDesignRecentwork";
import LogoDesignRecent from "@/utils/logodesignrecent"
import BrandDesignRecent from "@/utils/branddesignrecent"

gsap.registerPlugin(ScrollTrigger);

export default function ServiceInnerPage() {
    const { slug } = useParams();
    const service = innerServicesData[slug];
    const heroRef = useRef(null);
    const processSectionRef = useRef(null);
    const processLineRef = useRef(null);
    const processItemsRef = useRef([]);
    const [activeAccordion, setActiveAccordion] = useState(0);

    if (!service) {
        return notFound();
    }

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Hero Parallax
            gsap.to(".hero-bg", {
                y: "30%",
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1,
                },
            });

            // Text Reveal
            gsap.fromTo(
                ".hero-text",
                { y: 100, opacity: 0 },
                { y: 0, opacity: 1, duration: 1.2, stagger: 0.1, ease: "power4.out" }
            );

            // Section Reveals
            gsap.utils.toArray(".reveal-section").forEach((section) => {
                gsap.fromTo(
                    section,
                    { y: 50, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: section,
                            start: "top 80%",
                        },
                    }
                );
            });

            // Process Timeline Animations
            if (processLineRef.current && processSectionRef.current) {
                gsap.fromTo(
                    processLineRef.current,
                    { scaleY: 0, transformOrigin: "top center" },
                    {
                        scaleY: 1,
                        duration: 1.5,
                        ease: "power3.inOut",
                        scrollTrigger: {
                            trigger: processSectionRef.current,
                            start: "top 60%",
                            end: "bottom 80%",
                            scrub: 1,
                        },
                    }
                );
            }

            processItemsRef.current.forEach((el, index) => {
                if (!el) return;
                const direction = index % 2 === 0 ? -100 : 100;
                gsap.fromTo(
                    el,
                    { x: direction, opacity: 0, filter: "blur(10px)" },
                    {
                        x: 0,
                        opacity: 1,
                        filter: "blur(0px)",
                        duration: 1,
                        ease: "power4.out",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 80%",
                        },
                    }
                );
            });
        });

        return () => ctx.revert();
    }, [slug]);

    console.log("slug====", slug)

    return (
        <main className=" min-h-screen">
            <Navbar />

            {/* --- HERO SECTION --- */}
            <section ref={heroRef} className="relative h-[60vh] sm:h-[70vh] md:h-[80vh] flex items-center justify-center overflow-hidden">
                <div className="hero-bg absolute inset-0 z-0">
                    <Image
                        src={service.heroImage}
                        alt={service.title}
                        fill
                        className="object-cover opacity-90"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/40"></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#FDFCFF]"></div>
                </div>

                <Container>

                    <div className="relative z-10 text-center text-white max-w-7xl mx-auto px-4 sm:px-6">
                        <Link href="/services" className="hero-text inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 sm:mb-8 transition-colors backdrop-blur-md bg-white/10 px-3 sm:px-4 py-2 rounded-full border border-white/20 text-sm sm:text-base">
                            <ArrowLeft size={16} className="flex-shrink-0" />
                            <span className="whitespace-nowrap">Back to Services</span>
                        </Link>

                        <h1 className="hero-text font-bold mb-4 sm:mb-6
                         text-3xl
                         sm:text-4xl
                         md:text-5xl
                         lg:text-6xl
                         xl:text-7xl leading-tight tracking-tight">
                            {service.title}
                        </h1>

                        <p className="hero-text text-base sm:text-lg md:text-xl lg:text-1xl text-white/90 max-w-3xl mx-auto leading-relaxed font-light px-4">
                            {service.subtitle}
                        </p>
                    </div>
                </Container>
            </section>

            {/* --- OVERVIEW SECTION --- */}
            <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#EAEAF3]">
                <Container>
                    <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 md:gap-16 lg:gap-20 items-center px-4 sm:px-6">

                        {/* LEFT IMAGE */}
                        <div className="relative   flex justify-center order-2 md:order-1">

                            {/* Image  */}
                            <div className="relative  top-4 sm:top-5 md:top-6 lg:top-7 w-[240px] h-[240px]  sm:w-[300px] sm:h-[290px] md:w-[380px] md:h-[320px] lg:w-[500px] lg:h-[360px]   flex items-center justify-center">
                                <Image
                                    src={service.recentWorkImages}
                                    alt="Overview"
                                    fill
                                    className="object-contain scale-125"
                                />
                            </div>
                        </div>

                        {/* RIGHT CONTENT */}
                        <div className="order-1 md:order-2">
                            <span className="text-[#053b5b] font-bold tracking-widest uppercase text-xs sm:text-sm mb-3 sm:mb-4 block">
                                Overview
                            </span>

                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#111] mb-4 sm:mb-6 md:mb-8 leading-tight">
                                {service.overviewHeading}
                            </h2>

                            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                                {service.longDescription || service.description}
                            </p>
                            <div className="mt-4">
                                {Object.keys(service).some(key => /longDesc[_]?li/i.test(key)) && (
                                    <ul className="mt-4 space-y-2 list-disc list-inside block text-gray-600">
                                        {Object.keys(service)

                                            .filter(key => /longDesc[_]?li/i.test(key)) // match longDesc_li, longDescLi, longdescli etc.
                                            .sort() // optional: ensure order like longDesc_li1, longDesc_li2
                                            .map(key => (
                                                <li key={key}>{service[key]}</li>
                                            ))}
                                    </ul>
                                )}
                            </div>
                        </div>

                    </div>
                </Container>
            </section>


            {/* --- SERVICE BREAKDOWN --- */}
            {service.serviceBreakdown && (
                <section className="reveal-section py-20 sm:py-28 relative overflow-hidden">
                    <Container>
                        <div className="relative z-10">
                            {/* Section Header */}
                            <div className="text-center mb-16 sm:mb-20 px-4">
                                <span className="text-[#053b5b] font-bold tracking-widest uppercase text-xs sm:text-sm mb-4 inline-block px-4 py-1.5 bg-[#053b5b]/5 rounded-full">
                                    What's Included
                                </span>
                                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#111] mb-4 sm:mb-6 md:mb-8 leading-tight">
                                    {service.includeHeading}
                                </h2>
                                <p className="text-gray-500 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
                                    {service.inculdeDescription}
                                </p>
                            </div>

                            {/* Cards Grid */}


                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 px-4 sm:px-6">
                                {service.serviceBreakdown.map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="group relative bg-white p-8 sm:p-10 rounded-3xl border border-gray-100 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-15px_rgba(5,59,91,0.1)] transition-all duration-500 hover:-translate-y-1 overflow-hidden"
                                    >
                                        {/* Hover Gradient Border Effect */}
                                        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#053b5b] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                        <div className="flex gap-6 sm:gap-8 items-start relative z-10">
                                            {/* Number Badge */}
                                            <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#F5F5FA] group-hover:bg-[#053b5b] transition-colors duration-500 flex items-center justify-center text-[#053b5b] group-hover:text-white font-bold text-xl font-mono border border-gray-200 group-hover:border-[#053b5b]">
                                                0{idx + 1}
                                            </div>

                                            {/* Content */}
                                            <div>
                                                <h3 className="text-xl sm:text-2xl font-bold mb-3 text-[#111] group-hover:text-[#053b5b] transition-colors duration-300">
                                                    {item.title}
                                                </h3>
                                                <p className="text-sm sm:text-base text-gray-500 leading-relaxed group-hover:text-gray-600 transition-colors duration-300">
                                                    {item.desc}
                                                </p>

                                                {/* <ul className="mt-4 space-y-2 list-disc list-inside block text-gray-600">
                                                    {Object.keys(item).filter((key) => key.startsWith("descli"))
                                                        .map((key) => (
                                                            <li key={key}>{item[key]}</li>
                                                        ))}
                                                </ul> */}
                                                {Object.keys(item).some(key => /desc[_]?li/i.test(key)) && (
                                                    <ul className="mt-4 space-y-2 list-disc list-inside block text-gray-600">
                                                        {Object.keys(item)
                                                            .filter(key => /desc[_]?li/i.test(key)) // match desc_li, descLi, descli etc.
                                                            .sort() // optional: ensure order like desc_li1, desc_li2
                                                            .map(key => (
                                                                <li key={key}>{item[key]}</li>
                                                            ))}
                                                    </ul>
                                                )}
                                            </div>
                                        </div>

                                        {/* Decorative Corner Icon */}
                                        <div className="absolute -bottom-6 -right-6 text-gray-50 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:rotate-12 transform scale-150">
                                            <svg width="120" height="120" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeOpacity="0.1" />
                                            </svg>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Container>
                </section>
            )}


            {/* --- BENEFITS SECTION --- */}
            <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#EAEAF3]">
                <Container>

                    {/* Heading */}
                    <div className="text-center mb-10 sm:mb-12 md:mb-16 px-4 sm:px-6">
                        <span className="text-[#053b5b] font-bold tracking-widest uppercase text-xs sm:text-sm mb-2 sm:mb-3 block">
                            Benefits
                        </span>

                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#111] mb-3 sm:mb-4">
                            {service.benefitsHeading}
                        </h2>

                        <p className="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto">
                            {service.benefitsPara}
                        </p>
                    </div>

                    {/* Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 px-4 sm:px-6">
                        {(service.benefits || service.features).slice(0, 4).map((benefit, index) => (
                            <div
                                key={index}
                                className="bg-white p-5 sm:p-6 rounded-2xl border border-gray-200
                                 hover:border-[#053b5b]/40 hover:shadow-lg
                                 transition-all duration-300
                                 flex flex-col h-full" >

                                {/* Icon */}
                                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-[#053b5b]/10 rounded-xl
                          flex items-center justify-center
                          text-[#053b5b] mb-3 sm:mb-4 flex-shrink-0">
                                    <CheckCircle2 size={20} className="sm:w-[22px] sm:h-[22px]" />
                                </div>

                                {/* CONTENT WRAPPER */}
                                <div className="flex flex-col flex-1 justify-between">

                                    {/* FIXED HEIGHT HEADING */}
                                    <h4 className="text-base sm:text-lg font-bold text-[#111] leading-snug
                           min-h-[56px] sm:min-h-[64px] mb-3 sm:mb-4">
                                        {benefit.title}
                                    </h4>

                                    {/* DESCRIPTION */}
                                    <p className="text-gray-500 text-sm leading-relaxed">
                                        {benefit.desc}
                                    </p>

                                    <ul>
                                        {Object.keys(benefit)
                                            .filter((key) => key.startsWith("desc_li"))
                                            .map((key) => (
                                                <li key={key} className="text-sm text-gray-600 leading-relaxed list-disc list-inside mt-2">
                                                    {benefit[key]}
                                                </li>
                                            ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>

                </Container>
            </section>




            {slug === "ui-ux-design" && <UiuxRecentWork />}
            {slug === "web-design" && <WebdesignRecentwork />}
            {slug === "brand-design" && <LogoDesignRecentwork items={BrandDesignRecent} />}
            {slug === "logo-design" && <LogoDesignRecentwork items={LogoDesignRecent} />}

            {/* --- WHY CHOOSE US --- */}
            {service.whyChooseUs && (
                <section className="reveal-section py-20 ">
                    <Container>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center px-4 sm:px-6">
                            {/* Left Content */}
                            <div className="order-2 lg:order-1">
                                <span className="text-[#053b5b] font-bold tracking-widest uppercase text-xs mb-4 block">
                                    Why Choose Us?
                                </span>
                                <h2 className="text-3xl md:text-4xl font-bold text-[#111] mb-10 leading-tight">
                                    {service.whyChooseUsHeading}
                                </h2>
                                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                                    {service.whyChooseUsPara}
                                </p>
                                <div className="grid gap-8">
                                    {service.whyChooseUs.map((reason, idx) => (
                                        <div key={idx} className="flex gap-5 items-start">
                                            <div className="w-10 h-10 rounded-full bg-[#F5F5FA] flex items-center justify-center flex-shrink-0 border border-gray-100">
                                                <span className="text-[#053b5b] font-bold text-sm">0{idx + 1}</span>
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-bold text-[#111] mb-2">{reason.title}</h3>
                                                <p className="text-gray-500 text-sm leading-relaxed">{reason.desc}</p>
                                                <ul className="mt-4 space-y-2 list-disc list-inside block text-gray-600">
                                                    {Object.keys(reason)
                                                        .filter((key) => key.startsWith("desc_li"))
                                                        .map((key) => (
                                                            <li key={key}>{reason[key]}</li>
                                                        ))}
                                                </ul>

                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Right Image */}
                            <div className="order-1 lg:order-2 relative">
                                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-[#053b5b]/10">
                                    <Image
                                        src="/images/why_us_feature.jpg"
                                        alt="Why Choose Technality"
                                        fill
                                        className="object-cover"
                                    />
                                    {/* Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-tr from-[#053b5b]/20 to-transparent mix-blend-multiply"></div>
                                </div>
                                {/* Decorative Pattern */}
                                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                            </div>
                        </div>
                    </Container>
                </section>
            )}

            {/* --- PROCESS TIMELINE --- */}
            <section ref={processSectionRef} className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#EAEAF3] overflow-hidden">
                <Container>
                    <div className="text-center mb-12 sm:mb-16 md:mb-20 px-4 sm:px-6">
                        <span className="text-[#053b5b] font-bold tracking-widest uppercase text-xs sm:text-sm">Workflow</span>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#111] mt-2 mb-4 sm:mb-6">

                            {service.workFlowHeading}
                        </h2>
                        <p className="text-gray-500 max-w-2xl mx-auto text-base sm:text-lg">
                            {service.workFlowPara}
                        </p>
                    </div>

                    <div className="relative px-4 sm:px-6">
                        {/* Central Line */}
                        <div
                            ref={processLineRef}
                            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-[#053b5b] to-transparent transform md:-translate-x-1/2 rounded-full"
                        ></div>

                        <div className="space-y-16 sm:space-y-20 md:space-y-24">
                            {service.process.map((step, index) => (
                                <div
                                    key={index}
                                    className={`flex flex-col md:flex-row items-start md:items-center relative ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                        }`}
                                >
                                    {/* Timeline Dot */}
                                    <div className="absolute left-4 md:left-1/2 w-5 h-5 sm:w-6 sm:h-6 bg-[#111] border-2 sm:border-4 border-[#053b5b] rounded-full transform -translate-x-1/2 z-10 shadow-[0_0_20px_rgba(120,96,191,0.5)]"></div>

                                    {/* Spacer */}
                                    <div className="hidden md:block w-1/2"></div>

                                    {/* Content Card */}
                                    <div
                                        ref={(el) => (processItemsRef.current[index] = el)}
                                        className={`w-full md:w-1/2 pl-10 sm:pl-12 md:pl-0 ${index % 2 === 0 ? "md:pr-12 lg:pr-16 xl:pr-20 md:text-right" : "md:pl-12 lg:pl-16 xl:pl-20 md:text-left"
                                            }`}
                                    >
                                        <div className="relative group">
                                            <div className="absolute inset-0 bg-white/40 backdrop-blur-xl rounded-2xl transform rotate-1 group-hover:rotate-2 transition-transform duration-300"></div>
                                            <div className="relative bg-white p-5 sm:p-6 md:p-7 lg:p-8 rounded-2xl shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                                                <span className={`text-3xl sm:text-4xl md:text-5xl font-bold text-[#EAEAF3] absolute top-3 sm:top-4 select-none z-0 ${index % 2 === 0 ? "left-3 sm:left-4" : "right-3 sm:right-4"}`}>
                                                    {step.step}
                                                </span>
                                                <div className="relative z-10">
                                                    <span className="inline-block px-2.5 sm:px-3 py-1 bg-[#F3F0FF] text-[#053b5b] text-xs font-bold rounded-full mb-2 sm:mb-3">
                                                        STEP {step.step}
                                                    </span>
                                                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#111] mb-2 sm:mb-3">{step.title}</h3>
                                                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{step.desc}</p>
                                                    <ul>
                                                        {Object.keys(step)
                                                            .filter((key) => key.startsWith("desc_li"))
                                                            .map((key) => (
                                                                <li key={key} className="text-sm text-gray-600 leading-relaxed list-disc list-inside mt-2">
                                                                    {step[key]}
                                                                </li>
                                                            ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>

            {/* --- TOOLS SECTION --- */}
            {service.tools && service.tools.length > 0 && (
                <section className="reveal-section py-16 sm:py-20 md:py-24 lg:py-32 bg-[#050505] text-white overflow-hidden relative">
                    {/* Background Glows */}
                    <div className="absolute top-0 left-1/4 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 bg-[#053b5b]/20 rounded-full blur-[128px] pointer-events-none"></div>
                    <div className="absolute bottom-0 right-1/4 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 bg-[#6958CC]/10 rounded-full blur-[128px] pointer-events-none"></div>

                    <Container>
                        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 sm:gap-12 md:gap-16 lg:gap-24 px-4 sm:px-6">
                            {/* Text Content */}
                            <div className="lg:w-2/3 relative z-10 text-center lg:text-left">
                                <span className="inline-block px-2.5 sm:px-3 py-1 bg-[#053b5b] text-xs font-bold rounded-full mb-4 sm:mb-6 backdrop-blur-md">
                                    POWERFUL TECH STACK
                                </span>
                                <h2 className="text-2xl sm:text-2xl md:text-2xl lg:text-3xl xl:text-4xl font-bold mb-4 sm:mb-6 leading-tight">
                                    {service.toolsHeading}
                                    {/* Your Brand, Your Convas  <br />
                                    <span className="text-transparent bg-clip-text bg-[#053b5b]">
                                        Our Logo Design Agency
                                    </span> */}
                                </h2>
                                <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
                                    {service.toolsPara}
                                </p>

                                {/* Decorative Line */}
                                <div className="h-1 w-20 sm:w-24 bg-gradient-to-r from-[#053b5b] to-transparent rounded-full mx-auto lg:mx-0"></div>
                            </div>

                            {/* Tools Grid */}
                            <div className="lg:w-2/3 w-full">
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
                                    {service.tools.map((tool, idx) => (
                                        <div
                                            key={idx}
                                            className="tool-item group relative bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 flex flex-col items-center justify-center gap-3 sm:gap-4 hover:bg-white/10 hover:border-[#053b5b]/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(120,96,191,0.3)]"
                                        >
                                            <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-white/10 to-transparent rounded-lg sm:rounded-xl flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform duration-500">
                                                <Image
                                                    src={tool.logo}
                                                    alt={tool.name}
                                                    width={32}
                                                    height={32}
                                                    className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 object-contain filter group-hover:brightness-100 group-hover:invert-0 transition-all duration-500"
                                                />
                                            </div>
                                            <span className="text-xs sm:text-sm font-medium text-gray-400 group-hover:text-white transition-colors duration-300 text-center">
                                                {tool.name}
                                            </span>

                                            {/* Hover Glow */}
                                            <div className="absolute inset-0 bg-gradient-to-br from-[#053b5b]/20 to-transparent opacity-0 group-hover:opacity-100 rounded-xl sm:rounded-2xl transition-opacity duration-500 pointer-events-none"></div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </Container>
                </section>
            )}

            {/* --- INDUSTRIES --- */}

            {service.industries && (
                <section className="reveal-section py-16 mx-auto sm:py-24 bg-[#F5F5FA]">
                    <Container>
                        <div className="text-center mb-12 px-4">
                            <span className="text-[#053b5b] font-bold tracking-widest uppercase text-xs sm:text-sm mb-3 block">
                                Expertise
                            </span>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#111] mb-6">
                                {service.industriesHeading}
                            </h2>
                            <p className="text-gray-500 max-w-2xl mx-auto text-base sm:text-lg">
                                {service.industriesPara}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 mx-auto md:grid-cols-3 lg:grid-cols-4 gap-4 px-4 sm:px-6">
                            {service.industries.map((ind, idx) => (
                                <div
                                    key={idx}
                                    className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                                >
                                    <h4 className="font-bold text-[#053b5b] mb-2 text-base">
                                        {ind.name}
                                    </h4>

                                    {ind.desc && (
                                        <p className="text-xs text-gray-500 leading-snug mb-2">
                                            {ind.desc}
                                        </p>
                                    )}

                                    {Object.keys(ind).some((key) => key.startsWith("desc_li")) && (
                                        <ul className="list-disc mt-3 list-inside text-left mt-2 space-y-1 text-xs text-gray-500 leading-snug">
                                            {Object.keys(ind)
                                                .filter((key) => key.startsWith("desc_li"))
                                                .map((key) => (
                                                    <li key={key}>{ind[key]}</li>
                                                ))}
                                        </ul>
                                    )}
                                </div>
                            ))}
                        </div>
                    </Container>
                </section>
            )}


            {/* --- FAQ SECTION --- */}
            {service.faq && service.faq.length > 0 && (
                <section className="reveal-section py-12 sm:py-16 md:py-20 lg:py-24">
                    <Container>
                        <div className="max-w-3xl mx-auto px-4 sm:px-6">
                            <div className="text-center mb-10 sm:mb-12 md:mb-16">
                                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#111]">{service.faqHeading}</h2>
                            </div>

                            <div className="space-y-3 sm:space-y-4">
                                {service.faq.map((item, index) => (
                                    <div key={index} className="border border-gray-200 rounded-xl sm:rounded-2xl overflow-hidden">
                                        <button
                                            onClick={() => setActiveAccordion(activeAccordion === index ? null : index)}
                                            className="w-full flex items-center justify-between p-4 sm:p-5 md:p-6 bg-white hover:bg-gray-50 transition-colors text-left gap-3 sm:gap-4"
                                        >
                                            <span className="font-bold text-base sm:text-lg text-[#111] pr-2">{item.question}</span>
                                            {activeAccordion === index ?
                                                <Minus className="text-[#053b5b] flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6" /> :
                                                <Plus className="text-gray-400 flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6" />
                                            }
                                        </button>
                                        <div className={`overflow-hidden transition-all duration-300 ${activeAccordion === index ? "max-h-48 sm:max-h-60" : "max-h-0"}`}>
                                            <div className="p-4 sm:p-5 md:p-6 pt-0 text-sm sm:text-base text-gray-500 leading-relaxed bg-white">
                                                {item.answer}
                                                {/* <ul className="mt-4 space-y-2 list-disc list-inside block text-gray-600">
                                                    {Object.keys(item)
                                                        .filter((key) => key.startsWith("answerli"))
                                                        .map((key) => (
                                                            <li key={key}>{item[key]}</li>
                                                        ))}
                                                </ul>
                                                
                                                <ul className="mt-4 space-y-2 list-disc list-inside block text-gray-600">
                                                    {Object.keys(item)
                                                        .filter((key) => key.startsWith("answer_li"))
                                                        .map((key) => (
                                                            <li key={key}>{item[key]}</li>
                                                        ))}
                                                </ul> */}

                                                {/* Single unified <ul> to handle both answerli / answer_li / answerLi */}
                                                {Object.keys(item).some((key) => /answer[_]?li/i.test(key)) && (
                                                    <ul className="mt-4 space-y-2 list-disc list-inside block text-gray-600">
                                                        {Object.keys(item)
                                                            .filter((key) => /answer[_]?li/i.test(key))
                                                            .sort()
                                                            .map((key) => (
                                                                <li key={key}>{item[key]}</li>
                                                            ))}
                                                    </ul>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Container>
                </section>
            )}

            {/* --- CTA SECTION --- */}

            <div className="reveal-section">
                <CTASection slug={slug} />
            </div>

            <Footer />
        </main>
    );
}