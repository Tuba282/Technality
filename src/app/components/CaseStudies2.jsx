
// "use client";

// import React from "react";
// import Container from "./Container";
// import ProcessCard from "./ProcessCard";
// import { personas } from "../../utils/personas";


// export const imageGrid = {
//     left: [
//         { src: "/images/casestudyimg11.webp" },
//         { src: "/images/casestudyimg12.webp" },
//     ],
//     center: { src: "/images/casestudyimg13.webp" },
//     right: [
//         { src: "/images/casestudyimg14.webp" },
//         { src: "/images/casestudyimg15.webp" },
//     ],
// };

// export const logoSection = [
//     { src: "/images/casestudyimg19.webp", size: "small" },
//     { src: "/images/casestudyimg16.webp", size: "wide" },
//     { src: "/images/casestudyimg17.webp", size: "wide" },
// ];

// const CaseStudies2 = () => {
//     return (
//         <>
//             <div className="w-full relative overflow-visible mb-10">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 xl:gap-20 px-4 sm:px-6 relative z-0">

//                     <div className="flex justify-center items-center relative z-10">
//                         <div className="relative w-[200px] h-[200px] sm:w-[250px] sm:h-[250px] md:w-[280px] md:h-[280px] lg:w-[320px] lg:h-[320px] xl:w-[360px] xl:h-[360px]">
//                             <img src="/images/casestudyimg10.webp" alt="" className="w-full h-full object-contain" />
//                         </div>
//                     </div>

//                     <div className="flex justify-center items-end relative z-10 mt-8 lg:mt-12">
//                         <div className="relative w-full max-w-[240px] h-[280px] sm:max-w-[280px] sm:h-[340px] md:max-w-[350px] md:h-[70%] lg:max-w-[480px] lg:h-[80%] xl:max-w-[580px] xl:h-[95%]">
//                             <img src="/images/casestudyimg4.webp" alt="" className="w-full h-full object-contain" />
//                         </div>
//                     </div>
//                 </div>

//                 <div className="absolute bottom-0 left-0 w-full h-[250px] md:h-[160px] lg:h-[200px] z-0 pointer-events-none">
//                     <img src="/images/casestudyimg8.webp" alt="" className="w-full h-full object-cover" />
//                 </div>
//             </div>


//             {/* ===== SECTION 1 ===== */}
//             <div className="grid gap-6 lg:grid-cols-[0.8fr_1.6fr_0.8fr] ">

//                 {/* Left */}
//                 <div className="grid grid-cols-1 gap-4  h-[550px]">
//                     {imageGrid.left.map((img, i) => (
//                         <div key={i} className="rounded-2xl overflow-hidden">
//                             <img
//                                 src={img.src}
//                                 alt=""
//                                 className="w-full h-full object-contain"
//                             />
//                         </div>
//                     ))}
//                 </div>

//                 {/* Center (WIDE) */}
//                 <div className="rounded-3xl overflow-hidden h-[550px]">
//                     <img
//                         src={imageGrid.center.src}
//                         alt=""
//                         className="w-full h-full object-cover object-top"
//                     />
//                 </div>

//                 {/* Right */}
//                 <div className="grid grid-rows-2 gap-6  h-[550px]">
//                     {imageGrid.right.map((img, i) => (
//                         <div key={i} className="rounded-2xl overflow-hidden">
//                             <img
//                                 src={img.src}
//                                 alt=""
//                                 className="w-full h-full object-contain"
//                             />
//                         </div>
//                     ))}
//                 </div>

//             </div>




//             {/* ===== SECTION 2 ===== */}
//            <Container>
//              <div className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-2 gap-4 items-stretch mb-10 mt-10">

//                 {/* Left — full height */}
//                 <div className="md:row-span-2">
//                     <div className="relative h-full min-h-[300px] md:min-h-full rounded-3xl shadow overflow-hidden">
//                         <img
//                             src={logoSection[0].src}
//                             alt=""
//                             className="absolute inset-0 w-full h-full object-cover object-top"
//                         />
//                     </div>
//                 </div>

