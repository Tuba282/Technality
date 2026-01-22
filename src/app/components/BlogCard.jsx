
"use client";
import React, { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { gsap } from "gsap";
import { ArrowRight } from "lucide-react";

const BlogCard = ({ blog }) => {
    const router = useRouter();
    const cardRef = useRef(null);
    const imgRef = useRef(null);

    useEffect(() => {
        const card = cardRef.current;
        const img = imgRef.current;

        if (!card || !img) return;

        const hoverIn = () => {
            gsap.to(img, { scale: 1.1, duration: 0.6, ease: "power2.out" });
            gsap.to(card, { y: -10, boxShadow: "0 20px 40px rgba(0,0,0,0.1)", duration: 0.4 });
        };

        const hoverOut = () => {
            gsap.to(img, { scale: 1, duration: 0.6, ease: "power2.out" });
            gsap.to(card, { y: 0, boxShadow: "0 4px 6px rgba(0,0,0,0.05)", duration: 0.4 });
        };

        card.addEventListener("mouseenter", hoverIn);
        card.addEventListener("mouseleave", hoverOut);

        return () => {
            card.removeEventListener("mouseenter", hoverIn);
            card.removeEventListener("mouseleave", hoverOut);
        };
    }, []);

    return (
        <div
            ref={cardRef}
            className="bg-white rounded-[40px] overflow-hidden shadow-sm transition-all duration-300 cursor-pointer flex flex-col h-full border border-gray-100 group"
            onClick={() => router.push(`/blog/${blog.slug}`)}
        >
            {/* Image Container */}
            <div className="relative h-72 overflow-hidden">
                <img
                    ref={imgRef}
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover transition-transform duration-700"
                />
                <div className="absolute top-6 left-6 bg-[#053b5b] text-white px-5 py-2 rounded-2xl text-xs font-bold uppercase tracking-wider shadow-lg">
                    {blog.date}
                </div>
            </div>

            {/* Content Container */}
            <div className="p-10 flex flex-col flex-grow">
                <div className="flex items-center gap-2 mb-4">
                    <span className="w-2 h-2 rounded-full bg-[#053b5b]"></span>
                    <span className="text-sm font-medium text-gray-400 uppercase tracking-widest">{blog.author}</span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-[#053b5b] mb-6 leading-tight group-hover:text-[#053b5b] transition-colors duration-300 line-clamp-2">
                    {blog.title}
                </h3>

                <p className="text-gray-500 mb-8 line-clamp-3 text-lg leading-relaxed">
                    {blog.excerpt}
                </p>

                <div className="mt-auto flex items-center justify-between">
                    <span className="text-[#053b5b] font-bold text-lg group-hover:text-[#053b5b] transition-colors">
                        Read Story
                    </span>
                    <div className="w-12 h-12 rounded-full bg-[#EAEAF3] flex items-center justify-center group-hover:bg-[#053b5b] transition-all duration-300">
                        <ArrowRight className="text-[#053b5b] group-hover:text-white transition-colors" size={20} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlogCard;
