import React, { forwardRef } from 'react';
import './TechStackCard.css';

const techStack = [
    { name: "Java", category: "Backend" },
    { name: "Python", category: "Backend" },
    { name: "Bootstrap", category: "Frontend" },
    { name: "Reactjs", category: "Frontend" },
    { name: "Mysql", category: "Database" },
    { name: "Mongodb", category: "Database" },
    { name: "Firebase", category: "Backend & DB" }
];

const TechStackCard = forwardRef((props, ref) => {
    return (
        <section className="tech-stack-card pin-card container-fluid" ref={ref}>
            <div className="overlay"></div>
            <div className="row w-100 align-items-start justify-content-center h-100 m-0 p-0">
                <div className="col-12 text-center tech-content-wrapper">
                    <span className="subtitle">OUR TOOLS</span>
                    <h2 className="title">TECHNOLOGY <span className="red-text">STACK</span></h2>

                    <div className="tech-badges-container">
                        {techStack.map((tech, index) => (
                            <div key={index} className="tech-badge-item">
                                <span className="tech-name">{tech.name}</span>
                                <span className="tech-dot"></span>
                                <span className="tech-category">{tech.category}</span>
                            </div>
                        ))}
                    </div>

                    <div className="tech-summary">
                        <p>
                            We handpick the most reliable and modern technologies to ensure
                            your product is fast, secure, and ready to scale.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
});

export default TechStackCard;
