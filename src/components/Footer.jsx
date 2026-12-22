import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-black text-white px-4 sm:px-6 md:px-8 lg:px-[35px] pt-12 sm:pt-14 pb-6">
      <div className="w-full px-1 sm:px-2 lg:px-4">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10 md:gap-6">
          <div>
            <a
              href="#home"
              className="text-2xl sm:text-3xl font-bold tracking-tighter"
            >
              BS<span className="text-orange-500">.</span>
            </a>

            <p className="text-xs sm:text-sm text-gray-400 mt-3 max-w-xs leading-6">
              Building meaningful digital experiences through thoughtful design
              and development.
            </p>
          </div>

          <div>
            <span className="text-[9px] uppercase tracking-[0.2em] text-gray-500">
              Explore
            </span>

            <div className="flex flex-col gap-3 mt-4">
              <a
                href="#home"
                className="text-sm text-gray-400 hover:text-orange-500 transition-colors duration-300"
              >
                Home
              </a>

              <a
                href="#work"
                className="text-sm text-gray-400 hover:text-orange-500 transition-colors duration-300"
              >
                Work
              </a>

              <a
                href="#details"
                className="text-sm text-gray-400 hover:text-orange-500 transition-colors duration-300"
              >
                Details
              </a>

              <a
                href="#about"
                className="text-sm text-gray-400 hover:text-orange-500 transition-colors duration-300"
              >
                About
              </a>

              <a
                href="#contact"
                className="text-sm text-gray-400 hover:text-orange-500 transition-colors duration-300"
              >
                Contact
              </a>
            </div>
          </div>

          <div>
            <span className="text-[9px] uppercase tracking-[0.2em] text-gray-500">
              Follow me
            </span>

            <div className="flex items-center gap-5 mt-4">
              <a
                href="https://github.com/ogbilalsheikh"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-orange-500 transition-all duration-300 hover:-translate-y-1"
                aria-label="GitHub"
              >
                <svg
                  width="21"
                  height="21"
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
                className="text-gray-400 hover:text-orange-500 transition-all duration-300 hover:-translate-y-1"
                aria-label="LinkedIn"
              >
                <svg
                  width="21"
                  height="21"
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

        <div className="mt-12 sm:mt-16 pt-5 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.15em] text-gray-500">
            Designed & developed by Bilal Sheikh.
          </span>

          <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.15em] text-gray-500">
            2026 © BS — All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
