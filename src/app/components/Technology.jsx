"use client";
import React, { useEffect } from 'react';
import { gsap } from 'gsap';

const TechMarquee = () => {
  const technologies = [
    { name: 'Next.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
    { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
    { name: 'Tailwind CSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
    { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
    { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
    { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
    { name: 'Firebase', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
    { name: 'AWS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
    { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
    { name: 'Git', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
    { name: 'GitHub', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
    { name: 'Redux', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg' },
    { name: 'GraphQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg' },
    { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
    { name: 'HTML5', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
    { name: 'CSS3', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
    { name: 'Figma', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' }
  ];

  const row1 = technologies.slice(0, 7);
  const row2 = technologies.slice(7, 14);
  const row3 = technologies.slice(14, 20);

  useEffect(() => {
    gsap.to('.marquee-row-1', {
      x: '-50%',
      duration: 30,
      ease: 'none',
      repeat: -1,
    });

    gsap.fromTo('.marquee-row-2',
      { x: '-50%' },
      {
        x: '0%',
        duration: 30,
        ease: 'none',
        repeat: -1,
      }
    );

    gsap.to('.marquee-row-3', {
      x: '-50%',
      duration: 30,
      ease: 'none',
      repeat: -1,
    });
  }, []);

  const TechLogo = ({ tech }) => (
    <div className="flex items-center gap-3 mx-8 md:mx-12 group cursor-default">
      <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center group-hover:scale-110 group-hover:shadow-md transition-all duration-300">
        <img 
          src={tech.logo} 
          alt={tech.name}
          className="h-8 w-8 object-contain"
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
      </div>
      <span className="text-gray-500 font-medium text-lg whitespace-nowrap group-hover:text-[#053b5b] transition-colors">
        {tech.name}
      </span>
    </div>
  );

  return (
    <div className="py-24 bg-[#FDFCFF] relative overflow-hidden">
      {/* Fade Masks */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#FDFCFF] to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#FDFCFF] to-transparent z-10 pointer-events-none"></div>

      <div className="text-center mb-16">
        <span className="text-[#053b5b] font-bold tracking-widest uppercase text-sm">Tech Stack</span>
        <h2 className="text-3xl md:text-4xl font-bold text-[#111] mt-2">Powered by Modern Tech</h2>
      </div>

      <div className="w-full space-y-12">
        {/* Row 1 */}
        <div className="relative w-full overflow-hidden">
          <div className="marquee-row-1 flex w-max">
            {[...row1, ...row1, ...row1, ...row1].map((tech, idx) => (
              <TechLogo key={`row1-${idx}`} tech={tech} />
            ))}
          </div>
        </div>

        {/* Row 2 */}
        <div className="relative w-full overflow-hidden">
          <div className="marquee-row-2 flex w-max">
            {[...row2, ...row2, ...row2, ...row2].map((tech, idx) => (
              <TechLogo key={`row2-${idx}`} tech={tech} />
            ))}
          </div>
        </div>

        {/* Row 3 */}
        <div className="relative w-full overflow-hidden">
          <div className="marquee-row-3 flex w-max">
            {[...row3, ...row3, ...row3, ...row3].map((tech, idx) => (
              <TechLogo key={`row3-${idx}`} tech={tech} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechMarquee;