import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const details = [
  {
    number: "01",
    title: "THOUGHTFULLY BY DEFAULT",
    description:
      "Every pixel has a purpose. Every interaction feels natural. Nothing is here just for decoration.",
  },
  {
    number: "02",
    title: "BUILT FOR REAL LIFE",
    description:
      "Beautiful experiences that work seamlessly across devices, screens and everyday situations.",
  },
  {
    number: "03",
    title: "THE DETAILS MATTER",
    description:
      "From subtle animations to carefully crafted layouts, the little things make the biggest difference.",
  },
];

const SmallDetails = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
          once: false,
        },
      });

      tl.from(".details-label", {
        x: -30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      })

        .from(
          ".details-heading",
          {
            y: 60,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: "power4.out",
          },
          "-=0.3",
        )

        .from(
          ".details-about",
          {
            x: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.7",
        )

        .from(
          ".detail-row",
          {
            y: 60,
            opacity: 0,
            duration: 0.9,
            stagger: 0.25,
            ease: "power4.out",
          },
          "-=0.5",
        )

        .from(
          ".details-bottom",
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.3",
        );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="details"
      className="relative overflow-hidden bg-[#f5f2eb] text-[#171717] px-4 sm:px-6 md:px-8 lg:px-10 py-12 sm:py-14 md:py-16 lg:py-10"
    >
      <div className="w-full px-1 sm:px-2 lg:px-4">
        <div className="details-label flex items-center justify-between mb-12 sm:mb-16 md:mb-20">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />

            <span className="text-[9px] sm:text-[10px] md:text-xs tracking-[0.2em] sm:tracking-[0.25em] font-medium uppercase">
              The philosophy
            </span>
          </div>

          <span className="text-[9px] sm:text-[10px] md:text-xs text-neutral-500 tracking-widest">
            ( 04 — THE DETAILS )
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 sm:gap-14 md:gap-16 lg:gap-20">
          <div className="min-w-0">
            <h2 className="work-heading text-[clamp(40px,6vw,90px)] font-bold uppercase leading-[0.9] tracking-tighter">
              <span className="details-heading block">SMALL</span>

              <span className="details-heading block">DETAILS.</span>

              <span className="details-heading block text-[#ff713f]">BIG</span>

              <span className="details-heading block">FEELING.</span>
            </h2>

            <div className="details-about mt-8 sm:mt-10 md:mt-12 max-w-xs">
              <p className="text-sm sm:text-base md:text-[16px] text-neutral-500 leading-7">
                Great design isn't always about what you see. It's about what
                you feel when everything just works.
              </p>
            </div>

            <div className="details-about mt-8 sm:mt-10 md:mt-12 flex items-center gap-4">
              <div className="w-12 h-[1px] bg-orange-500 shrink-0" />

              <span className="text-[10px] sm:text-xs md:text-[12px] tracking-[0.2em] uppercase text-neutral-500">
                Design with intention
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center min-w-0">
            {details.map((item) => (
              <div
                key={item.number}
                className="detail-row group border-t border-neutral-300 py-7 sm:py-8 md:py-9 lg:py-11 cursor-default"
              >
                <div className="flex items-start justify-between gap-3 sm:gap-5">
                  <div className="flex gap-4 sm:gap-5 md:gap-8 min-w-0">
                    <span className="details-number text-[10px] sm:text-xs text-orange-500 mt-1 shrink-0">
                      {item.number}
                    </span>

                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-sm md:text-[18px] font-semibold tracking-wide uppercase transition-colors duration-300 group-hover:text-orange-500">
                        {item.title}
                      </h3>

                      <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-[16px] text-gray-500 leading-6 sm:leading-7 max-w-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full border border-neutral-300 flex items-center justify-center transition-all duration-500 group-hover:bg-orange-500 group-hover:border-orange-500 group-hover:rotate-45">
                    <span className="text-[26px] font-light leading-none flex items-center justify-center transition-colors duration-300 group-hover:text-white">
                      +
                    </span>
                  </div>
                </div>
              </div>
            ))}

            <div className="border-t border-neutral-300" />
          </div>
        </div>

        <div className="details-bottom mt-10 sm:mt-12 md:mt-9 flex justify-between items-center gap-4">
          <span className="text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.15em] sm:tracking-[0.2em] uppercase text-neutral-400">
            Crafted with purpose.
          </span>

          <span className="text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.15em] sm:tracking-[0.2em] uppercase text-neutral-400">
            2026 © BS
          </span>
        </div>
      </div>
    </section>
  );
};

export default SmallDetails;
