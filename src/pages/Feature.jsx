import React, { useRef } from "react";
import gsap from "gsap";

const Feature = () => {
  const videoRef1 = useRef(null);
  const videoRef2 = useRef(null);
  const videoRef3 = useRef(null);

  const play = (ref) => ref.current?.play();

  const pause = (ref) => {
    if (!ref.current) return;
    ref.current.pause();
    ref.current.currentTime = 0;
  };

  // Tilt only on desktop
  const tiltCard = (e, container) => {
    if (window.innerWidth < 1024) return;

    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    gsap.to(container, {
      rotateX,
      rotateY,
      transformPerspective: 1000,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const resetTilt = (container) => {
    gsap.to(container, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: "power3.out",
    });
  };

  return (
    <div className="min-h-screen w-full">

      {/* ================= HEADER ================= */}
      <div className="px-6 md:px-10 py-10">
        <h1 className="font-extrabold text-gray-900 text-xl md:text-2xl">
          Explore Zentry's Native Products
        </h1>

        <p className="max-w-xl text-base md:text-lg font-semibold text-gray-500 mt-3">
          Zentry brings together human experience, agentic AI, and living data,
          unlocking new dimensions of value creation, monetization, and distribution.
        </p>
      </div>

      {/* ================= FIRST BLOCK ================= */}
      <div className="w-full px-6 md:px-10 pb-10">
        <div className="flex flex-col lg:flex-row bg-gray-300 rounded-2xl p-6 md:p-10 gap-8 items-center">

          {/* TEXT */}
          <div className="w-full lg:w-2/3">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight">
              zDATA
            </h1>

            <p className="mt-4 text-base md:text-lg text-gray-700 max-w-xl">
              A data layer turning human data into user-owned meta-contextual
              intelligence and domain specific knowledge for AI systems.
            </p>
          </div>

          {/* ROTATED VIDEO */}
          <div className="w-full lg:w-1/3 h-[250px] md:h-[300px] lg:h-[350px] flex items-center justify-center">
            <div className="relative w-full h-full overflow-hidden rounded-xl bg-black flex items-center justify-center">

              <video
                ref={videoRef1}
                src="/video/feature-4.mp4"
                muted
                loop
                playsInline
                onMouseEnter={() => play(videoRef1)}
                onMouseLeave={() => pause(videoRef1)}
                className="absolute  origin-center h-auto w-full object-contain transition-transform duration-300 hover:scale-105"
              />

            </div>
          </div>
        </div>
      </div>

      {/* ================= SECOND BLOCK ================= */}
      <div className="w-full  md:px-10 pb-20">
        <div className="flex flex-col lg:flex-row  rounded-2xl p-6 md:p-10 gap-8">

          {/* LEFT VIDEO */}
          <div className="w-full lg:w-1/2 h-[300px] md:h-[400px] lg:h-[600px]">
            <div
              className="relative w-full h-full overflow-hidden rounded-xl bg-black"
              onMouseMove={(e) => tiltCard(e, e.currentTarget)}
              onMouseLeave={(e) => {
                resetTilt(e.currentTarget);
                pause(videoRef2);
              }}
              onMouseEnter={() => play(videoRef2)}
            >
              <div className="absolute z-50 text-white font-extrabold p-5">
                <h1 className="text-4xl md:text-6xl lg:text-7xl">RADIANT</h1>
                <p className="w-3/4 md:w-1/2 text-sm md:text-base">
                  The game-of-games portal where every moment of play turns into rewards
                  and high-value gaming data.
                </p>
              </div>

              <video
                ref={videoRef2}
                src="/video/feature-1.mp4"
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* RIGHT VIDEO */}
          <div className="w-full lg:w-1/2 h-[300px] md:h-[400px] lg:h-[600px]">
            <div
              className="relative w-full h-full overflow-hidden rounded-xl bg-black"
              onMouseMove={(e) => tiltCard(e, e.currentTarget)}
              onMouseLeave={(e) => {
                resetTilt(e.currentTarget);
                pause(videoRef3);
              }}
              onMouseEnter={() => play(videoRef3)}
            >
              <div className="absolute z-50 text-white font-extrabold p-5">
                <h1 className="text-4xl md:text-6xl lg:text-7xl">ZIGMA</h1>
                <p className="w-3/4 md:w-1/2 text-sm md:text-base">
                  An experience blend of NFT agentic AI and community IP,
                  redefining entertainment primitives.
                </p>
              </div>

              <video
                ref={videoRef3}
                src="/video/feature-2.mp4"
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Feature;