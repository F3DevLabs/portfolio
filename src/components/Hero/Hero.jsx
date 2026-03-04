import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const containerRef = useRef(null);
  const maskRef = useRef(null);
  const headingRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const zoomTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          scrub: 1,
          pin: true,
          start: "top top",
          end: "+=1000",
          ease: "none",
          pinSpacing: false
        },
      });

      zoomTl.to(headingRef.current, {
        scale: 300,
        duration: 1
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="zoom-container" ref={containerRef}>
      <div className="mask" ref={maskRef}>
        <h2 ref={headingRef}>
          F<span className="red-text">3</span> DEVLABS
        </h2>
      </div>
      <h6 className="scroll-indicator"><span className="red-text">Scroll down</span></h6>
    </div>

  );
};

export default Hero;