//                 {/* Right top */}
//                 <div className="h-70">
//                     <div className="relative h-full rounded-3xl shadow overflow-hidden">
//                         <img
//                             src={logoSection[1].src}
//                             alt=""
//                             className="absolute inset-0 w-full h-full object-cover object-top"
//                         />
//                     </div>
//                 </div>

//                 {/* Right bottom */}
//                 <div className="h-70">
//                     <div className="relative h-full rounded-3xl shadow overflow-hidden">
//                         <img
//                             src={logoSection[2].src}
//                             alt=""
//                             className="absolute inset-0 w-full h-full object-cover object-top"
//                         />
//                     </div>
//                 </div>

//             </div>
//            </Container>


//            {/* section 3 */}
//             <Container>
//                 <div className="w-full rounded-2xl bg-[#5653B8] px-8 py-10 text-white relative overflow-hidden">
//                     <div className="flex justify-between items-start">
//                         <p className="text-sm opacity-80">What is Celebration Share</p>
//                         <h3 className="text-lg font-medium text-right">About <br /> The App</h3>
//                     </div>

//                     <div className="flex flex-col items-center text-center mt-12 gap-5">
//                         <img src="/images/casestudyimg20.webp" alt="" className="w-35 h-35 object-contain" />
//                         <h2 className="text-xl font-semibold">Celebration Share</h2>
//                         <p className="max-w-xl text-sm opacity-80">
//                             This app is a product rental platform where users can rent items on a per-day basis by paying 
//                             a refundable security deposit. 
//                             The goal of the app is to make renting easy, transparent, and safe for both renters and owners.
//                         </p>
//                     </div>
//                 </div>

//                 <div className="mt-24 relative max-w-6xl mx-auto px-4">
//                     <div className="absolute -left-44 top-10 -z-10 hidden lg:block">
//                         <img src="/images/casestudyimg21.webp" alt="" className="w-[420px]" />
//                     </div>

//                     <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-16">
//                         Design Thinking Process
//                     </h2>

//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 max-w-5xl mx-auto mb-16">
//                         <ProcessCard title="Define" items={["Persona", "Empathy Mapping", "Journey Map"]} />
//                         <ProcessCard title="Design" items={["Prototype", "Wireframe", "Visual Design"]} />
//                     </div>

//                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 max-w-7xl mx-auto lg:-mt-18">
//                         <ProcessCard title="Empathize" items={["User Interview", "User Research", "Competitive Analysis"]} />
//                         <ProcessCard title="Ideate" items={["User Flow", "Card Sorting", "Information Architecture"]} />
//                         <ProcessCard title="Test" items={["Usability Testing", "Feedback / Review"]} />
//                     </div>
//                 </div>

//                 <section className="py-16">
//                     <h2 className="text-4xl font-semibold text-center mb-12">Personas</h2>
//                     <div className="grid md:grid-cols-2 gap-8">
//                         {personas.map((p, i) => (
//                             <div key={i} className="space-y-6">
//                                 {p.sections.map((s, j) => (
//                                     <div key={j} className="bg-white rounded-2xl shadow-md px-6 py-5">
//                                         <h3 className="font-semibold text-lg mb-3">{s.title}</h3>
//                                         <ul className="list-disc space-y-2 text-sm text-gray-700">
//                                             {s.items.map((it, k) => <li key={k}>{it}</li>)}
//                                         </ul>
//                                     </div>
//                                 ))}
//                             </div>
//                         ))}
//                     </div>
//                 </section>

//                 <div>

//                     <div >
//                         <img src="/images/casestudyimg22.webp" alt="" />
//                     </div>

//                     <div className="mt-10">
//                         <img src="/images/casestudyimg24.webp" alt="" />
//                     </div>
//                     <div className="mt-8">
//                         <img src="/images/casestudyimg23.webp" alt="" />
//                     </div>
//                 </div>
//             </Container>
//         </>
//     );
// };

