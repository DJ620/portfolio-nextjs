"use client";
import { useRef, useEffect } from "react";
import { useInView } from "framer-motion";
import { roboto } from "../../../public/Assets/Fonts";

const About = () => {
  const ref = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(ref, {once: true});

  // useEffect(() => {
  //   console.log({isInView})
  // }, [isInView]);

  return (
    <div id="About">
      <div
        className="px-8 pt-16 md:px-16 lg:px-32 contain-section relative"
      >
        <h1 className={`pb-10 text-4xl font-bold text-cyan-700 header-slide ${isInView && "slide-in-left"}`} ref={ref}>ABOUT</h1>
        <div className={`space-y-5 text-base ${roboto.className} ${isInView && "slide-in-up"}`}>
          <p>
            I'm a senior front end developer with 5+ years of experience. At
            InvestCloud I grew from junior to senior, building their
            self-directed trading platform and taking it live with clients.
          </p>
          <p>
            Before coding, I was an actor in New York (and a singing server at
            Ellen's Stardust Diner). I moved into development through UCLA
            Extension's full stack bootcamp, and I still care just as much about
            how something feels to the person using it. Off the clock, I build
            things like DJ's Wordle.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
