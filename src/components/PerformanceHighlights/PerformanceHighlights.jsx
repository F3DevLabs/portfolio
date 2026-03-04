import React, { forwardRef, useState, useCallback } from 'react';
import './PerformanceHighlights.css';

import mozhi from '../../assets/achive.jpeg';


const highlights = [
    {
        id: 1,
        image: mozhi,
        label: "Launching ",
        title: "We successfully launched 2 websites for college",
        desc: "Developed and deployed a modern, scalable college website with dynamic course listings, faculty management, student login portals, and content management system. Optimized for performance, security, and seamless user experience across all devices.",
        tech: "HTML • CSS • JavaScript • PHP • MySQL",
        badge: "Live Project"
    }

];

const PerformanceHighlights = forwardRef((props, ref) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [flippedCards, setFlippedCards] = useState({});

    const total = highlights.length;

    const getCardClass = (index) => {
        const diff = index - activeIndex;
        if (diff === 0) return 'active';
        if (diff === -1 || (activeIndex === 0 && index === total - 1)) return 'prev';
        if (diff === 1 || (activeIndex === total - 1 && index === 0)) return 'next';
        // For cards further away, hide them on the correct side
        if (diff < -1 || (activeIndex === 0 && index === total - 1)) return 'hidden-left';
        return 'hidden-right';
    };



    const goPrev = useCallback(() => {
        setFlippedCards({});
        setActiveIndex(prev => (prev - 1 + total) % total);
    }, [total]);

    const goNext = useCallback(() => {
        setFlippedCards({});
        setActiveIndex(prev => (prev + 1) % total);
    }, [total]);

    const toggleFlip = (id) => {
        setFlippedCards(prev => ({ ...prev, [id]: !prev[id] }));
    };

    // Touch/swipe support
    const [touchStart, setTouchStart] = useState(null);

    const handleTouchStart = (e) => {
        setTouchStart(e.touches[0].clientX);
    };

    const handleTouchEnd = (e) => {
        if (touchStart === null) return;
        const diff = touchStart - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) goNext();
            else goPrev();
        }
        setTouchStart(null);
    };

    return (
        <section className="performance-highlights pin-card container-fluid" ref={ref}>
            <div className="overlay"></div>
            <div className="row w-100 align-items-start justify-content-center m-0 p-0">
                <div className="col-12 text-center content-wrapper p-0 m-0">
                    <span className="subtitle">achievements</span>
                    <h2 className="title">
                        PERFORMANCE<span className="red-text"> HIGHLIGHTS</span>
                    </h2>

                    <div className="ph-carousel">
                        {/* Carousel Stage */}
                        <div
                            className="ph-carousel-stage"
                            onTouchStart={handleTouchStart}
                            onTouchEnd={handleTouchEnd}
                        >
                            {highlights.map((item, index) => (
                                <div
                                    className={`ph-card-perspective ${getCardClass(index)}`}
                                    key={item.id}
                                >
                                    <div
                                        className={`ph-card ${flippedCards[item.id] ? 'flipped' : ''}`}
                                        onClick={() => {
                                            if (index === activeIndex) toggleFlip(item.id);
                                        }}
                                    >
                                        {/* Front Face */}
                                        <div className="ph-card__face ph-card__front">
                                            <img src={item.image} alt={item.label} draggable="false" />
                                            <div className="ph-card__front-overlay">
                                                <span className="ph-card__front-label">{item.label}</span>
                                                <span className="ph-card__front-hint">
                                                    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                    Tap to reveal
                                                </span>
                                            </div>
                                        </div>

                                        {/* Back Face */}
                                        <div className="ph-card__face ph-card__back">
                                            <div className="ph-card__back-title">{item.title}</div>
                                            <p className="ph-card__back-desc">{item.desc}</p>
                                            <div className="ph-card__back-tech">{item.tech}</div>
                                            <span className="ph-card__back-badge">{item.badge}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Navigation: Arrows + Dots */}
                        <div className="ph-nav-arrows">
                            <button
                                className="ph-nav-arrow ph-nav-arrow--left"
                                onClick={goPrev}
                                aria-label="Previous card"
                            >
                                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <polyline points="15 18 9 12 15 6" />
                                </svg>
                            </button>



                            <button
                                className="ph-nav-arrow ph-nav-arrow--right"
                                onClick={goNext}
                                aria-label="Next card"
                            >
                                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <polyline points="9 18 15 12 9 6" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <p className="ph-helper-text">
                        <span className="me-2">👆</span> Click card to flip • Swipe or use arrows to navigate
                    </p>
                </div>
            </div>
        </section>
    );
});

export default PerformanceHighlights;
