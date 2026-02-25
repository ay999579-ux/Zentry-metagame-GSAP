import React, { useEffect, useRef, useState } from "react";
import Button from "../components/Button";
import { CiLocationArrow1 } from "react-icons/ci";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Loader from "../components/Loader";

gsap.registerPlugin(ScrollTrigger);



const Hero = () => {
    const [currentIndex, setCurrentIndex] = useState(1);
    const [hasClicked, setHasClicked] = useState(false);
    const [isLoading, setIsLoading] = useState(true)
    const [loadedVideos, setLoadedVideos] = useState(0)

    const totalVideos = 4;
    const nextVdRef = useRef(null);
    const currentVdRef = useRef(null)

    const handelMiniVdClick = () => {
        setHasClicked(true);

        setCurrentIndex((prev) =>
            prev >= totalVideos ? 1 : prev + 1
        );
    };

    const getVideoSrc = (idx) => `/video/hero-${idx}.mp4`;
    
    const handleVideoLoad = ()=>{
        setLoadedVideos((prev)=> prev + 2)
    }
    //loader
    useEffect(()=>{
       if(loadedVideos >= totalVideos  ){
        setIsLoading(false)
       }
    },[loadedVideos])

    // gsap start for center video Animation 
    useEffect(() => {

        if (hasClicked) {
            const tl = gsap.timeline()



            tl.set('#next-video', { visibility: 'visible' })

                .to('#next-video', {
                    transformOrigin: 'center center',
                    scale: 1,
                    width: '100%',
                    height: '100%',
                    duration: 1,
                    ease: 'power1.inOut',
                    onStart: () => nextVdRef.current.play(),
                }, '-=0.3')

                .from('#current-video', {
                    transformOrigin: 'center center',
                    opacity: 0,
                    duration: 0.3,
                    ease: 'power1.inOut'
                })
        }

    }, [currentIndex, hasClicked])

    useEffect(() => {
        gsap.set('#video-frame', {
            clipPath: 'polygon(14% 0%, 72% 0%, 90% 90%, 0% 100%)',
            borderRadius: '0 0 40% 10%',
            duration: 1,
        })

        gsap.from('#video-frame', {
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
            borderRadius: '0 0 0 0',
            ease: 'power1.inOut',
            scrollTrigger: {
                trigger: '#video-frame',
                start: 'center center',
                end: 'bottom center',
                scrub: true,

            }
        })
        gsap.from("#gamming", {
            y: 40,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: "#video-frame",
                start: "top 70%",
                end: "top 40%",
                scrub: true,
            }
        });
    }, [])


    return (
        <div className="text-white h-screen flex items-center justify-center  relative ">
           {isLoading && (
              <div className="flex items-center justify-center absolute z-100 bg-blue-100 h-full w-full  overflow-hidden ">
               <Loader/>
              </div>
           )}
            <div id="video-frame"
                className="overflow-hidden  z-10 "
            >

                {/* minvideo */}
                <div
                    onClick={handelMiniVdClick} className="cursor-pointer scale-50 opacity-20 transition-all duration-500 ease-in hover:scale-60 hover:opacity-100 absolute z-20  overflow-hidden w-[50vh] h-[50vh]  top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <video
                        id="next-video"
                        ref={nextVdRef}
                        src={getVideoSrc(currentIndex)}
                        autoPlay
                        loop
                        muted
                        onLoadedData={handleVideoLoad}
                        className="absolute inset-0 h-full w-full rounded-3xl object-cover object-bottom-left"
                    />
                </div>


                {/* herovideo */}
                <div className="z-50  inset-0 w-screen h-screen overflow-hidden" >
                    <video
                        id="current-video"
                        className="w-full h-full object-cover"
                        ref={currentVdRef}
                        src={getVideoSrc(currentIndex)}
                        autoPlay
                        loop
                        muted
                        onLoadedData={handleVideoLoad}
                    />
                </div>
            </div>

            {/* Gaming text */}

            <div className="absolute inset-0  z-91 flex items-end justify-end p-5 isolate pointer-events-none   text-yellow-500   mix-blend-difference  ">
                <h1
                    id="gamming"
                    className="text-[10vh] font-extrabold tracking-[-5px]
              
                "
                >
                    GΛMIИG
                </h1>
            </div>

            {/* top text */}
            <div className="absolute z-10 top-5  w-full flex justify-center flex-col items-center ">
                <h1
                    id="top"
                    className=" font-extrabold leading-none text-center text-[clamp(32px,10vw,180px)] tracking-[-0.03em] sm:tracking-[-0.04em] md:tracking-[-0.05em]  transform-gpu
                  "
                >
                    REDEFIИE
                </h1>
                <div className="  md:w-83 lg:w-165">
                    <p>Enter the Metagame Layer</p>
                    <p>Unleash the play Economy</p>
                </div>
            </div>

            {/* watch trailar Button */}
            <div className="absolute  z-10 md:top-40 md:left-110 lg:top-45 lg:left-250">
                <Button text="Watch Trailler Now" arrow={<CiLocationArrow1 />} />
            </div>
        </div>
    );
};

export default Hero;