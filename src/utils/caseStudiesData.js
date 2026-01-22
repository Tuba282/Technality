export const caseStudies = [
    {
        id: "neon-future",
        slug: "neon-future",
        title: "Neon Future",
        category: "E-commerce Experience",
        client: "Apex Financial",
        year: "2024",
        role: "UI/UX, Development",
        cardImage: '/images/workCardsImages/7.webp',
        heroImage: "/images/workCardsImages/7.webp", // Abstract fluid 3D
        description: "Redefining the shopping experience with immersive 3D visuals.",
        challenge: "In a saturated market, standard grids don't cut it. The goal was to shatter the mold—creating a digital playground where shopping feels like exploration, not a transaction.",
        solution: "We engineered a WebGL-powered universe. Products float in 3D space, responding to user interaction. An AI core adapts the environment in real-time, making every visit unique.",
        results: [
            "40% Engagement Uplift",
            "2x Session Duration",
            "Site of the Month"
        ],
        techStack: ["React", "Three.js", "GSAP", "WebGL"],
        process: [
            { title: "Vision", description: "Defining the futuristic aesthetic." },
            { title: "Prototype", description: "3D modeling & interaction flows." },
            { title: "Build", description: "WebGL engine development." },
            { title: "Polish", description: "60fps performance tuning." }
        ],
        testimonial: {
            quote: "Bold, modern, and trustworthy.It's exactly who we are now.",
            author: "Elena Rodriguez, CMO"
        },
        colors: ["#000000", "#053b5b", "#00FFFF", "#FFFFFF"],
        typography: "Space Grotesk",
        gallery: [
            "/images/neon1.webp", // Abstract 3D shapes
            "/images/workCardsImages/7.webp", // Neon fluid
            "/images/neon2.webp", // Tech interface
            "/images/neon3.webp"  // Cyberpunk city
        ]
    },
    {
        id: 1,
        slug: "celebration-share",
        title: "Celebration Share",
        category: "Mobile App",
        client: "Celebration Share",
        year: "2023",
        role: "Full Stack Dev",
        cardImage: '/images/workCardsImages/1.webp',
        heroImage: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop", // Minimal geometric
        description: "A mobile app for sharing celebrations.",
        challenge: "The app needed to be simple and easy to use. It needed to be fast and responsive. It needed to be secure and reliable.",
        solution: "We crafted a full stack app using React Native for the frontend and Node.js for the backend. We used Firebase for authentication and storage. We used Stripe for payments.",
        results: [
            "50% Faster Dev Cycles",
            "100% A11y Compliance",
            "Unified Identity"
        ],
        techStack: ["React Native", "Node.js", "Firebase", "Stripe"],
        process: [
            { title: "Audit", description: "Identifying UI debt." },
            { title: "Tokens", description: "Defining the DNA." },
            { title: "Components", description: "Building the atoms." },
            { title: "Docs", description: "Writing the bible." }
        ],
        testimonial: {
            quote: "Our workflow has been revolutionized. It's beautiful, functional, and flawless.",
            author: "Mark Davis, CTO"
        },
        colors: ["#1A1A1A", "#3B82F6", "#10B981", "#F3F4F6"],
        typography: "Inter",
        gallery: [
            "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1600&auto=format&fit=crop", // Abstract 3D shapes
            "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=1600&auto=format&fit=crop", // Neon fluid
            "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=1600&auto=format&fit=crop", // Tech interface
            "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop"  // Cyberpunk city
        ]
    },
    {
        id: 2,
        slug: "elements",
        title: "Elements",
        category: "Mobile App",
        client: "Elements",
        year: "2023",
        role: "Full Stack Dev",
        cardImage: '/images/workCardsImages/2.webp',
        heroImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop", // Abstract gold/dark
        description: "Forging a new identity for the future of finance.",
        challenge: "Old money perception in a new money world. Apex needed to shed its dusty image and appeal to the digital-native generation without losing authority.",
        solution: "Bold. High-contrast. Unapologetic. We developed a visual identity that screams innovation. A dynamic logo system that adapts to every touchpoint.",
        results: [
            "30% App Growth",
            "Featured in Brand New",
            "Market Leader"
        ],
        techStack: ["React Native", "Node.js", "Firebase", "Stripe"],
        process: [
            { title: "Research", description: "Market deep dive." },
            { title: "Concept", description: "Visual exploration." },
            { title: "Refine", description: "Polishing the gem." },
            { title: "Launch", description: "Global rollout." }
        ],
        testimonial: {
            quote: "Bold, modern, and trustworthy. It's exactly who we are now.",
            author: "Elena Rodriguez, CMO"
        },
        colors: ["#0F172A", "#F59E0B", "#FFFFFF", "#94A3B8"],
        typography: "Montserrat",
        gallery: [
            "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1600&auto=format&fit=crop", // Abstract 3D shapes
            "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=1600&auto=format&fit=crop", // Neon fluid
            "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=1600&auto=format&fit=crop", // Tech interface
            "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop"  // Cyberpunk city
        ]
    },
    {
        id: 3,
        slug: "ticks-hr",
        title: "TicksHR",
        category: "Mobile App",
        client: "TicksHR",
        year: "2024",
        role: "Full Stack Dev",
        cardImage: '/images/workCardsImages/3.webp',
        heroImage: "https://images.unsplash.com/photo-1616469829941-c7200edec809?q=80&w=2800&auto=format&fit=crop", // Abstract sound waves
        description: "The future of social is audio. Real-time, crystal clear.",
        challenge: "Latency kills conversation. Building a real-time audio platform that scales to millions while maintaining intimacy and quality was a massive engineering hurdle.",
        solution: "We built a custom WebRTC mesh network. Sub-millisecond latency. Crystal clear audio. Wrapped in a UI that feels invisible, letting the voice take center stage.",
        results: [
            "1M+ Users",
            "4.8 Star Rating",
            "#1 Social App"
        ],
        techStack: ["React Native", "Node.js", "WebRTC", "Firebase"],
        process: [
            { title: "Arch", description: "Scalable backend." },
            { title: "UX", description: "Voice-first design." },
            { title: "Dev", description: "Core implementation." },
            { title: "Scale", description: "Load testing." }
        ],
        testimonial: {
            quote: "It feels like magic. The connection is instant and the quality is pristine.",
            author: "David Kim, Founder"
        },
        colors: ["#FF4757", "#2F3542", "#FFFFFF", "#A4B0BE"],
        typography: "SF Pro",
        gallery: [
            "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1600&auto=format&fit=crop", // Abstract 3D shapes
            "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=1600&auto=format&fit=crop", // Neon fluid
            "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=1600&auto=format&fit=crop", // Tech interface
            "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop"  // Cyberpunk city
        ]
    },
    {
        id: 4,
        slug: "ripp-current",
        title: "Ripp Current",
        category: "Logo Design",
        client: "Ripp Current Gaming",
        year: "2023",
        role: "Logo Design",
        cardImage: '/images/workCardsImages/4.webp',
        heroImage: "/images/RippCurrent/1.webp",
        description: "Bold, modern, and trustworthy. It's exactly who we are now.",
        challenge: "Bold, modern, and trustworthy. It's exactly who we are now.",
        solution: "Bold, modern, and trustworthy. It's exactly who we are now.",
        results: [
            "Bold, modern, and trustworthy. It's exactly who we are now.",
            "Bold, modern, and trustworthy. It's exactly who we are now.",
            "Bold, modern, and trustworthy. It's exactly who we are now."
        ],
        techStack: ["Illustrator", "After Effects", "Cinema 4D"],
        process: [
            { title: "Concept", description: "Bold, modern, and trustworthy. It's exactly who we are now." },
            { title: "Design", description: "Bold, modern, and trustworthy. It's exactly who we are now." },
            { title: "Code", description: "Bold, modern, and trustworthy. It's exactly who we are now." },
            { title: "Sound", description: "Bold, modern, and trustworthy. It's exactly who we are now." }
        ],
        testimonial: {
            quote: "Mind-blowing. It perfectly captures the essence of our technology.",
            author: "Alex Chen, Product Lead"
        },
        colors: ["#000000", "#6D28D9", "#F472B6", "#FFFFFF"],
        typography: "Orbitron",
        gallery: [
            "/images/RippCurrent/2.webp", // Abstract 3D shapes
            "/images/RippCurrent/3.webp", // Neon fluid
            "/images/RippCurrent/4.webp", // Tech interface
            "/images/RippCurrent/5.webp"  // Cyberpunk city
        ]
    },
    {
        id: 5,
        slug: "minnesota",
        title: "Soaps",
        category: "Website",
        client: "Minnesota Soaps",
        year: "2022",
        role: "Website Development",
        cardImage: '/images/workCardsImages/5.webp',
        heroImage: "/images/Minnesota/1.webp", // Nature/Abstract
        description: "Calm in the chaos. A holistic brand for modern wellness.",
        challenge: "Bold, modern, and trustworthy. It's exactly who we are now.",
        solution: "Bold, modern, and trustworthy. It's exactly who we are now.",
        results: [
            "Bold, modern, and trustworthy. It's exactly who we are now.",
            "Bold, modern, and trustworthy. It's exactly who we are now.",
            "Bold, modern, and trustworthy. It's exactly who we are now."
        ],
        techStack: ["React", "Next.js", "Tailwind CSS", "Figma", "Photography"],
        process: [
            { title: "Concept", description: "Bold, modern, and trustworthy. It's exactly who we are now." },
            { title: "Design", description: "Bold, modern, and trustworthy. It's exactly who we are now." },
            { title: "Code", description: "Bold, modern, and trustworthy. It's exactly who we are now." },
            { title: "Sound", description: "Bold, modern, and trustworthy. It's exactly who we are now." }
        ],
        testimonial: {
            quote: "Bold, modern, and trustworthy. It's exactly who we are now.",
            author: "Sophie Turner, Founder"
        },
        colors: ["#D4A373", "#CCD5AE", "#E9EDC9", "#FEFAE0"],
        typography: "Cormorant",
        gallery: [
            "/images/Minnesota/2.webp", // Abstract 3D shapes
            "/images/Minnesota/3.webp", // Neon fluid
            "/images/Minnesota/4.webp", // Tech interface
            "/images/Minnesota/5.webp"  // Cyberpunk city
        ]
    },
    {
        id: 6,
        slug: "medrescue",
        title: "Medrescue",
        category: "Branding",
        client: "Medrescue",
        year: "2024",
        role: "Branding",
        cardImage: '/images/workCardsImages/6.webp',
        heroImage: "/images/Medrescue/1.webp", // Tech/Space
        description: "AI that manages your time, so you don't have to.",
        challenge: "Bold, modern, and trustworthy. It's exactly who we are now.",
        solution: "Bold, modern, and trustworthy. It's exactly who we are now.",
        results: [
            "Bold, modern, and trustworthy. It's exactly who we are now.",
            "Bold, modern, and trustworthy. It's exactly who we are now.",
            "Bold, modern, and trustworthy. It's exactly who we are now."
        ],
        techStack: ["Illustrator", "After Effects", "Cinema 4D"],
        process: [
            { title: "Concept", description: "Bold, modern, and trustworthy. It's exactly who we are now." },
            { title: "Design", description: "Bold, modern, and trustworthy. It's exactly who we are now." },
            { title: "Code", description: "Bold, modern, and trustworthy. It's exactly who we are now." },
            { title: "Sound", description: "Bold, modern, and trustworthy. It's exactly who we are now." }
        ],
        testimonial: {
            quote: "Bold, modern, and trustworthy. It's exactly who we are now.",
            author: "James Wilson, PM"
        },
        colors: ["#3B82F6", "#1E293B", "#FFFFFF", "#94A3B8"],
        typography: "SF Rounded",
        gallery: [
            "/images/Medrescue/2.webp", // Abstract 3D shapes
            "/images/Medrescue/3.webp", // Neon fluid
            "/images/Medrescue/4.webp", // Tech interface
            "/images/Medrescue/5.webp"  // Cyberpunk city
        ]
    }
];
