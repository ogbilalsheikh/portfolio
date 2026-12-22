import { useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useGSAP(() => {
    gsap.to(".radar-wave", {
      scale: 3,
      opacity: 0,
      duration: 2,
      repeat: -1,
      stagger: 0.9,
      ease: "power1.out",
    });
  });

  const navLinks = [
    ["Home", "01", "#home"],
    ["Work", "03", "#work"],
    ["Details", "04", "#details"],
    ["About", "05", "#about"],
    ["Contact", "06", "#contact"],
  ];

  return (
    <header className="relative z-50 w-full px-4 sm:px-6 md:px-8 lg:px-[35px]">
      <nav className="flex items-center justify-between py-5">
        <a href="#home" className="flex items-center gap-3">
          <div className="w-[55px] h-[55px] border border-white rounded-full flex items-center justify-center shrink-0">
            <h1 className="text-[20px] text-white font-semibold flex items-end gap-1">
              BS
              <span className="relative inline-flex items-center justify-center text-[13px] sm:text-[15px] lg:text-[15px] text-orange-500">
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

          <span className="text-sm font-medium text-white">Bilal Sheikh</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(([name, number, link]) => (
            <a
              key={number}
              href={link}
              className="text-sm text-white/60 transition-colors duration-300 hover:text-white"
            >
              {name}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:flex items-center gap-3 rounded-full border border-white/20 px-5 py-3 text-sm text-white transition-all duration-300 hover:border-[#ff713f] hover:bg-[#ff713f]"
        >
          Let's Talk
          <span>↗</span>
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="relative z-[60] flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-label="Toggle menu"
        >
          <span
            className={`h-[2px] w-6 bg-white transition-all duration-300 ${
              menuOpen ? "translate-y-[4px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-[2px] w-6 bg-white transition-all duration-300 ${
              menuOpen ? "-translate-y-[4px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      <div
        className={`fixed inset-0 z-50 flex flex-col justify-center bg-[#100e10] px-8 transition-transform duration-500 md:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-12">
          <p className="text-xs tracking-[4px] text-[#ff713f]">NAVIGATION</p>
        </div>

        <div className="flex flex-col gap-7">
          {navLinks.map(([name, number, link]) => (
            <a
              key={number}
              href={link}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-5 border-b border-white/10 pb-5"
            >
              <span className="text-xs text-[#ff713f]">{number}</span>

              <span className="text-3xl font-medium text-white transition-colors duration-300 hover:text-pink-500">
                {name}
              </span>
            </a>
          ))}
        </div>

        <a
          href="#contact"
          onClick={() => setMenuOpen(false)}
          className="mt-12 flex w-fit items-center gap-3 rounded-full bg-[#ff713f] px-6 py-4 text-sm font-medium text-white"
        >
          Let's Talk
          <span>↗</span>
        </a>
      </div>
    </header>
  );
}

export default Header;
