import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const skills = [
  "React.js",
  "JavaScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "GSAP",
  "Tailwind CSS",
];

const AboutSection = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(".about-label", {
        x: -30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      })
        .from(
          ".about-heading",
          {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power4.out",
          },
          "-=0.3",
        )
        .from(
          ".about-content",
          {
            x: 35,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.5",
        )
        .from(
          ".about-bottom",
          {
            y: 15,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.3",
        );
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="about-section relative w-full overflow-hidden bg-[#100e10] text-white px-4 sm:px-6 md:px-8 lg:px-[35px] py-10 sm:py-12 md:py-14 lg:py-16"
    >
      <div className="w-full px-1 sm:px-2 lg:px-4">
        <div className="about-label flex justify-between items-center mb-10 sm:mb-12 md:mb-14">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />

            <span className="text-[10px] sm:text-[12px] tracking-[0.2em] uppercase text-gray-400">
              A little about me
            </span>
          </div>

          <span className="text-[10px] sm:text-[12px] tracking-widest text-gray-500">
            ( 05 — WHO I AM )
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-9 sm:gap-10 lg:gap-14 items-start">
          <div className="min-w-0">
            <h2 className="text-[clamp(40px,6vw,90px)] font-bold uppercase leading-[0.9] tracking-tighter">
              <span className="about-heading block">LET THE</span>

              <span className="about-heading block">WORK</span>

              <span className="about-heading block text-[#ec579a]">
                SPEAK<span className="text-orange-500">.</span>
              </span>
            </h2>

            <div className="about-content mt-6 sm:mt-7 flex items-center gap-3">
              <div className="w-9 h-[1px] bg-orange-500 shrink-0" />

              <span className="text-[9px] sm:text-xs uppercase tracking-[0.2em] text-gray-400">
                Full Stack Developer
              </span>
            </div>
          </div>

          <div className="about-content min-w-0">
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-orange-400">
              Behind the pixels
            </span>

            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold leading-tight tracking-tight mt-3">
              Turning ideas into
              <span className="text-[#ec579a]"> digital </span>
              experiences.
            </h3>

            <p className="text-sm sm:text-[15px] text-gray-400 leading-6 sm:leading-7 mt-4">
              Hey, I'm Bilal Sheikh — a Full Stack Developer passionate about
              building modern, interactive, and user-focused web experiences.
              <br />
              <br />I combine thoughtful UI design with powerful development to
              create websites that not only look beautiful but also work
              seamlessly. From frontend interfaces to backend functionality, I
              focus on making every detail meaningful.
            </p>

            <div className="flex flex-wrap gap-2 mt-5">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 border border-white/10 rounded-full text-[10px] sm:text-xs text-gray-400 transition-all duration-300 hover:border-orange-500 hover:text-orange-500"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="about-bottom mt-10 sm:mt-12 md:mt-14 border-t border-white/10 pt-5 flex justify-between items-center gap-4">
          <span className="text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.15em] sm:tracking-[0.2em] uppercase text-neutral-500">
            Design. Develop. Deliver.
          </span>

          <span className="text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.15em] sm:tracking-[0.2em] uppercase text-neutral-500">
            2026 © BS
          </span>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
