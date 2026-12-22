import Mehh from "../assets/mehh.jpeg";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const HeroSection = () => {
  useGSAP(() => {
    gsap.to(".radar-wave", {
      scale: 3,
      opacity: 0,
      duration: 0.8,
      repeat: -1,
      ease: "power1.out",
      stagger: 0.9,
    });

    gsap.to(".hero-btn", {
      x: -5,
      duration: 0.6,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.from(".hero-heading h1", {
      y: 80,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      stagger: 0.5,
    });
    gsap.to(".hero-image", {
      y: -8,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".hero-badge", {
      rotation: 18,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  });

  return (
    <section id="home"  className="min-h-[85vh] overflow-x-hidden flex flex-col lg:flex-row items-center px-4 sm:px-6 md:px-8 lg:px-[35px] py-8 md:py-10 lg:py-12 gap-8 md:gap-10 lg:gap-12 text-white">
      <div className="w-full lg:w-[60%] flex flex-col items-start">
        <div className="flex items-center">
          <p className="text-[9px] md:text-[11px] tracking-[3px] uppercase text-gray-400 mb-3 flex items-center">
            <span className="relative w-[6px] h-[6px] mr-2 inline-flex">
              <span className="absolute inset-0 rounded-full bg-orange-500"></span>
              <span className="radar-wave absolute inset-0 rounded-full bg-orange-500"></span>
              <span className="radar-wave absolute inset-0 rounded-full bg-orange-500"></span>
            </span>
            Independent Full-Stack Developer · Pakistan
          </p>
        </div>

        <div className="hero-heading uppercase font-bold leading-[0.84] tracking-[-3px] mb-6 md:mb-8">
          <h1 className="text-[clamp(48px,8vw,115px)]">Full Stack</h1>

          <h1 className="text-[clamp(48px,8vw,115px)] text-pink-500">Web</h1>

          <h1 className="flex items-end gap-[2px] text-pink-500 text-[clamp(48px,8vw,115px)]">
            Developer
            <span className="relative inline-flex items-center justify-center text-[28px] sm:text-[32px] lg:text-[40px] text-orange-500 mr-2">
              ●
              <span className="radar-wave absolute inset-0 text-orange-500">
                ●
              </span>
              <span className="radar-wave absolute inset-0 text-orange-500">
                ●
              </span>
            </span>
          </h1>
        </div>

        <div className="leading-[20px]">
          <h4 className="m-0 text-gray-300 text-[13px] sm:text-sm md:text-[15px] lg:text-[16px] max-w-[480px]">
            Thoughtful code. Bold visuals.
          </h4>

          <h4 className="m-0 text-gray-300 text-[13px] sm:text-sm md:text-[15px] lg:text-[16px] max-w-[480px]">
            <span className="text-orange-400">Websites</span> made to move
            people.
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-4 md:gap-6 mt-6 md:mt-9">
          <button className="hero-btn cursor-pointer bg-orange-500 hover:bg-pink-500 text-white px-4 py-3 md:px-5 md:py-4 text-xs md:text-sm uppercase tracking-wider">
            Explore My Work ↗
          </button>

          <p className="text-gray-400 text-xs md:text-sm uppercase tracking-wider border-b border-gray-500 pb-2 cursor-pointer">
            A little about me ↗
          </p>
        </div>
      </div>

      <div className="w-full lg:w-[40%] flex justify-center lg:justify-end">
        <div className="hero-image w-full max-w-[420px] aspect-[4/5] overflow-visible relative">
          <img
            src={Mehh}
            alt="Developer portrait"
            className="w-full h-full object-cover object-center"
          />

          <div className="hero-badge absolute top-8 right-[-15px] md:right-[-20px] w-[75px] h-[75px] md:w-[90px] md:h-[90px] rounded-full bg-gradient-to-br from-[#86EFAC] to-[#047857] flex items-center justify-center rotate-12 shadow-lg z-10">
            <p className="text-black text-[9px] md:text-[10px] font-semibold uppercase tracking-[1px] md:tracking-[2px] text-center leading-[16px]">
              Good Ideas
              <br />
              Go Live ↗
            </p>
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-[#171117]/50 via-transparent to-transparent pointer-events-none"></div>

          <div className="absolute bottom-3 left-3">
            <p className="text-[9px] sm:text-[11px] tracking-[2px] md:tracking-[3px] uppercase text-gray-300">
              AVAILABLE FOR SELECT PROJECTS
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
