import React from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Spotify from "../assets/spotify.png";
import Broadway from "../assets/broadway.png";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Work = () => {
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    tl.from(".work-label", {
      x: -30,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out",
    })

      .from(
        ".work-heading",
        {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: "power4.out",
        },
        "-=0.3",
      )

      .from(
        ".work-about",
        {
          x: 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
        },
        "-=0.7",
      )

      .from(
        ".work-card",
        {
          y: 100,
          opacity: 0,
          duration: 1.2,
          stagger: 0.3,
          ease: "power4.out",
        },
        "-=0.4",
      );
  });

  const handleMouseEnter = (e) => {
    const card = e.currentTarget;
    const image = card.querySelector(".project-image");
    const arrow = card.querySelector(".project-arrow");

    gsap.to(image, {
      duration: 0.6,
      ease: "power2.out",
    });

    gsap.to(arrow, {
      x: 5,
      y: -5,
      rotation: 45,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = (e) => {
    const card = e.currentTarget;
    const image = card.querySelector(".project-image");
    const arrow = card.querySelector(".project-arrow");

    gsap.to(image, {
      scale: 1,
      duration: 0.6,
      ease: "power2.out",
    });

    gsap.to(arrow, {
      x: 0,
      y: 0,
      rotation: 0,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  return (
    <section
      id="work"
      className="work-section w-full text-white px-4 sm:px-6 md:px-8 lg:px-[35px] py-16 md:py-18 overflow-hidden"
    >
      <div className="mb-14 md:mb-20 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-end">
        <div>
          <p className="work-label text-gray-400 uppercase tracking-[3px] text-[11px] mb-1">
            A little about my work
          </p>

          <h1 className="work-heading text-[clamp(40px,6vw,90px)] font-bold uppercase leading-[0.9] tracking-tighter">
            Selected
            <br />
            <span className="text-orange-500">Works.</span>
          </h1>
        </div>

        <p className="work-about text-gray-400 text-base md:text-[16px] leading-snug max-w-lg">
          I create modern, interactive, and user-focused digital experiences.
          From clean interfaces to dynamic web applications, every project is
          built with attention to detail, thoughtful design, and smooth
          interactions. Here are some of the projects I've worked on.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 lg:gap-10 items-start">
        <div
          className="work-card min-w-0 group cursor-pointer"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="w-full overflow-hidden">
            <img
              src={Broadway}
              alt="Broadway Pizza website project"
              className="project-image w-full h-auto block"
            />
          </div>

          <div className="flex justify-between items-center mt-6 gap-4">
            <div className="min-w-0">
              <h3 className="text-lg font-bold uppercase">Broadway Pizza</h3>

              <p className="text-gray-400 text-sm mt-1">
                Modern pizza website with interactive menu and food-focused
                design.
              </p>
            </div>

            <ArrowUpRight className="project-arrow text-pink-500 shrink-0" />
          </div>
        </div>

        <div
          className="work-card min-w-0 group cursor-pointer md:mt-20"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="w-full overflow-hidden">
            <img
              src={Spotify}
              alt="Life at Spotify website project"
              className="project-image w-full h-auto block"
            />
          </div>

          <div className="flex justify-between items-center mt-6 gap-4">
            <div className="min-w-0">
              <h3 className="text-lg font-bold uppercase">Life at Spotify</h3>

              <p className="text-gray-400 text-sm mt-1">
                Immersive web experience showcasing Spotify's culture,
                creativity and people.
              </p>
            </div>

            <ArrowUpRight className="project-arrow text-pink-500 shrink-0" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
