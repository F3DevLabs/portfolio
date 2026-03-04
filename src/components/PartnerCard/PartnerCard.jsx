import React, { forwardRef } from 'react';
import './PartnerCard.css';

const partnerPoints = [
    {
        title: "We Think Beyond Development",
        desc: "We focus on solving real business problems, not just completing tasks. Every decision we make is aligned with your goals and growth.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v8" /><path d="m4.93 10.93 1.41 1.41" /><path d="M2 18h2" /><path d="M20 18h2" /><path d="m19.07 10.93-1.41 1.41" /><path d="M22 22H2" /><path d="m8 22 4-10 4 10" />
            </svg>
        )
    },
    {
        title: "Strategy-Driven Execution",
        desc: "Before writing a single line of code, we understand your vision, target audience, and market position — ensuring the final product creates real impact.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
            </svg>
        )
    },
    {
        title: "Quality Without Compromise",
        desc: "Clean architecture, scalable systems, and performance-focused development are at the core of everything we build.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 3h12l4 6-10 13L2 9Z" /><path d="M11 3 8 9l4 13 4-13-3-6" /><path d="M2 9h20" />
            </svg>
        )
    },
    {
        title: "Transparent Collaboration",
        desc: "Clear communication, regular updates, and honest feedback — no surprises, no confusion.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        )
    },
    {
        title: "Reliable & On-Time Delivery",
        desc: "We respect deadlines and plan projects efficiently to ensure smooth and predictable delivery.",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
            </svg>
        )
    }
];

const PartnerCard = forwardRef((props, ref) => {
    return (
        <section className="partner-card pin-card container-fluid" ref={ref}>
            <div className="overlay"></div>
            <div className="row w-100 align-items-start justify-content-center h-100 m-0 p-0">
                <div className="col-12 text-center partner-content-wrapper">
                    <span className="subtitle">VALUE PROPOSITION</span>
                    <h2 className="title">WHY PARTNER WITH <span className="red-text"> US</span></h2>
                    <p className="main-desc">
                        Choosing the right digital team can define the success of your project.
                        We don’t just deliver code — we deliver clarity, performance, and long-term value.
                    </p>

                    <div className="points-grid">
                        <div className="points-scroll-wrapper">
                            {partnerPoints.map((point, index) => (
                                <div key={`orig-${index}`} className="point-item">
                                    <div className="point-icon">{point.icon}</div>
                                    <div className="point-text">
                                        <h3>{point.title}</h3>
                                        <p>{point.desc}</p>
                                    </div>
                                </div>
                            ))}
                            {/* Visual separator dots between cycles */}
                            <div className="dots-separator">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                            {/* Duplicate for seamless loop */}
                            {partnerPoints.map((point, index) => (
                                <div key={`dup-${index}`} className="point-item">
                                    <div className="point-icon">{point.icon}</div>
                                    <div className="point-text">
                                        <h3>{point.title}</h3>
                                        <p>{point.desc}</p>
                                    </div>
                                </div>
                            ))}
                            {/* Visual separator dots for the end of the second cycle too */}
                            <div className="dots-separator">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
});

export default PartnerCard;
