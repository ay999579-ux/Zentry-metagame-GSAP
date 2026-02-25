import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaDiscord, FaTwitter, FaYoutube, FaTwitch } from "react-icons/fa";
import { CiLocationArrow1 } from "react-icons/ci";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const el = footerRef.current;

    // ================= Reveal Animation =================
    gsap.fromTo(
      el.querySelectorAll(".reveal"),
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
        },
      }
    );

    // ================= Energy Line =================
    gsap.fromTo(
      ".energy-line",
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.2,
        ease: "power3.out",
        transformOrigin: "left",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
        },
      }
    );

    // ================= Parallax Background =================
    gsap.to(bgRef.current, {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative w-full h-full text-gray-300 px-6 md:px-12 pt-28 pb-12 overflow-hidden"
    >
      {/* ===== Background Image ===== */}
      <img
        ref={bgRef}
        src="/img/gallery-2.webp"
        alt="bg"
        className="absolute inset-0 w-full h-full object-cover -z-10"
      />

      {/* ===== Dark Overlay for readability ===== */}
      <div className="absolute inset-0  bg-black/70 -z-10" />

      {/* ===== Neon Energy Line ===== */}
      <div className="energy-line absolute top-0 left-0 h-[2px] w-full bg-linear-to-r from-cyan-400 via-purple-500 to-blue-500 shadow-[0_0_20px_rgba(0,255,255,0.6)]" />

      {/* ================= CONTENT ================= */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* BRAND */}
        <div className="reveal">
          <h1 className="text-3xl font-extrabold text-white tracking-widest">
            ZENTRY
          </h1>

          <p className="mt-4 text-sm text-gray-400 leading-relaxed">
            Enter the next dimension of gaming. A living universe where AI,
            players and worlds merge into one infinite metagame.
          </p>
        </div>

        {/* GAME */}
        <div className="reveal">
          <h2 className="text-white font-semibold mb-4">Game</h2>
          <ul className="space-y-2 text-sm">
            {["Play Now", "Leaderboard", "Seasons", "Rewards"].map((item) => (
              <li
                key={item}
                className="cursor-pointer hover:text-cyan-400 transition hover:drop-shadow-[0_0_8px_rgba(0,255,255,0.8)]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* ECOSYSTEM */}
        <div className="reveal">
          <h2 className="text-white font-semibold mb-4">Ecosystem</h2>
          <ul className="space-y-2 text-sm">
            {["zDATA", "RADIANT", "ZIGMA", "AI Engine"].map((item) => (
              <li
                key={item}
                className="cursor-pointer hover:text-purple-400 transition hover:drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="reveal">
          <h2 className="text-white font-semibold mb-4">Join the Metaverse</h2>

          <p className="text-sm text-gray-400 mb-5">
            Stay connected. Get updates, drops, and exclusive early access.
          </p>

          <button className="flex items-center gap-2 bg-linear-to-r from-cyan-500 to-blue-500 px-5 py-2 rounded-xl text-white text-sm font-semibold shadow-lg hover:shadow-cyan-400/40 transition">
            Enter Now <CiLocationArrow1 />
          </button>

          {/* Social */}
          <div className="flex gap-5 mt-6 text-xl">
            {[FaDiscord, FaTwitter, FaYoutube, FaTwitch].map((Icon, i) => (
              <Icon
                key={i}
                className="cursor-pointer transition transform hover:-translate-y-1 hover:text-white hover:drop-shadow-[0_0_12px_rgba(0,255,255,0.8)]"
              />
            ))}
          </div>
        </div>
      </div>

      {/* ===== Bottom ===== */}
      <div className="border-t border-gray-700 mt-16 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-400">
        <p>© {new Date().getFullYear()} Zentry Gaming. All rights reserved.</p>

        <div className="flex gap-6">
          {["Privacy", "Terms", "Security"].map((item) => (
            <span key={item} className="cursor-pointer hover:text-white transition">
              {item}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;