"use client";
import Image from "next/image";
import React, { useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Container from "../../components/Container";
import { caseStudies } from "@/utils/caseStudiesData";
import { ArrowLeft, ArrowRight, ArrowUpRight, Star, Zap, Layout } from "lucide-react";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export default function CaseStudyPage() {
    const params = useParams();
    const { slug } = params;

    const project = caseStudies.find((p) => p.slug === slug);

    // Determine next project - special case for neon-future
    let nextProject;
    if (slug === "neon-future") {
        // Show Ripp Current instead of Celebration Share
        nextProject = caseStudies.find((p) => p.slug === "ripp-current");
    } else {
        const nextProjectIndex = (caseStudies.findIndex((p) => p.slug === slug) + 1) % caseStudies.length;
        nextProject = caseStudies[nextProjectIndex];
    }

    const containerRef = useRef(null);

    useEffect(() => {
        if (!project) return;

        const ctx = gsap.context(() => {
            // Hero Entrance
            const tl = gsap.timeline();

            tl.fromTo(".hero-title-char",
                { y: 100, opacity: 0, rotateX: -45 },
                { y: 0, opacity: 1, rotateX: 0, duration: 1.2, stagger: 0.05, ease: "power4.out" }
            )
                .fromTo(".hero-meta",
                    { y: 20, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" },
                    "-=0.5"
                );

            // Parallax Images
            gsap.utils.toArray(".parallax-img").forEach((el) => {
                gsap.to(el, {
                    yPercent: 15,
                    ease: "none",
                    scrollTrigger: {
                        trigger: el.parentElement,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true,
                    },
                });
            });

            // Text Reveals
            gsap.utils.toArray(".reveal-text").forEach((el) => {
                gsap.fromTo(el,
                    { y: 50, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 85%",
                        },
                    }
                );
            });

            // Horizontal Scroll for Process
            if (window.innerWidth > 1024) {
                const processSection = document.querySelector(".process-section");
                const processTrack = document.querySelector(".process-track");

                if (processSection && processTrack) {
                    gsap.to(processTrack, {
                        x: () => -(processTrack.scrollWidth - window.innerWidth + 100),
                        ease: "none",
                        scrollTrigger: {
                            trigger: processSection,
                            start: "top top",
                            end: "+=200%",
                            pin: true,
                            scrub: 1,
                        },
                    });
                }
            }

            // Highlights Cards Parallax
            gsap.utils.toArray(".highlight-card").forEach((card, i) => {
                gsap.from(card, {
                    y: 100,
                    opacity: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: card,
                        start: "top 90%",
                        end: "top 60%",
                        scrub: 1,
                    },
                });
            });

        }, containerRef);

        return () => ctx.revert();
    }, [project]);

    if (!project) return null;

    // Split title for animation
    const titleChars = project.title.split("").map((char, i) => (
        <span key={i} className="hero-title-char inline-block whitespace-pre">{char}</span>
    ));

    return (
        <div ref={containerRef} className="bg-[#050505] min-h-screen text-white selection:bg-[#053b5b] selection:text-white">
            <Navbar />

            {/* Hero Section - Full Screen Immersive */}
            <section className="relative h-screen w-full overflow-hidden flex flex-col justify-end pb-20">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/20 to-black/40 z-10"></div>
                    <Image
                        src={project.heroImage}
                        alt="Hero"
                        fill
                        className="object-cover object-top scale-105"
                        priority
                    />
                </div>

                <Container className="relative z-20">
                    <div className="mb-8 hero-meta">
                        <Link href="/work" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors uppercase tracking-widest text-xs font-bold backdrop-blur-md bg-white/10 px-4 py-2 rounded-full">
                            <ArrowLeft size={14} /> Back to Work
                        </Link>
                    </div>

                    <h1 className="text-[10vw] md:text-[12vw] leading-[0.85] font-bold tracking-tighter mb-12 mix-blend-overlay opacity-90">
                        {titleChars}
                    </h1>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end hero-meta border-t border-white/20 pt-8">
                        <div className="md:col-span-6">
                            <p className="text-xl md:text-3xl font-light text-white leading-tight">
                                {project.description}
                            </p>
                        </div>
                        <div className="md:col-span-6 flex flex-wrap gap-12 md:justify-end text-sm font-mono text-white/80 uppercase tracking-wider">
                            <div>
                                <span className="block text-white/40 mb-2 text-xs">Client</span>
                                {project.client}
                            </div>
                            <div>
                                <span className="block text-white/40 mb-2 text-xs">Role</span>
                                {project.role}
                            </div>
                            <div>
                                <span className="block text-white/40 mb-2 text-xs">Year</span>
                                {project.year}
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* The Story - Magazine Layout */}
            <section className="py-32 bg-white text-black">
                <Container>
                    <div className="flex flex-col lg:flex-row gap-20">
                        {/* Sticky Title */}
                        <div className="lg:w-1/3">
                            <div className="sticky top-32 reveal-text">
                                <span className="text-[#053b5b] font-mono text-sm uppercase tracking-widest mb-4 block">The Narrative</span>
                                <h2 className="text-5xl md:text-7xl font-bold leading-none tracking-tight mb-8">
                                    Crafting<br />the Future
                                </h2>
                                <div className="w-20 h-1 bg-black mb-8"></div>
                                <p className="text-lg text-gray-500 max-w-xs">
                                    A deep dive into how we transformed {project.client}'s digital presence.
                                </p>
                            </div>
                        </div>

                        {/* Narrative Content */}
                        <div className="lg:w-2/3 flex flex-col gap-24">
                            <div className="reveal-text">
                                <h3 className="text-3xl font-bold mb-6">The Challenge</h3>
                                <p className="text-xl md:text-2xl leading-relaxed text-gray-800 font-serif">
                                    {project.challenge}
                                </p>
                            </div>

                            <div className="w-full h-[70vh] relative overflow-hidden rounded-sm reveal-text">
                                <Image
                                    src={project.gallery[0] || project.heroImage}
                                    fill
                                    className="parallax-img object-contain"
                                    alt="Story Image"
                                />
                            </div>

                            <div className="reveal-text">
                                <h3 className="text-3xl font-bold mb-6">The Solution</h3>
                                <p className="text-xl md:text-2xl leading-relaxed text-gray-800 font-serif">
                                    {project.solution}
                                </p>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Immersive Visuals - Vertical Stack */}
            <section className="py-32 bg-[#050505]">
                <Container>
                    <div className="mb-20 text-center reveal-text">
                        <h2 className="text-4xl md:text-6xl font-bold text-white">Visual Immersion</h2>
                    </div>

                    <div className="flex flex-col gap-32">
                        {project.gallery.slice(1, 4).map((img, idx) => (
                            <div key={idx} className="group relative w-full h-[120vh] overflow-hidden  rounded-sm reveal-text">
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                                <Image
                                    src={img}
                                    fill
                                    className="parallax-img object-cover "
                                    alt={`Visual ${idx + 1}`}
                                />
                                <div className="absolute bottom-8 left-8 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <span className="text-white/80 font-mono text-sm uppercase tracking-widest bg-black/50 backdrop-blur-md px-4 py-2 rounded-full">
                                        Exhibit 0{idx + 1}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Project Highlights (Replaces Design System) */}
            <section className="py-32 bg-[#111] text-white overflow-hidden">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="reveal-text">
                            <span className="text-[#053b5b] font-mono text-sm uppercase tracking-widest mb-4 block">Impact & Highlights</span>
                            <h2 className="text-5xl md:text-7xl font-bold mb-12">Key<br />Takeaways</h2>

                            <div className="space-y-12">
                                {project.results.map((res, idx) => (
                                    <div key={idx} className="border-b border-white/10 pb-8">
                                        <div className="flex items-baseline gap-4 mb-2">
                                            <span className="text-4xl md:text-6xl font-bold text-white">{res.split(" ")[0]}</span>
                                            <span className="text-xl text-[#053b5b]">{res.split(" ").slice(1, 2)}</span>
                                        </div>
                                        <p className="text-white/50 uppercase tracking-widest text-sm">{res.split(" ").slice(2).join(" ")}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative h-[800px] w-full hidden lg:block">
                            {/* Floating Cards */}
                            <div className="highlight-card absolute top-0 right-0 w-80 bg-[#1A1A1A] p-8 rounded-3xl border border-white/10 z-30 transform rotate-6 hover:rotate-0 transition-transform duration-500">
                                <Zap className="text-[#053b5b] mb-6" size={40} />
                                <h3 className="text-2xl mb-4">Performance</h3>
                                <p className="text-white/60">Optimized for speed with sub-second load times and 60fps animations.</p>
                            </div>

                            <div className="highlight-card absolute top-40 right-40 w-80 bg-[#1A1A1A] p-8 rounded-3xl border border-white/10 z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                                <Layout className="text-[#053b5b] mb-6" size={40} />
                                <h3 className="text-2xl mb-4">Responsive</h3>
                                <p className="text-white/60">Fluid layouts that adapt seamlessly to any device or screen size.</p>
                            </div>

                            <div className="highlight-card absolute top-80 right-10 w-80 bg-[#1A1A1A] p-8 rounded-3xl border border-white/10 z-10 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                                <Star className="text-[#053b5b] mb-6" size={40} />
                                <h3 className="text-2xl mb-4">Award Winning</h3>
                                <p className="text-white/60">Recognized by industry leaders for design excellence and innovation.</p>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Horizontal Process Scroll */}
            {project.process && (
                <section className="process-section py-24 bg-white text-black overflow-hidden relative">
                    <Container>
                        <div className="mb-20">
                            <h2 className="text-6xl md:text-8xl font-bold tracking-tighter">The Process</h2>
                        </div>
                    </Container>
                    <div className="process-track flex gap-8 px-4 md:px-[10vw] w-max">
                        {project.process.map((step, idx) => (
                            <div key={idx} className="w-[80vw] md:w-[30vw] flex flex-col justify-between border-l border-black/20 pl-8 py-4">
                                <span className="text-8xl font-bold text-black/10 block mb-8">0{idx + 1}</span>
                                <div>
                                    <h3 className="text-3xl font-bold mb-4">{step.title}</h3>
                                    <p className="text-lg text-black/60 leading-relaxed">{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Testimonial */}
            {project.testimonial && (
                <section className="py-32 md:py-48 flex items-center justify-center text-center relative overflow-hidden bg-[#050505]">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#053b5b]/5 to-transparent"></div>
                    <Container className="relative z-10">
                        <div className="max-w-4xl mx-auto reveal-text">
                            <p className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-12 text-white">
                                "{project.testimonial.quote}"
                            </p>
                            <div className="inline-flex flex-col items-center">
                                <span className="text-lg font-bold text-white">{project.testimonial.author}</span>
                                <span className="text-sm text-white/50 uppercase tracking-widest mt-2">{project.client}</span>
                            </div>
                        </div>
                    </Container>
                </section>
            )}

            {/* Next Project */}
            {/* <section className="h-screen relative flex items-center justify-center overflow-hidden group cursor-pointer">
                <Link href={`/work/${nextProject.slug}`} className="absolute inset-0 z-30"></Link>

                <div className="absolute inset-0 z-10 bg-black/60 group-hover:bg-black/40 transition-colors duration-700"></div>
                <img
                    src={nextProject.heroImage}
                    className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-[1.5s] ease-out z-0"
                    alt="Next Project"
                />

                <div className="relative z-20 text-center mix-blend-difference">
                    <p className="text-white text-sm md:text-base font-mono uppercase tracking-[0.5em] mb-8 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                        Next Case Study
                    </p>
                    <h2 className="text-[10vw] leading-none font-bold text-white tracking-tighter group-hover:scale-105 transition-transform duration-700">
                        {nextProject.title}
                    </h2>
                    <div className="mt-12 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 transform translate-y-4 group-hover:translate-y-0">
                        <span className="inline-flex items-center gap-4 text-xl font-bold text-white border-b border-white pb-2">
                            View Project <ArrowUpRight />
                        </span>
                    </div>
                </div>
            </section> */}

            <Footer />
        </div>
    );
}
