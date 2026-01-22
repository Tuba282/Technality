"use client";

import React from "react";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";

const platforms = [
  { name: "Trustpilot", logoimg: "/images/trustpilot1.webp", rating: "4.8" },
  { name: "Clutch", logoimg: "/images/clutch.webp", rating: "4.9" },
  { name: "Sitejabber", logoimg: "/images/sitejabber.webp", rating: "4.7" },
  { name: "Goodfirms", logoimg: "/images/goodfirm.webp", rating: "4.8" },
  { name: "Manta", logoimg: "/images/manta.webp", rating: "4.6" },
  { name: "Bark", logoimg: "/images/bark.webp", rating: "4.9" },
  { name: "Merchant Circle", logoimg: "/images/merchantcircle.webp", rating: "4.5" },
  { name: "Yelp", logoimg: "/images/yelp.webp", rating: "4.7" },
  { name: "Proven Expert", logoimg: "/images/provenexpert.webp", rating: "4.8" },
  { name: "Bizoforce", logoimg: "/images/bizoforce.webp", rating: "4.6" },
  //   { name: "Techbehemoths", logoimg: "/images/techbehemoths.webp", rating: "4.9" },//
  { name: "Brownbook", logoimg: "/images/brownbook.webp", rating: "4.5" },
  { name: "Hotfrog", logoimg: "/images/hotfrog.webp", rating: "4.6" },
  { name: "TopDevelopers", logoimg: "/images/topdeveloper.webp", rating: "4.8" },
  { name: "Design Rush", logoimg: "/images/designrush.webp", rating: "4.9" },
  { name: "Service Rate", logoimg: "/images/servicerate.webp", rating: "4.7" },
  { name: "Selected Firms", logoimg: "/images/selectedfirm.webp", rating: "4.8" },
  { name: "G2", logoimg: "/images/g2.webp", rating: "4.9" },
  { name: "N49", logoimg: "/images/n49.webp", rating: "4.6" },
  { name: "Ezlocal", logoimg: "/images/ezlocal.webp", rating: "4.7" },
  { name: "Whats Your Hours", logoimg: "/images/whatsyourhour.webp", rating: "4.5" },
  { name: "Surf Your Town", logoimg: "/images/surfyourtown.webp", rating: "4.6" },
  { name: "Web Wiki", logoimg: "/images/webwiki.webp", rating: "4.8" },
  { name: "Place123", logoimg: "/images/place123.webp", rating: "4.5" },
  { name: "Design Nominees", logoimg: "/images/designnominees.webp", rating: "4.9" },
];

export default function RatingsMarquee() {
  return (
    <section className="pb-24 overflow-hidden ">
      <div className="relative w-full">
        <div className="flex w-max animate-marquee hover:pause">

          {/* First set */}
          <div className="flex gap-16 px-8">
            {platforms.map((platform, index) => (
              <div key={`p1-${index}`} className="flex flex-col items-center justify-center min-w-[120px] group">
                <div className="h-20 flex items-center justify-center mb-3 transition-all duration-300 transform hover:scale-110">
                  <img
                    src={platform.logoimg}
                    alt={platform.name}
                    className="h-full w-auto object-contain transition-all duration-300"
                  />
                </div>

                <div className="flex flex-col items-center gap-1.5 transition-opacity duration-300">
                  <div className="flex  text-amber-400 text-[15px] gap-0.5">
                    <FaStar /><FaStar /><FaStar /><FaStar /><FaStarHalfAlt />
                  </div>
                  <span className="text-[16px] font-bold text-[#053b5b]">
                    {platform.rating}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Second set */}
          <div className="flex gap-16 px-8">
            {platforms.map((platform, index) => (
              <div key={`p2-${index}`} className="flex flex-col items-center justify-center min-w-[120px] group">
                <div className="h-20 flex items-center justify-center mb-3 transition-all duration-300 transform hover:scale-110">
                  <img
                    src={platform.logoimg}
                    alt={platform.name}
                    className="h-full w-auto object-contain transition-all duration-300"
                  />
                </div>

                <div className="flex flex-col items-center gap-1.5 transition-opacity duration-300">
                  <div className="flex  text-amber-400 text-[15px] gap-0.5">
                    <FaStar /><FaStar /><FaStar /><FaStar /><FaStarHalfAlt />
                  </div>
                  <span className="text-[16px] font-bold text-[#053b5b]">
                    {platform.rating}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 60s linear infinite;
        }
        .hover\\:pause:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
