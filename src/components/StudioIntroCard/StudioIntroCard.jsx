import React, { forwardRef, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './StudioIntroCard.css';

gsap.registerPlugin(ScrollTrigger);

const StudioIntroCard = forwardRef((props, ref) => {
    const statsRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const stats = gsap.utils.toArray('.stat-num');

            stats.forEach((stat) => {
                const target = parseInt(stat.getAttribute('data-target'));
                const suffix = stat.getAttribute('data-suffix') || '';

                const obj = { value: 0 };

                gsap.to(obj, {
                    value: target,
                    duration: 2,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: stat,
                        start: "top 80%",
                        toggleActions: "play none none none"
                    },
                    onUpdate: () => {
                        stat.innerText = Math.floor(obj.value) + suffix;
                    }
                });
            });
        }, statsRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="studio-intro-card pin-card container-fluid" ref={ref}>
            <div className="overlay"></div>
            <div className="row w-100 align-items-start justify-content-center m-0 p-0">
                <div className="col-12 text-center content-wrapper p-0 m-0" ref={statsRef}>
                    <span className="subtitle">welcome</span>
                    <h2 className="title">
                        ABOUT OUR<span className="red-text"> STUDIO</span>
                    </h2>
                    <div className="description">
                        <p>
                            We are a passionate team of digital creators driven by innovation, precision, and purpose. Our mission is to turn bold ideas into impactful digital experiences that are scalable, efficient, and built for the future.
                        </p>
                    </div>

                    <div className="stats-row">
                        <div className="stat-item">
                            <span className="stat-num" data-target="3" data-suffix="+">0+</span>
                            <span className="stat-label">Projects</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-num" data-target="6" data-suffix="+">0+</span>
                            <span className="stat-label">Experts</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-num" data-target="100" data-suffix="%">0%</span>
                            <span className="stat-label">Quality</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
});

export default StudioIntroCard;
