


import Container from "./Container";
import {
    Users,
    GraduationCap,
    Globe,
    Home,
    Wrench,
    LayoutGrid,
    MapPin,
    MessageCircle,
    CreditCard,
    Train,
    Bus,
    Building
} from "lucide-react";
import CTASection from "./CTASection";

export const iconographyIcons = [
    { icon: Users, label: "People" },
    { icon: GraduationCap, label: "Education" },
    { icon: Globe, label: "World" },
    { icon: Home, label: "Home" },
    { icon: Wrench, label: "Tools" },
    { icon: LayoutGrid, label: "Layout" },
    { icon: MapPin, label: "Location" },
    { icon: MessageCircle, label: "Community" },
    { icon: CreditCard, label: "Finance" },
    { icon: Train, label: "Transport" },
    { icon: Bus, label: "Mobility" },
    { icon: Building, label: "Property" },
];

function CaseStudies3() {
    return (
        <div className="text-[#0B2545] mt-15 overflow-hidden relative">

            {/* ===== TOP SECTION ===== */}
            <Container>
                <div className="flex justify-start mb-6">
                    <button className="px-4 py-1 rounded-full border border-black text-md ">
                        UX/UI Case Study
                    </button>
                </div>

                <h1 className="text-start text-4xl sm:text-5xl md:text-7xl font-extrabold  ">
                    TICKSHR
                </h1>

                {/* ===== HERO IMAGE AREA ===== */}
                <div className="relative max-w-7xl mx-auto mt-16 flex justify-center">

                    <img
                        src="/images/casestudyimg29.webp"
                        alt=""
                        className="w-[220px] sm:w-[320px] md:w-[420px] lg:w-[720px]"
                    />

                    {/* TEXT BLOCK */}
                    <div className="
                            absolute
                            right-0 md:-right-12 lg:-right-9  xl:right-2
                            top-[95%] sm:top-[75%] md:top-[85%] lg:top-[75%] xl:top-[65%]
                            max-w-md bg-transparent
                          ">
                        <h4 className="font-semibold mb-4">What is Tickshr</h4>
                        <p className="text-base sm:text-lg leading-relaxed opacity-80">
                            An event management app that allows users to discover upcoming events,
                            pair their tickets from the website, and scan tickets directly through the
                            mobile app for smooth and secure event entry.
                        </p>
                    </div>
                </div>

            </Container>
            <Container>

                {/* ===== PROJECT OVERVIEW ===== */}
                <div className="grid md:grid-cols-2 max-w-7xl mx-auto mt-52 md:mt-30 mb-32 px-4">
                    <div></div>
                    <div>
                        <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6">
                            Project Overview
                        </h2>
                        <p className="max-w-xl text-lg leading-relaxed opacity-80">
                            The core idea behind the app is to create a seamless connection between web-based
                            ticket purchasing and mobile-based event access.
                        </p>
                    </div>
                </div>
            </Container>

            {/* ===== PROBLEM / SOLUTION ===== */}
            <Container>
                <div className="relative max-w-7xl  mb-48">
                    <div className="grid md:grid-cols-2 gap-20 ">
                        <div>
                            <h2 className="text-3xl ms-2 font-bold mb-6">Problems</h2>

                            <p className="opacity-80 text-lg">
                                Event attendees and organizers often face issues such as:
                            </p>

                            <ul className="list-disc ms-5 text-lg">
                                <li>Long queues at event entrances</li>
                                <li>Fake or duplicate tickets</li>
                                <li>Confusion between website and app tickets</li>
                                <li>Manual and slow ticket verification</li>
                            </ul>

                            <p className=" -mx-2 text-lg ">
                                There was a need for a centralized digital solution that connects event
                                discovery, ticket pairing, and ticket scanning in one seamless experience.
                            </p>
                        </div>

                        <div className="md:ms-10">
                            <h2 className="text-3xl ms-2 font-bold mb-6  ">Solution</h2>

                            <p className="text-lg">
                                We designed a mobile-first event app that enables users to:
                            </p>

                            <ul className=" list-disc ms-5 text-lg">
                                <li>View and explore upcoming events</li>
                                <li>Pair tickets purchased from the website</li>
                                <li>Scan tickets using the app for quick check-in</li>
                            </ul>

                            <p className="text-lg">
                                The app bridges the gap between web-based ticket purchasing and
                                mobile-based event access.
                            </p>
                        </div>
                    </div>
                </div>
            </Container>

            {/* ===== CURVE IMAGE FIX ===== */}
            <div className="relative w-full flex justify-center">
                <img
                    src="/images/casestudyimg30.webp"
                    alt=""
                    className="
            relative
            right-0 md:-right-15 lg:-right-25 xl:-right-20
            -mt-24 sm:-mt-40 md:-mt-105 lg:-mt-112 xl:-mt-109
            w-[95%] md:w-[85%] lg:w-[1478px]
          "
                />
            </div>

            {/* ===== GRAPH ===== */}
            <Container>
                <div className="w-full ">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16 md:gap-20 items-center mt-16 sm:mt-24 md:mt-32">

                        {/* Left - Graph Image */}
                        <img
                            src="/images/casestudyimg31.webp"
                            alt=""
                            className="w-full max-w-[280px] sm:max-w-[350px] md:max-w-md"
                        />

                        {/* Right - Insights */}
                        <div className="max-w-4xl mx-auto sm:space-y-10 ">

                            <img src="/images/casestudyimg47.webp" alt="" />

                        </div>
                    </div>
                </div>
            </Container>

            {/* ===== LAST ===== */}
            <Container>
                <div className="w-full flex justify-center py-10 sm:py-12 md:py-14 lg:py-16">

                    <div className="w-full p-4 sm:p-6 md:p-8 space-y-8 sm:space-y-10 md:space-y-12">

                        <div className="text-center space-y-4 sm:space-y-5">
                            <h3 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-8">
                                Plan Your Tickets: Features
                            </h3>
                            <div className="w-full mt-15">
                                <img
                                src="/images/casestudyimg41.webp"
                                alt=""
                                className=" w-full "
                            />
                            {/* max-w-xs sm:max-w-md md:max-w-lg */}
                            </div>
                        </div>

                        <div className="space-y-4 flex flex-col justify-center items-center">
                            <h2 className="text-lg sm:text-xl font-semibold text-[#053B5B] mt-8 sm:mt-12 md:mt-15">
                                Typography
                            </h2>

                            <div className="p-4 sm:p-6 w-full sm:w-[90%] md:w-[650px] bg-white rounded-2xl mt-6 sm:mt-8">
                                <h2 className="text-2xl sm:text-3xl font-bold">Poppins</h2>
                                <p className="text-base sm:text-lg mt-3 sm:mt-4">Regular · Medium · SemiBold · Bold</p>
                                <p className="text-base sm:text-lg mt-3 sm:mt-4">abcdefghijklmnopqrstuvwxyz</p>
                                <p className="text-base sm:text-lg">abcdefghijklmnopqrstuvwxyz</p>
                                <p className="text-base sm:text-lg">1234567890.!@#$%</p>
                            </div>
                        </div>

                        {/* colour img */}

                        <div className="flex flex-col text-center justify-center mt-16 sm:mt-20 md:mt-25">
                            <h2 className="text-xl sm:text-2xl font-semibold text-[#053B5B]">
                                Colours
                            </h2>
                           <div className="w-full">
                             <img
                                src="/images/casestudyimg32.webp"
                                alt=""
                                className="mt-8 sm:mt-12 md:mt-15 mx-auto "
                            />
                           </div>
                        </div>

                    </div>
                </div>

            </Container>

            {/* ICONS + GRID SYSTEM (3 COL GRID) */}

            {/* 3 Column Grid */}
            <Container>
                <div className=" gap-12 items-center">

                    <div className=" flex justify-center -ms-12 ">

                        <img src="/images/casestudyimg43.webp" alt="" />

                    </div>
                </div>

                {/* Grid System Title */}

                <div className=" flex justify-center mt-28">

                    <img src="/images/casestudyimg44.webp" alt="" />

                </div>
            </Container>

            {/* WIREFRAMES TITLE */}
            <h2 className="text-lg  text-center font-semibold mt-18 mb-10">
                Wireframes
            </h2>

            {/* MOBILE WIREFRAMES GRID */}
            <div className="w-full mb-8">
                <img
                    src="/images/casestudyimg34.webp"
                    className=" w-full h-[90vh] rounded-xl  object-cover object-top"
                />
            </div>


            {/*  Features section */}
            <Container>

                <div className="w-full flex justify-center items-center mt-10 relative">
                    <div className="mx-auto w-full px-4 md:px-0">

                        {/* Header Section */}
                        <div className="mb-12 absolute 
                    top-4 left-11 
                    md:top-8 md:left-12
                    lg:top-10 lg:left-18 
                    xl:top-28 xl:left-28
                    max-w-md md:max-w-lg lg:max-w-2xl xl:max-w-5xl">

                            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0B2545] mb-4">
                                Features
                            </h2>

                            <p className="text-base sm:text-lg text-gray-700">
                                Features designed to simplify event management, foster connections, and personalize experiences.
                            </p>
                        </div>

                        {/* Features Image */}
                        <div className="w-full flex justify-center items-center mt-25 md:mt-15 md:mt-0 ms-6 md:ms-10 lg:ms-15 xl:ms-22">
                            <img
                                src="/images/casestudyimg45.webp"
                                alt="Features Overview"
                                className="w-full h-auto rounded-2xl object-cover"
                            />
                        </div>

                    </div>
                </div>

            </Container>

            <Container>
                <div className="" >
                    <h2 className="text-lg text-center font-semibold mt-18 ">
                        Wireframes
                    </h2>

                    {/* MOBILE WIREFRAMES GRID */}
                    <div className="w-full  mt-12 flex justify-center items-center">
                        <img
                            src="/images/casestudyimg36.webp"
                            className=" w-full object-cover object-top"
                        />
                    </div>
                </div>
            </Container>
            <CTASection/>

        </div>
    );
}

export default CaseStudies3;


