import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ContactSection = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(".contact-label", {
        x: -30,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      })
        .from(
          ".contact-heading",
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
          ".contact-content",
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
          },
          "-=0.4",
        );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative w-full overflow-hidden bg-[#191516] text-white px-4 sm:px-6 md:px-8 lg:px-[35px] py-10 sm:py-12 md:py-14 lg:py-16"
    >
      <div className="w-full px-1 sm:px-2 lg:px-4">
        <div className="contact-label flex justify-between items-center mb-10 sm:mb-12 md:mb-14">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />

            <span className="text-[10px] sm:text-[12px] tracking-[0.2em] uppercase text-gray-400">
              Let's connect
            </span>
          </div>

          <span className="text-[10px] sm:text-[12px] tracking-widest text-gray-500">
            ( 06 — CONTACT )
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-9 sm:gap-10 lg:gap-14 items-start">
          <div className="min-w-0">
            <h2 className="text-[clamp(40px,6vw,90px)] font-bold uppercase leading-[0.9] tracking-tighter">
              <span className="contact-heading block">HAVE A</span>

              <span className="contact-heading block">PROJECT</span>

              <span className="contact-heading block text-[#ec579a]">
                IN MIND
                <span className="inline-block text-orange-500 ml-2 rotate-[-400deg]">
                  ?
                </span>
              </span>
            </h2>
          </div>

          <div className="contact-content min-w-0 lg:pt-2">
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-orange-400">
              Available for opportunities
            </span>

            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold leading-tight tracking-tight mt-3">
              Let's build something
              <span className="text-[#ec579a]"> meaningful.</span>
            </h3>

            <p className="text-sm sm:text-[15px] text-gray-400 leading-6 sm:leading-7 mt-4 max-w-lg">
              I'm Bilal Sheikh, a Full Stack Developer focused on building
              modern websites, interactive interfaces and meaningful digital
              experiences. Have an idea or project? Let's talk.
            </p>

            <a
              href="mailto:your-email@example.com"
              className="inline-flex items-center gap-5 mt-7 sm:mt-9 px-6 py-4 bg-[#ff713f] text-white rounded-full text-[10px] sm:text-xs font-medium transition-all duration-300 hover:bg-[#ec579a] hover:gap-8"
            >
              LET'S TALK
              <span className="text-xl leading-none">↗</span>
            </a>
          </div>
        </div>

        <div className="contact-content grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mt-10 sm:mt-12 md:mt-14 border-t border-white/10 pt-5 sm:pt-7">
          <div>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-gray-500">
              Email
            </span>

            <a
              href="mailto:your-email@example.com"
              className="block mt-2 text-xs sm:text-sm text-gray-300 hover:text-orange-500 transition-colors duration-300"
            >
              sheikhbilal2481@hgmail.com
            </a>
          </div>

          <div>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-gray-500">
              Based in
            </span>

            <p className="mt-2 text-xs sm:text-sm text-gray-300">Pakistan</p>
          </div>

          <div>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-gray-500">
              Social
            </span>

            <div className="flex items-center gap-5 mt-3">
              <a
                href="https://github.com/ogbilalsheikh"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-gray-400 hover:text-orange-500 transition-all duration-300 hover:-translate-y-1"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-gray-400 hover:text-orange-500 transition-all duration-300 hover:-translate-y-1"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="contact-content mt-9 sm:mt-11 border-t border-white/10 pt-5 flex justify-between items-center gap-4">
          <span className="text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.15em] sm:tracking-[0.2em] uppercase text-gray-500">
            Designed & developed by Bilal Sheikh.
          </span>

          <span className="text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.15em] sm:tracking-[0.2em] uppercase text-gray-500">
            2026 © BS
          </span>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
