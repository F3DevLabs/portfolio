import React, { forwardRef, useState, useRef, useEffect, useLayoutEffect } from 'react';
import gsap from 'gsap';
import './ClientTestimonials.css';

const testimonials = [
    {
        title: "Community College Website",
        stars: 5,
        content: "Absolutely love the new community college website! Everything is easy to find and loads super fast. It feels modern, clean, and very student-friendly.",
        color: "#834141ff"
    },
    {
        title: "Travel and Tourism for College Department",
        stars: 5,
        content: "The travel and tourism platform looks amazing and informative. It highlights destinations and student tours perfectly. Very engaging and easy to explore!",
        color: "#cb7c7a"
    },
    {
        title: "Course Offering Web App for College",
        stars: 5,
        content: "This course-selling web app is super smooth and easy to use. Enrollment and payments are quick and secure. A perfect platform for online learning!",
        color: "#36a18b"
    }
];

const ClientTestimonials = forwardRef((props, ref) => {
    const [order, setOrder] = useState([...Array(testimonials.length).keys()]);
    const [direction, setDirection] = useState(-1);
    const stackRef = useRef(null);
    const isAnimating = useRef(false);

    const handleCycle = () => {
        if (isAnimating.current) return;
        isAnimating.current = true;

        const cards = stackRef.current.querySelectorAll('.testimonial-card');
        const frontCardIndex = order[0];
        const frontCard = cards[frontCardIndex];

        const moveDistance = window.innerWidth < 768 ? 200 : 400;

        // Create a timeline for the flight away and the order update
        const tl = gsap.timeline({
            onComplete: () => {
                // Update the order in state
                setOrder(prev => {
                    const newOrder = [...prev];
                    const first = newOrder.shift();
                    newOrder.push(first);
                    return newOrder;
                });

                // Set direction for next turn
                setDirection(prev => prev * -1);

                // Release animation lock after a small delay for state to settle
                setTimeout(() => {
                    isAnimating.current = false;
                }, 300);
            }
        });

        // 1. Move the front card out
        tl.to(frontCard, {
            x: moveDistance * direction,
            autoAlpha: 0,
            rotation: 15 * direction,
            scale: 0.8,
            duration: 0.4,
            ease: "power2.inOut"
        });

        // 2. We reset its position specifically so it doesn't jump when it appears at the back
        tl.set(frontCard, {
            x: 0,
            rotation: 0,
            scale: 0.8,
            autoAlpha: 0,
            y: (testimonials.length - 1) * -15
        });
    };

    // Sync order if testimonials array length changes
    useEffect(() => {
        if (order.length !== testimonials.length) {
            setOrder([...Array(testimonials.length).keys()]);
        }
    }, [testimonials.length]);

    // Use useLayoutEffect to handle the stack movement based on the order
    useLayoutEffect(() => {
        const cards = stackRef.current.querySelectorAll('.testimonial-card');

        order.forEach((cardIndex, i) => {
            const card = cards[cardIndex];
            if (!card) return;
            const position = i;

            // We use fromTo for the card that just moved to the back (autoAlpha 0 -> 1)
            // to ensure it doesn't flicker into view
            if (position === testimonials.length - 1 && !isAnimating.current) {
                gsap.to(card, {
                    scale: Math.max(0.8, 1 - position * 0.05),
                    y: position * -15,
                    zIndex: testimonials.length - position,
                    autoAlpha: 1,
                    duration: 0.5,
                    ease: "power2.out",
                    overwrite: "auto",
                    delay: 0.1 // Slight delay so it doesn't pop in too fast
                });
            } else {
                // For other cards (including the new front card), animate to their new position
                gsap.to(card, {
                    scale: Math.max(0.8, 1 - position * 0.05),
                    y: position * -15,
                    zIndex: testimonials.length - position,
                    autoAlpha: 1,
                    duration: 0.6,
                    ease: "power2.out",
                    overwrite: "auto"
                });
            }
        });
    }, [order]);

    return (
        <section className="client-testimonials pin-card container-fluid" ref={ref}>
            <div className="overlay"></div>
            <div className="row w-100 align-items-start justify-content-center m-0 p-0">
                <div className="col-12 text-center content-wrapper p-0 m-0">
                    <span className="subtitle">testimonials</span>
                    <h2 className="title">
                        CLIENT<span className="red-text"> TESTIMONIALS</span>
                    </h2>

                    <div className="testimonials-stack-container" ref={stackRef} onClick={handleCycle}>
                        {testimonials.map((t, index) => {
                            const position = order.indexOf(index);
                            return (
                                <div
                                    key={index}
                                    className="testimonial-card"
                                    style={{
                                        backgroundColor: t.color,
                                        color: '#fff',
                                        // Z-index MUST be here in inline styles to prevent flickering
                                        zIndex: position !== -1 ? testimonials.length - position : 0,
                                        // Initial visibility for cards not yet positioned by GSAP
                                        opacity: position === 0 ? 1 : 1,
                                        transform: `translateY(${position !== -1 ? position * -15 : 0}px) scale(${position !== -1 ? Math.max(0.8, 1 - position * 0.05) : 1})`
                                    }}
                                >
                                    <h3 className="testimonial-heading" style={{ color: '#fff' }}>{t.title}</h3>
                                    <div className="stars">
                                        {[...Array(5)].map((_, i) => (
                                            <svg
                                                key={i}
                                                width="16"
                                                height="16"
                                                viewBox="0 0 24 24"
                                                fill={i < t.stars ? "#FFD700" : "rgba(255,255,255,0.3)"}
                                                style={{ marginRight: '2px' }}
                                            >
                                                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                            </svg>
                                        ))}
                                    </div>
                                    <p className="testimonial-text" style={{ color: 'rgba(255,255,255,0.9)' }}>"{t.content}"</p>
                                    <div className="testimonial-detail" style={{ color: 'rgba(255,255,255,0.7)' }}>Verified Customer</div>
                                </div>
                            );
                        })}
                    </div>
                    <p className="mt-4 helper-text" style={{ opacity: 0.6, fontSize: '0.9rem', color: '#000', fontWeight: 500 }}>
                        <span className="me-2">👆</span> Click cards to slide
                    </p>
                </div>
            </div>
        </section>
    );
});

export default ClientTestimonials;