// export default CaseStudies2;






























// "use client";

// import React from "react";
// import Container from "./Container";
// import ProcessCard from "./ProcessCard";
// import { personas } from "../../utils/personas";


// export const imageGrid = {
//     left: [
//         { src: "/images/casestudyimg11.webp" },
//         { src: "/images/casestudyimg12.webp" },
//     ],
//     center: { src: "/images/casestudyimg13.webp" },
//     right: [
//         { src: "/images/casestudyimg14.webp" },
//         { src: "/images/casestudyimg15.webp" },
//     ],
// };

// export const logoSection = [
//     { src: "/images/casestudyimg19.webp", size: "small" },
//     { src: "/images/casestudyimg16.webp", size: "wide" },
//     { src: "/images/casestudyimg17.webp", size: "wide" },
// ];


// import {
//     Check,
//     Star,
//     Sliders,
//     Bell,
//     Eye,
//     MapPin,
//     Home,
//     Map,
//     Calendar,
//     LayoutGrid,
//     ArrowRight,
//     Heart,
//     X,
//     ChevronLeft,
//     Clock,
//     Trash2, Ban, MessageSquare, Pencil, Smile, RotateCw,
// } from "lucide-react";


// const iconographyIcons = [
//     { icon: Check },
//     { icon: Star },
//     { icon: Sliders },
//     { icon: Bell },
//     { icon: Check },
//     { icon: Eye },
//     { icon: MapPin },
//     { icon: Home },
//     { icon: Map },
//     { icon: Calendar },
//     { icon: LayoutGrid },
//     { icon: ArrowRight },
//     { icon: Heart },
//     { icon: X },
//     { icon: ChevronLeft },
//     { icon: Clock },
//     { icon: Trash2 },
//     { icon: Ban },
//     { icon: MessageSquare },
//     { icon: Pencil },
//     { icon: Smile },
//     { icon: RotateCw },
// ];



// const CaseStudies2 = () => {
//     return (
//         <>
//           <Container>
//               <div className="w-full relative overflow-visible mb-10">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 xl:gap-20 px-4 sm:px-6 relative z-0">

//                     <div className="flex items-center relative z-10">
//                         <div className="relative w-[200px] h-[200px] sm:w-[250px] sm:h-[250px] md:w-[280px] md:h-[280px] lg:w-[320px] lg:h-[320px] xl:w-[360px] xl:h-[360px]">
//                             <img src="/images/casestudyimg10.webp" alt="" className="w-full h-full object-contain" />
//                         </div>
//                     </div>

//                     <div className="flex justify-center items-end relative z-10 mt-8 lg:mt-12">
//                         <div className="relative w-full max-w-[240px] h-[280px] sm:max-w-[280px] sm:h-[340px] md:max-w-[350px] md:h-[70%] lg:max-w-[480px] lg:h-[80%] xl:max-w-[580px] xl:h-[95%]">
//                             <img src="/images/casestudyimg4.webp" alt="" className="w-full h-full object-contain" />
//                         </div>
//                     </div>
//                 </div>

//                 <div className="absolute bottom-0 left-0 w-full h-[250px] md:h-[160px] lg:h-[200px] z-0 pointer-events-none">
//                     <img src="/images/casestudyimg8.webp" alt="" className="w-full h-full object-cover" />
//                 </div>
//             </div>
//           </Container>



//             {/* ===== SECTION 1 ===== */}
//             <Container>
//                 <div className="grid gap-6 lg:grid-cols-[0.8fr_1.6fr_0.8fr]">

//                     {/* Left */}
//                     <div className="grid grid-cols-1 gap-4 h-[400px] sm:h-[450px] md:h-[500px] lg:h-[550px] w-">
//                         {imageGrid.left.map((img, i) => (
//                             <div key={i} className="rounded-2xl overflow-hidden">
//                                 <img
//                                     src={img.src}
//                                     alt=""
//                                     className="w-full h-full object-contain"
//                                 />
//                             </div>
//                         ))}
//                     </div>

