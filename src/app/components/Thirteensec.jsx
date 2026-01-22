
import React from "react";
import { Instagram, X } from "lucide-react";
import Container from "../components/Container";

const Thirteensec = () => {
  const team = [
    {
      name: "Brooklyn Simmons",
      profession: "Creative Designer",
      image: "/images/teammem1.webp",
      instagram: "https://instagram.com/",
      twitter: "https://twitter.com/",
    },
    {
      name: "Ralph Edwards",
      profession: "Creative Designer",
      image: "/images/teammem2.webp",
      instagram: "https://instagram.com/",
      twitter: "https://twitter.com/",
    },
    {
      name: "Darlene Robertson",
      profession: "Creative Designer",
      image: "/images/teammem3.webp",
      instagram: "https://instagram.com/",
      twitter: "https://twitter.com/",
    },
  ];

  return (
    <div className=" mt-18 sm:mt-0">
      <h2 className="text-[#3D4048] text-center text-5xl font-bold mb-14">Meet Our Team</h2>

      <Container>
        <div className="px-4 md:px-0 ">
        <div className="flex flex-wrap justify-start -mx-4">
          {team.map((member, index) => (
            <div
              key={index}
              className="group relative px-4 mb-8 w-full sm:w-1/1 md:w-1/2 lg:w-1/3 transition-transform duration-500 hover:scale-[1.02]"
            >
              {/* Image Section */}
              <div className="relative bg-[#6958CC] w-full h-[400px] overflow-hidden rounded-[30px]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover rounded-[30px]"
                />

                {/* Purple Shadow (under image) */}
                <div className="absolute bottom-0 left-0 w-full h-[150px] bg-gradient-to-t from-[#6958CC]/80 via-[#6958CC]/40 to-transparent pointer-events-none"></div>

                {/* Hover social icons */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <a
                    href={member.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white w-12 h-12 flex items-center justify-center rounded-xl hover:bg-gray-200 transition"
                  >
                    <X className="w-5 h-5 text-black" />
                  </a>
                  <a
                    href={member.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white w-12 h-12 flex items-center justify-center rounded-xl hover:bg-gray-200 transition"
                  >
                    <Instagram className="w-5 h-5 text-black" />
                  </a>
                </div>
              </div>

              {/* Name + Profession */}
              <div className="text-center mt-5 py-4 text-[#3D4048]">
                <h4 className="text-black text-2xl font-bold">{member.name}</h4>
                <p className="text-[#3D4048] text-xl mt-2">{member.profession}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
        </Container>
    </div>
  );
};

export default Thirteensec;
