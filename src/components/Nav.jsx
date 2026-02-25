import React, { useEffect, useRef, useState } from "react";
import { CiLocationArrow1 } from "react-icons/ci";
import gsap from "gsap";

const links = ["PRODUCTS", "MENU", "ABOUT", "CONTACT", "ZENTRY"];

const Nav = () => {
  const navRef = useRef(null);
  const progressRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const nav = navRef.current;
    let lastY = window.scrollY;

    // ENTRY
    gsap.fromTo(nav, { y: -80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 });

    // SCROLL HIDE / SHOW
    const onScroll = () => {
      const y = window.scrollY;
      const diff = y - lastY;

      if (y < 80) gsap.to(nav, { y: 0, duration: 0.3 });
      else if (diff > 6) gsap.to(nav, { y: -90, duration: 0.3 });
      else if (diff < -6) gsap.to(nav, { y: 0, duration: 0.3 });

      // PROGRESS LINE
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const progress = y / h;
      gsap.to(progressRef.current, { scaleX: progress, duration: 0.1 });

      // SCROLL SPY (detect section)
      const sections = document.querySelectorAll("section");
      sections.forEach((sec, i) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top < window.innerHeight / 2 && rect.bottom > window.innerHeight / 2) {
          setActive(i);
        }
      });

      lastY = y;
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ===== Magnetic Hover =====
  const magnetic = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(el, {
      x: x * 0.25,
      y: y * 0.25,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const resetMagnetic = (e) => {
    gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.4 });
  };

  // ===== Liquid Underline =====
  const underline = (e, enter) => {
    const line = e.currentTarget.querySelector("span");
    gsap.to(line, {
      width: enter ? "100%" : "0%",
      duration: 0.35,
      ease: "power3.out",
    });
  };

  return (
    <>
      {/* ===== Scroll Progress Line ===== */}
      <div
        ref={progressRef}
        className="fixed top-0 left-0 h-[2px] w-full bg-linear-to-r from-cyan-400 via-purple-500 to-blue-500 origin-left scale-x-0 z-1000"
      />

      <div ref={navRef} className="fixed top-0 left-0 w-full z-999 flex justify-center px-4">
        <div className="w-full max-w-[1200px] mt-3 rounded-2xl bg-gray-900/70 backdrop-blur-md shadow-xl border border-white/5">

          <div className="h-16 flex items-center justify-between px-4 md:px-6">

            {/* LEFT */}
            <div className="flex items-center gap-3">
              <img className="w-9 md:w-10" src="/img/logo.png" alt="logo" />

              <button className="hidden sm:flex items-center gap-2 h-9 px-4 rounded-xl bg-blue-200 text-black text-sm font-medium">
                PRODUCTS <CiLocationArrow1 />
              </button>
            </div>

            {/* DESKTOP LINKS */}
            <div className="hidden md:flex items-center gap-6 text-white text-sm">
              {links.map((item, i) => (
                <h1
                  key={i}
                  onMouseMove={magnetic}
                  onMouseLeave={(e) => {
                    resetMagnetic(e);
                    underline(e, false);
                  }}
                  onMouseEnter={(e) => underline(e, true)}
                  className={`relative cursor-pointer transition ${
                    active === i ? "text-cyan-400" : ""
                  }`}
                >
                  {item}
                  <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-white"></span>
                </h1>
              ))}
            </div>

            {/* MOBILE BUTTON */}
            <div className="md:hidden">
              <button onClick={() => setOpen(!open)} className="text-white text-xl">
                ☰
              </button>
            </div>
          </div>

          {/* MOBILE MENU */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ${
              open ? "max-h-60 py-4" : "max-h-0"
            }`}
          >
            <div className="flex flex-col items-center gap-4 text-white text-sm">
              {links.map((item, i) => (
                <span key={i}>{item}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Nav;