//                     {/* Center (WIDE) */}
//                     <div className="rounded-3xl overflow-hidden w-full sm:w-[600px] md:w-[700px] lg:w-[880px] h-[400px] sm:h-[450px] md:h-[500px] lg:h-[550px]">
//                         <img
//                             src={imageGrid.center.src}
//                             alt=""
//                             className="w-full h-full object-cover object-top"
//                         />
//                     </div>

//                     {/* Right */}
//                     <div className="grid grid-rows-2 gap-6 h-[400px] sm:h-[450px] md:h-[500px] lg:h-[550px]">
//                         {imageGrid.right.map((img, i) => (
//                             <div key={i} className="rounded-2xl overflow-hidden">
//                                 <img
//                                     src={img.src}
//                                     alt=""
//                                     className="w-full h-full object-contain"
//                                 />
//                             </div>
//                         ))}
//                     </div>

//                 </div>
//             </Container>




//             {/* ===== SECTION 2 ===== */}
//             <Container>
//                 <div className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-2 gap-4 items-stretch mb-10 mt-10">

//                     {/* Left — full height */}
//                     <div className="md:row-span-2">
//                         <div className="relative h-full min-h-[300px] md:min-h-full rounded-3xl shadow overflow-hidden">
//                             <img
//                                 src={logoSection[0].src}
//                                 alt=""
//                                 className="absolute inset-0 w-full h-full object-cover object-top"
//                             />
//                         </div>
//                     </div>

//                     {/* Right top */}
//                     <div className="h-70">
//                         <div className="relative h-full rounded-3xl shadow overflow-hidden">
//                             <img
//                                 src={logoSection[1].src}
//                                 alt=""
//                                 className="absolute inset-0 w-full h-full object-cover object-top"
//                             />
//                         </div>
//                     </div>

//                     {/* Right bottom */}
//                     <div className="h-70">
//                         <div className="relative h-full rounded-3xl shadow overflow-hidden">
//                             <img
//                                 src={logoSection[2].src}
//                                 alt=""
//                                 className="absolute inset-0 w-full h-full object-cover object-top"
//                             />
//                         </div>
//                     </div>

//                 </div>
//             </Container>

//             {/* ===== SECTION 3 ===== */}
//             <Container>
//                 <div className="py-12">
//                     {/* Overview Section */}
//                     <div className="rounded-2xl space-y-8 ">

//                         {/* Overview */}
//                         <div>
//                             <h3 className="text-xl sm:text-2xl font-bold text-[#514EB6]">Overview</h3>
//                             <p className="mt-3 text-base sm:text-lg text-gray-700 leading-relaxed">
//                                 To create a trusted and accessible rental ecosystem where people can access products without the burden of ownership, while ensuring safety and fairness for both renters and product owners.
//                             </p>
//                         </div>

//                         {/* Problems */}
//                         <div>
//                             <h3 className="text-xl sm:text-2xl font-bold text-[#514EB6]">Problems</h3>
//                             <p className="mt-3 text-base sm:text-lg text-gray-700 leading-relaxed">
//                                 The product is designed with a minimal, intuitive interface that reduces friction and helps users complete rentals quickly. Every screen is optimized to answer one key question at a time, ensuring clarity and ease of use.
//                             </p>
//                         </div>

//                         {/* Solution */}
//                         <div>
//                             <h3 className="text-xl sm:text-2xl font-bold text-[#514EB6]">Solution</h3>
//                             <p className="mt-3 text-base sm:text-lg text-gray-700 leading-relaxed">
//                                 Buying products for short-term use is expensive and impractical. On the other hand, traditional rental systems are:
//                             </p>
//                             <ul className="list-disc list-inside mt-3 text-gray-700 space-y-1 pl-4 sm:pl-6">
//                                 <li>Time-consuming</li>
//                                 <li>Lack trust and transparency</li>
//                                 <li>Have unclear pricing and security policies</li>
//                             </ul>
//                             <p className="mt-3 text-base sm:text-lg text-gray-700 leading-relaxed">
//                                 Users needed a simple, digital solution to rent products with clear daily pricing and a secure deposit system.
//                             </p>
//                         </div>

