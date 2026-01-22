"use client";
import Image from "next/image";
import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Container from "./Container";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ChevronRight } from "lucide-react";
import CTASection from "./CTASection";
import { caseStudies } from "@/utils/caseStudiesData";
import TechSection from "./TechSection";

const CategoryPage = ({ categoryKey, title, subtitle, description, heroImage, services }) => {

    // Filter case studies based on category (loose matching for demo purposes)
    // In a real app, you might have a strict 'category' field in caseStudies matching 'categoryKey'
    const relatedWorks = caseStudies.filter(study => {
        const catLower = study.category.toLowerCase();
        const pageCatLower = categoryKey.toLowerCase();

        if (pageCatLower.includes('design') && (catLower.includes('design') || catLower.includes('branding'))) return true;
        if (pageCatLower.includes('development') && (catLower.includes('app') || catLower.includes('web') || catLower.includes('e-commerce'))) return true;
        if (pageCatLower.includes('app') && catLower.includes('app')) return true;

        // Fallback: Show random 2 if no direct match (e.g., Marketing/AI might not have specific data yet)
        return false;
    }).slice(0, 2);

    // If no related works found, just show the latest 2
    const displayedWorks = relatedWorks.length > 0 ? relatedWorks : caseStudies.slice(0, 2);

    return (
        <main className="bg-white min-h-screen">
            <Navbar />

            {/* Hero Section - Premium Dark Theme */}
            <div className="relative w-full py-32 md:py-48 bg-[#1B1A21] overflow-hidden">
                {/* Abstract Background Gradients */}
                <div className="absolute inset-0 opacity-40">
                    <div className="absolute -top-24 -left-24 w-[500px] h-[500px] bg-[#053b5b] rounded-full blur-[100px] mix-blend-screen animate-pulse"></div>
                    <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#053b5b]/50 rounded-full blur-[120px] mix-blend-screen"></div>
                </div>

                <Container maxWidth="7xl">
                    <div className="relative z-10 max-w-4xl">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8">
                            <span className="w-2 h-2 rounded-full bg-[#4fd1c5] animate-pulse"></span>
                            <span className="text-white text-sm font-medium tracking-wide uppercase">{categoryKey} Services</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-[1.1] tracking-tight">
                            {title}
                        </h1>

                        <p className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed max-w-3xl">
                            {subtitle}
                        </p>
                    </div>
                </Container>
            </div>

            {/* Main Content & Description */}
            <section className="py-24 bg-white">
                <Container>
                    <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
                        <div className="lg:w-1/3">
                            <h2 className="text-4xl font-bold text-[#111] mb-6 leading-tight sticky top-32">
                                Why Choose Our <span className="text-[#053b5b]">{categoryKey}</span> Expertise?
                            </h2>
                        </div>
                        <div className="lg:w-2/3">
                            <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-12">
                                {description}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {['Expert Team', 'Proven Track Record', 'Custom Solutions', '24/7 Support'].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100">
                                        <CheckCircle2 className="text-[#053b5b]" size={24} />
                                        <span className="font-semibold text-gray-800">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Services Grid Section */}
            <section className="py-24 bg-[#F8FAFC]">
                <Container>
                    <div className="mb-16">
                        <h3 className="text-3xl md:text-5xl font-bold text-[#111] mb-6">Our Capabilities</h3>
                        <div className="h-1 w-24 bg-[#053b5b]"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => {
                            const slug = service.title.toLowerCase().replace(/\s+/g, '-');
                            return (
                                <Link
                                    href={`/services/${slug}`}
                                    key={index}
                                    className="group bg-white p-8 rounded-2xl border border-gray-100/80 shadow-sm hover:shadow-xl hover:border-[#053b5b]/20 transition-all duration-300 flex flex-col h-full bg-gradient-to-b from-white to-gray-50/50"
                                >
                                    <div className="flex items-start justify-between mb-6">
                                        <div className="w-16 h-16 rounded-xl bg-white border border-gray-100 shadow-sm p-3 flex items-center justify-center ">
                                            {service.image ? (
                                                <img
                                                    src={service.image}
                                                    alt={service.title}
                                                    className="w-full h-full object-contain"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-lg text-xl font-bold text-gray-400">
                                                    {service.title[0]}
                                                </div>
                                            )}
                                        </div>
                                        <ArrowUpRight className="text-gray-300 group-hover:text-[#053b5b] transition-colors" size={24} />
                                    </div>

                                    <h4 className="text-2xl font-bold text-[#111] mb-4 group-hover:text-[#053b5b] transition-colors">
                                        {service.title}
                                    </h4>

                                    <p className="text-gray-600 leading-relaxed text-sm mb-6 flex-grow">
                                        {service.description}
                                    </p>

                                    <div className="text-[#053b5b] font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                                        Explore Service <ChevronRight size={16} />
                                    </div>
                                </Link>
                            )
                        })}
                    </div>
                </Container>
            </section>

            {/* Highlights / Case Studies Section - Sticky Scroll Premium Layout */}
            <section className="py-24 bg-gray-50">
                <Container>
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
                        {/* Sticky Header Side */}
                        <div className="lg:w-1/3">
                            <div className="sticky top-32">
                                <span className="text-[#053b5b] font-bold tracking-widest uppercase text-sm mb-4 block">Selected Projects</span>
                                <h3 className="text-4xl md:text-5xl font-bold text-[#111] mb-6 leading-tight">
                                    Our Best <br /> Work
                                </h3>
                                <p className="text-gray-500 text-lg leading-relaxed mb-8">
                                    We take pride in delivering results. Here are a few selected case studies from our {categoryKey.toLowerCase()} portfolio.
                                </p>

                                <Link href="/work" className="inline-flex items-center gap-2 text-[#111] font-semibold border-b-2 border-[#111] pb-1 hover:text-[#053b5b] hover:border-[#053b5b] transition-all">
                                    View All Case Studies <ArrowUpRight size={18} />
                                </Link>
                            </div>
                        </div>

                        {/* Scrolling List Side */}
                        <div className="lg:w-2/3 flex flex-col gap-16">
                            {displayedWorks.map((work, idx) => (
                                <Link href={`/work/${work.slug}`} key={idx} className="group block">
                                    <div className="relative overflow-hidden rounded-2xl aspect-[16/10] mb-8 bg-gray-200">
                                        <div className="absolute inset-0 bg-[#053b5b]/0 group-hover:bg-[#053b5b]/10 transition-colors z-10"></div>
                                        <Image
                                            src={work.heroImage || work.cardImage}
                                            alt={work.title}
                                            fill
                                            className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                                        />
                                    </div>

                                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                                        <div>
                                            <div className="flex items-center gap-3 mb-3">
                                                <span className="text-sm font-medium text-[#053b5b]">{work.category}</span>
                                                <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                                                <span className="text-sm text-gray-400">{work.year || "2024"}</span>
                                            </div>
                                            <h4 className="text-3xl font-bold text-[#111] mb-3 group-hover:text-[#053b5b] transition-colors">{work.title}</h4>
                                            <p className="text-gray-500 max-w-lg">{work.description}</p>
                                        </div>

                                        <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center shrink-0 group-hover:bg-[#111] group-hover:text-white group-hover:border-[#111] transition-all">
                                            <ArrowUpRight size={20} />
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>

            <TechSection />

            {/* CTA Section using the component */}
            <CTASection />

            <Footer />
        </main>
    );
};

export default CategoryPage;
