import React, { forwardRef, useState, useEffect, useRef, useCallback } from "react";
import "./WorkDelivered.css";
import travel from "../../assets/travel.png";
import mozhi from "../../assets/mozhi.png";
import cee from "../../assets/cee.png";
const projects = [
    {
        id: 1,
        title: "Mozhi Community College",
        img: mozhi,
        desc: "A modern responsive website designed for a community college with course management, student portals, and administration modules.",
        liveUrl: "https://mozhicommunitycollege.42web.io/?i=1",
    },
    {
        id: 2,
        title: "Travel & Tourism Web for College Department",
        img: travel,
        desc: "Interactive website to book the various packages and to collect the traveler bookings details through the wesite",
        liveUrl: "https://mccblr.edu.in/travel",
    },
    {
        id: 3,
        title: "Course Offerings Web App for College",
        img: cee,
        desc: "Full-stack course selling platform with secure authentication, payment processing, and student dashboard.",
        liveUrl: "https://mccblr.edu.in/mcc-cee/",
    }
];

const WorkDelivered = forwardRef((_, ref) => {
    const [currIndex, setCurrIndex] = useState(Math.floor(projects.length / 2));
    const [activeProject, setActiveProject] = useState(null);
    const [dimensions, setDimensions] = useState({ width: 0, height: 0, windowWidth: 0 });
    const sliderRef = useRef(null);
    const intervalRef = useRef(null);
    const margin = 20;

    const resize = useCallback(() => {
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;

        // Responsive width
        let w = windowWidth * 0.25;
        if (windowWidth < 1200) w = windowWidth * 0.3;
        if (windowWidth < 768) w = windowWidth * 0.7;
        w = Math.max(w, 240);

        // Responsive height - ensure it doesn't exceed screen height minus title/controls
        // We leave 220px to give more room for the cards
        let h = Math.min(windowHeight - 220, windowHeight * 0.48);
        h = Math.max(h, 280); // Minimum height constraint 280px

        setDimensions({ width: w, height: h, windowWidth: windowWidth });
    }, []);

    useEffect(() => {
        resize();
        window.addEventListener('resize', resize);
        return () => window.removeEventListener('resize', resize);
    }, [resize]);

    const handleProjectClick = (project) => {
        setActiveProject(project);
    };

    const closePopup = () => {
        setActiveProject(null);
    };

    const move = useCallback((index) => {
        let newIndex = index;
        if (newIndex < 0) newIndex = projects.length - 1;
        if (newIndex >= projects.length) newIndex = 0;
        setCurrIndex(newIndex);
    }, []);

    const startTimer = useCallback(() => {
        clearInterval(intervalRef.current);
        intervalRef.current = setInterval(() => {
            setCurrIndex((prev) => (prev + 1) % projects.length);
        }, 4000);
    }, []);

    useEffect(() => {
        startTimer();
        return () => clearInterval(intervalRef.current);
    }, [startTimer]);

    const handlePrev = () => {
        move(currIndex - 1);
        startTimer();
    };

    const handleNext = () => {
        move(currIndex + 1);
        startTimer();
    };

    const sliderStyle = {
        width: `${dimensions.width * projects.length}px`,
        transform: `translate3d(${dimensions.windowWidth / 2 - currIndex * dimensions.width - dimensions.width / 2}px, 0, 0)`,
        display: 'flex',
        alignItems: 'center'
    };

    return (
        <section className="wd-carousel-wrapper pin-card container-fluid" ref={ref}>
            <div className="overlay"></div>
            <div className="wd-title">
                Work We’ve <span className="red-text">Delivered</span>
            </div>

            <div className="wd-3d-carousel">
                <div className="wd-3d-carousel__body">
                    <div className="wd-3d-carousel__slider" style={sliderStyle} ref={sliderRef}>
                        {projects.map((project, i) => {
                            const isActive = i === currIndex;
                            const rotation = i < currIndex ? 40 : i > currIndex ? -40 : 0;

                            return (
                                <div
                                    key={project.id}
                                    className={`wd-3d-carousel__slider__item ${isActive ? 'active' : ''}`}
                                    style={{
                                        width: `${dimensions.width - (margin * 2)}px`,
                                        height: `${dimensions.height}px`
                                    }}
                                >
                                    <div
                                        className="wd-item__3d-frame"
                                        style={{
                                            transform: `perspective(1200px) rotateY(${rotation}deg)`
                                        }}
                                    >
                                        <div className="wd-item__3d-frame__box wd-item__3d-frame__box--front">
                                            <img src={project.img} alt={project.title} className="card-image" />
                                            <div className="card-content">
                                                <h3>{project.title}</h3>
                                                <button
                                                    className="card-view-more"
                                                    onClick={() => handleProjectClick(project)}
                                                >
                                                    view more →
                                                </button>
                                                {project.liveUrl && project.liveUrl !== "#" && (
                                                    <a
                                                        href={project.liveUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="card-live-link"
                                                    >
                                                        view live site →
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                        <div className="wd-item__3d-frame__box wd-item__3d-frame__box--left"></div>
                                        <div className="wd-item__3d-frame__box wd-item__3d-frame__box--right"></div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="wd-3d-carousel__controls">
                    <div className="wd-3d-carousel__prev" onClick={handlePrev}>
                        &lt;
                    </div>
                    <div className="wd-3d-carousel__next" onClick={handleNext}>
                        &gt;
                    </div>
                </div>
            </div>
            {activeProject && (
                <div className="project-popup-overlay" onClick={closePopup}>
                    <div className="project-popup-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-btn" onClick={closePopup}>&times;</button>
                        <div className="popup-inner">
                            <h3>{activeProject.title}</h3>
                            <p className="popup-desc">{activeProject.desc}</p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
});

export default WorkDelivered;