//                     </div>
//                 </div>

//             </Container>


//             {/* section 4 */}
//             <Container>
//                 <div className="w-full rounded-2xl bg-[#5653B8] px-8 py-10 text-white relative overflow-hidden">
//                     <div className="flex justify-between items-start">
//                         <p className="text-sm opacity-80">What is Celebration Share</p>
//                         <h3 className="text-lg font-medium text-right">About <br /> The App</h3>
//                     </div>

//                     <div className="flex flex-col items-center text-center mt-12 gap-5">
//                         <img src="/images/casestudyimg20.webp" alt="" className="w-35 h-35 object-contain" />
//                         <h2 className="text-xl font-semibold">Celebration Share</h2>
//                         <p className="max-w-xl text-sm opacity-80">
//                             This app is a product rental platform where users can rent items on a per-day basis by paying a refundable security deposit.
//                             The goal of the app is to make renting easy, transparent, and safe for both renters and owners.
//                         </p>
//                     </div>
//                 </div>

//                 <div className="mt-24 relative max-w-6xl mx-auto px-4">
//                     <div className="absolute -left-44 top-10 -z-10 hidden lg:block">
//                         <img src="/images/casestudyimg21.webp" alt="" className="w-[420px]" />
//                     </div>

//                     <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-16">
//                         Design Thinking Process
//                     </h2>

//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 max-w-5xl mx-auto mb-16">
//                         <ProcessCard title="Define" items={["Persona", "Empathy Mapping", "Journey Map"]} />
//                         <ProcessCard title="Design" items={["Prototype", "Wireframe", "Visual Design"]} />
//                     </div>

//                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 max-w-7xl mx-auto lg:-mt-18">
//                         <ProcessCard title="Empathize" items={["User Interview", "User Research", "Competitive Analysis"]} />
//                         <ProcessCard title="Ideate" items={["User Flow", "Card Sorting", "Information Architecture"]} />
//                         <ProcessCard title="Test" items={["Usability Testing", "Feedback / Review"]} />
//                     </div>
//                 </div>
//             </Container>
//             <Container>
//                 <section className="py-16">
//                     <h2 className="text-4xl font-semibold text-center mb-12">Personas</h2>
//                     <div className="grid md:grid-cols-2 gap-8">
//                         {personas.map((p, i) => (
//                             <div key={i} className="space-y-6">
//                                 {p.sections.map((s, j) => (
//                                     <div key={j} className="bg-white rounded-2xl shadow-md px-6 py-5">
//                                         <h3 className="font-semibold  text-lg mb-3">{s.title}</h3>
//                                         <ul className="list-disc ms-4 space-y-2 text-md text-gray-700">
//                                             {s.items.map((it, k) => <li key={k}>{it}</li>)}
//                                         </ul>
//                                     </div>
//                                 ))}
//                             </div>
//                         ))}
//                     </div>
//                 </section>
//             </Container>

//             {/* section 5 */}
//            <Container>
//               <div>
//                 <div className=" ">
//                     <img
//                         src="/images/casestudyimg22.webp"
//                         alt=""
//                         className="w-full h-auto "
//                     />
//                 </div>
//                 <div className="w-full p-8 items-center flex justify-center">
//                     <img
//                         src="/images/casestudyimg28.webp"
//                         alt=""
//                         className="w-full  object-contain object-top"
//                     />
//                 </div>
//             </div>
//            </Container>


//             {/* shadow img */}
//             {/* ICONOGRAPHY + WIREFRAMES SECTION */}
//             <div className="relative w-full">

