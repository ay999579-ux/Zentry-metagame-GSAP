import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const clipRef = useRef(null);

  useEffect(() => {
    const el = clipRef.current;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=1000",
        scrub: true,
        pin: true,
        anticipatePin: 1,
      },
    });

  
    tl.fromTo(
      el,
      {
        width: "30vw",
        height: "60vh",
        borderRadius: "1.5rem",
      },
      {
        width: "100vw",
        height: "100vh",
        borderRadius: 0,
        ease: "power2.out",
      }
    );

    // TITLE PARALLAX
    gsap.to(".about-title", {
      y: -120,
      opacity: 0,
      scrollTrigger: {
        trigger: "#about-section",
        start: "top top",
        end: "bottom center",
        scrub: true,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div
      id="about-section"
      className="relative min-h-screen w-screen overflow-x-hidden "
    >
      {/* TOP TEXT */}
      <div className="relative mt-36 flex flex-col items-center gap-6">
        <h2 className="text-sm uppercase tracking-widest text-black">
          Welcome to Zentry
        </h2>

        <div className="about-title text-center text-4xl md:text-[6rem] font-black uppercase leading-[0.8] text-black">
          HumΛИ life powers <br /> AI <br />
          ΛИd Λi expΛИds <br /> humΛИ poteИtiΛl.
        </div>
      </div>

      {/* EXPANSION SECTION */}
      <div
        id="clip"
        className="h-screen w-screen flex items-center justify-center overflow-visible"
      >
        <div
          ref={clipRef}
          className="relative overflow-hidden rounded-3xl shadow-2xl"
          style={{ width: "30vw", height: "60vh" }} // initial size
        >
          <img
            src="/img/about.webp"
            alt="Background"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>

      {/* BOTTOM TEXT */}
      <div className="h-[80vh] flex items-center justify-center text-center px-6">
        <p className="max-w-2xl text-gray-600 text-lg">
          The Game of Games begins — your life becomes an epic MMORPG.
          Zentry unites every player from countless platforms,
          creating a new digital universe where imagination expands beyond limits.
        </p>
      </div>
    </div>
  );
};

export default About;