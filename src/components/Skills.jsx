import React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Asterisk } from "lucide-react";

gsap.registerPlugin(useGSAP);

const Skills = () => {
  const skills = [
    "HTML / CSS",
    "JavaScript",
    "React JS",
    "Tailwind CSS",
    "Mongo DB",
    "Node JS",
  ];

  useGSAP(() => {
    gsap.to(".skills-track", {
      xPercent: -50,
      duration: 10,
      ease: "none",
      repeat: -1,
    });
  });

  return (
    <section id="skills" className="w-full py-4 overflow-hidden text-white">
      <div className="overflow-hidden border-y border-gray-700 py-6">
        <div className="skills-track flex w-max">
          {[...skills, ...skills].map((skill, index) => (
            <div
              key={index}
              className="flex items-center gap-10 px-10 shrink-0"
            >
              <span className="text-orange-500 text-5xl font-light">
                <Asterisk size={42} className="text-orange-500" />
              </span>

              <h2 className="text-[20px] md:text-[30px] font-bold uppercase  whitespace-nowrap hover:text-pink-500 transition-colors duration-300 cursor-default">
                {skill}
              </h2>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