//                 {/* TOP SHADOW BACKGROUND */}
//                 <img
//                     src="/images/casestudyimg26.webp"
//                     alt=""
//                     className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[200px] opacity-90 -z-10"
//                 />


//                 {/* CONTENT */}
//                 <div className="relative z-10 flex flex-col items-center ">

//                     {/* ICONOGRAPHY TITLE */}
//                     <h2 className="text-lg font-semibold mb-6 mt-12">
//                         Iconography
//                     </h2>

//                     {/* ICON BAR */}
//                     <div className=" rounded-xl px-4 py-3 flex flex-wrap justify-center gap-2 max-w-[690px]">

//                         {iconographyIcons.map((item, index) => {
//                             const Icon = item.icon;
//                             return (
//                                 <div
//                                     key={index}
//                                     className="w-12 h-12 flex items-center justify-center
//                        border border-gray-200 bg-white rounded-md
//                        text-gray-700"
//                                 >
//                                     <Icon size={28} strokeWidth={1.8} />
//                                 </div>
//                             );
//                         })}

//                     </div>

//                     {/* WIREFRAMES TITLE */}
//                     <h2 className="text-lg font-semibold mt-14 mb-10">
//                         Wireframes
//                     </h2>

//                     {/* MOBILE WIREFRAMES GRID */}
//                     <div className="w-full mb-8">
//                         <img
//                             src="/images/casestudyimg27.webp"
//                             className=" w-full h-[90vh] rounded-xl  object-cover object-top"
//                         />
//                     </div>
//                 </div>
//             </div>



//             <Container>
//                 <div className="w-full mt-8">
//                     <img
//                         src="/images/casestudyimg24.webp"
//                         alt=""
//                         className="w-full  rounded-xl object-contain object-top"
//                     />
//                 </div>


//                 <div className="w-full mt-8">
//                     <img
//                         src="/images/casestudyimg23.webp"
//                         alt=""
//                         className="w-full rounded-xl object-contain object-top"
//                     />
//                 </div>

//             </Container>


//         </>
//     );
// };

// export default CaseStudies2;






























"use client";

import React from "react";
import Container from "./Container";
import ProcessCard from "./ProcessCard";
import { personas } from "../../utils/personas";


export const imageGrid = {
    left: [
        { src: "/images/casestudyimg11.webp" },
        { src: "/images/casestudyimg12.webp" },
    ],
    center: { src: "/images/casestudyimg13.webp" },
    right: [
        { src: "/images/casestudyimg14.webp" },
        { src: "/images/casestudyimg15.webp" },
    ],
};

export const logoSection = [
    { src: "/images/casestudyimg19.webp", size: "small" },
    { src: "/images/casestudyimg16.webp", size: "wide" },
    { src: "/images/casestudyimg17.webp", size: "wide" },
];


import {
    Check,
    Star,
    Sliders,
    Bell,
    Eye,
    MapPin,
    Home,
    Map,
    Calendar,
    LayoutGrid,
    ArrowRight,
    Heart,
    X,
    ChevronLeft,
    Clock,
    Trash2, Ban, MessageSquare, Pencil, Smile, RotateCw,
} from "lucide-react";
import CTASection from "./CTASection";


const iconographyIcons = [
    { icon: Check },
    { icon: Star },
    { icon: Sliders },
    { icon: Bell },
    { icon: Check },
    { icon: Eye },
    { icon: MapPin },
    { icon: Home },
    { icon: Map },
    { icon: Calendar },
    { icon: LayoutGrid },
    { icon: ArrowRight },
    { icon: Heart },
    { icon: X },
    { icon: ChevronLeft },
    { icon: Clock },
    { icon: Trash2 },
    { icon: Ban },
    { icon: MessageSquare },
    { icon: Pencil },
    { icon: Smile },
    { icon: RotateCw },
];



