"use client";

import React from "react";
import Link from "next/link";

const StickyContact = () => {
    return (
        <Link
            href="/contact"
            className="fixed left-0 top-1/2 -translate-y-1/2 z-[9999] group"
        >
            <div className="bg-[#053b5b] text-white px-2.5 py-6 rounded-r-xl shadow-[5px_5px_20px_rgba(5,59,91,0.2)] flex flex-col items-center gap-3 hover:bg-gray-900 transition-all duration-300 hover:pr-4 group-hover:scale-105 origin-left">
                <span
                    style={{ writingMode: 'vertical-rl' }}
                    className="rotate-180 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] whitespace-nowrap"
                >
                    Contact Us
                </span>
            </div>
        </Link>
    );
};

export default StickyContact;