const CaseStudies2 = () => {
    return (
        <>
            <Container>
                <div className="w-full relative overflow-visible mb-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 xl:gap-20 px-4 sm:px-6 relative z-0">

                        <div className="flex items-center relative z-10">
                            <div className="relative w-[200px] h-[200px] sm:w-[250px] sm:h-[250px] md:w-[280px] md:h-[280px] lg:w-[320px] lg:h-[320px] xl:w-[360px] xl:h-[360px]">
                                <img src="/images/casestudyimg10.webp" alt="" className="w-full h-full object-contain" />
                            </div>
                        </div>

                        <div className="flex justify-center items-end relative z-10 mt-8 lg:mt-12">
                            <div className="relative w-full max-w-[240px] h-[280px] sm:max-w-[280px] sm:h-[340px] md:max-w-[350px] md:h-[70%] lg:max-w-[480px] lg:h-[80%] xl:max-w-[580px] xl:h-[95%]">
                                <img src="/images/casestudyimg4.webp" alt="" className="w-full h-full object-contain" />
                            </div>
                        </div>
                    </div>

                    <div className="absolute bottom-0 left-0 w-full h-[250px] md:h-[160px] lg:h-[200px] z-0 pointer-events-none">
                        <img src="/images/casestudyimg8.webp" alt="" className="w-full h-full object-cover" />
                    </div>
                </div>
            </Container>



            {/* ===== SECTION 1 ===== */}
            <Container>
                <div className=" flex justify-center items-center">

                    <img src="/images/casestudyimg37.webp" alt="" />

                </div>
            </Container>



            {/* ===== SECTION 2 ===== */}
            <Container>
                <div className="py-12">
                    {/* Overview Section */}
                    <div className="rounded-2xl space-y-8 ">

                        {/* Overview */}
                        <div>
                            <h3 className="text-xl sm:text-2xl font-bold text-[#514EB6]">Overview</h3>
                            <p className="mt-3 text-base sm:text-lg text-gray-700 leading-relaxed">
                                To create a trusted and accessible rental ecosystem where people can access products without the burden of ownership, while ensuring safety and fairness for both renters and product owners.
                            </p>
                        </div>

                        {/* Problems */}
                        <div>
                            <h3 className="text-xl sm:text-2xl font-bold text-[#514EB6]">Problems</h3>
                            <p className="mt-3 text-base sm:text-lg text-gray-700 leading-relaxed">
                                The product is designed with a minimal, intuitive interface that reduces friction and helps users complete rentals quickly. Every screen is optimized to answer one key question at a time, ensuring clarity and ease of use.
                            </p>
                        </div>

                        {/* Solution */}
                        <div>
                            <h3 className="text-xl sm:text-2xl font-bold text-[#514EB6]">Solution</h3>
                            <p className="mt-3 text-base sm:text-lg text-gray-700 leading-relaxed">
                                Buying products for short-term use is expensive and impractical. On the other hand, traditional rental systems are:
                            </p>
                            <ul className="list-disc list-inside mt-3 text-gray-700 space-y-1 pl-4 sm:pl-6">
                                <li>Time-consuming</li>
                                <li>Lack trust and transparency</li>
                                <li>Have unclear pricing and security policies</li>
                            </ul>
                            <p className="mt-3 text-base sm:text-lg text-gray-700 leading-relaxed">
                                Users needed a simple, digital solution to rent products with clear daily pricing and a secure deposit system.
                            </p>
                        </div>

                    </div>
                </div>

            </Container>


            {/* section 3 */}
            <Container>
                <div className="w-full rounded-2xl bg-[#5653B8] px-8 py-10 text-white relative overflow-hidden">
                    <div className="flex justify-between items-start">
                        <p className="text-sm opacity-80">What is Celebration Share</p>
                        <h3 className="text-lg font-medium text-right">About <br /> The App</h3>
                    </div>

                    <div className="flex flex-col items-center text-center mt-12 gap-5">
                        <img src="/images/casestudyimg20.webp" alt="" className="w-35 h-35 object-contain" />
                        <h2 className="text-xl font-semibold">Celebration Share</h2>
                        <p className="max-w-xl text-sm opacity-80">
                            This app is a product rental platform where users can rent items on a per-day basis by paying a refundable security deposit.
                            The goal of the app is to make renting easy, transparent, and safe for both renters and owners.
                        </p>
                    </div>
                </div>


                <div className="-ms-5 md:-ms-22 flex justify-start items-center w-full">
                    <img
                        src="/images/casestudyimg38.webp"
                        alt=""
                        className="w-auto h-auto"
                    />
                </div>
            </Container>

            <Container>
                <section className="py-16">
                    <h2 className="text-4xl font-semibold text-center mb-12">Personas</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        {personas.map((p, i) => (
                            <div key={i} className="space-y-6">
                                {p.sections.map((s, j) => (
                                    <div key={j} className="bg-white rounded-2xl shadow-md px-6 py-5">
                                        <h3 className="font-semibold  text-lg mb-3">{s.title}</h3>
                                        <ul className="list-disc ms-4 space-y-2 text-md text-gray-700">
                                            {s.items.map((it, k) => <li key={k}>{it}</li>)}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </section>
            </Container>

            {/* section 5 */}
            <Container>
                <div className="flex flex-col justify-center items-center w-full">

                    {/* First Image */}
                    <div className="w-full">
                        <img
                            src="/images/casestudyimg22.webp"
                            alt=""
                            className="w-full h-auto object-contain"
                        />
                    </div>

                    {/* Second Image */}
                    <div className="w-full  flex justify-center items-start">
                        <img
                            src="/images/casestudyimg40.webp"
                            alt=""
                            className="w-full h-full object-contain object-top"
                        />
                    </div>

                    {/* Third Image */}
                    <div className="w-full sm:w-[600px] flex justify-center items-start">
                        <img
                            src="/images/casestudyimg39.webp"
                            alt=""
                            className="w-full h-auto object-contain object-top"
                        />
                    </div>

                </div>

            </Container>


            {/* shadow img */}
            {/* ICONOGRAPHY + WIREFRAMES SECTION */}
            <div className="relative w-full">

                {/* TOP SHADOW BACKGROUND */}
                <img
                    src="/images/casestudyimg26.webp"
                    alt=""
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[200px] opacity-90 -z-10"
                />


                {/* CONTENT */}
                <div className="relative z-10 flex flex-col items-center ">

                    {/* ICONOGRAPHY TITLE */}
                    <h2 className="text-lg font-semibold mb-6 mt-12">
                        Iconography
                    </h2>

                    {/* ICON BAR */}
                    <div className=" rounded-xl px-4 py-3 flex flex-wrap justify-center gap-2 max-w-[690px]">

                        {iconographyIcons.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={index}
                                    className="w-12 h-12 flex items-center justify-center
                       border border-gray-200 bg-white rounded-md
                       text-gray-700"
                                >
                                    <Icon size={28} strokeWidth={1.8} />
                                </div>
                            );
                        })}

                    </div>

                    {/* WIREFRAMES TITLE */}
                    <h2 className="text-lg font-semibold mt-14 mb-10">
                        Wireframes
                    </h2>

                    {/* MOBILE WIREFRAMES GRID */}
                    <div className="w-full mb-8">
                        <img
                            src="/images/casestudyimg27.webp"
                            className=" w-full h-[90vh] rounded-xl  object-cover object-top"
                        />
                    </div>
                </div>
            </div>



            <Container>
                <div className="w-full mt-8">
                    <img
                        src="/images/casestudyimg24.webp"
                        alt=""
                        className="w-full  rounded-xl object-contain object-top"
                    />
                </div>


                <div className="w-full mt-8">
                    <img
                        src="/images/casestudyimg23.webp"
                        alt=""
                        className="w-full rounded-xl object-contain object-top"
                    />
                </div>

            </Container>

            <CTASection />
        </>
    );
};

export default CaseStudies2;