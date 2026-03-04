import React, { forwardRef, useState } from 'react';
import './ServicesCard.css';

const servicesData = [
    {
        id: "app",
        title: "App Development",
        desc: "We design and develop high-performance mobile applications that are intuitive, secure, and scalable. From idea validation to deployment, we deliver apps that engage users and drive business growth.",
        offer: ["Android", "API integration", "App maintenance & upgrades"],
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                <line x1="12" y1="18" x2="12.01" y2="18"></line>
                <path d="M10 6h4"></path>
                <path d="M9 10l3 3 6-6"></path>
            </svg>
        )
    },
    {
        id: "web",
        title: "Web Development",
        desc: "We create fast, responsive, and SEO-friendly websites tailored to your business needs.",
        offer: ["Static & dynamic websites", "Custom web applications", "Admin dashboards", "Secure authentication systems"],
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
                <path d="M10 8l-2 2 2 2"></path>
                <path d="M14 8l2 2-2 2"></path>
                <line x1="13" y1="7" x2="11" y2="13"></line>
            </svg>
        )
    },
    {
        id: "software",
        title: "Software Development",
        desc: "We develop custom software solutions that automate processes and improve efficiency.",
        offer: ["Desktop", "ERP & management systems", "Custom integrations"],
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                <path d="M7 8h10"></path>
                <path d="M7 12h10"></path>
                <path d="M7 16h6"></path>
                <circle cx="17" cy="16" r="2"></circle>
                <path d="M17 14v2h2"></path>
            </svg>
        )
    },
    {
        id: "ai",
        title: "AI & Machine Learning",
        desc: "We leverage artificial intelligence to solve complex problems and provide data-driven insights.",
        offer: ["Machine learning models", "AI-powered analytics", "Recommendation systems", "Image & text processing"],
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 8V4H8"></path>
                <rect x="4" y="8" width="16" height="12" rx="2"></rect>
                <circle cx="9" cy="12" r="1.5"></circle>
                <circle cx="15" cy="12" r="1.5"></circle>
                <path d="M8 16h8"></path>
                <path d="M20 12h2"></path>
                <path x="2" y="12" width="2" height="0"></path>
                <path d="M12 2v2"></path>
            </svg>
        )
    },
    {
        id: "support",
        title: "Tech Support",
        desc: "Reliable technical support and maintenance to keep your digital systems running smoothly and efficiently.",
        offer: ["Bug fixing & optimization", "System monitoring", "Performance improvements", "Ongoing maintenance"],
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
            </svg>
        )
    }
];

const ServicesCard = forwardRef((props, ref) => {
    const [activeService, setActiveService] = useState(null);

    const handleServiceClick = (service) => {
        setActiveService(service);
    };

    const closePopup = () => {
        setActiveService(null);
    };

    return (
        <section className="services-card-section pin-card container-fluid" ref={ref}>
            <div className="overlay"></div>
            <div className="row w-100 align-items-start justify-content-center h-100 p-0 m-0">
                <div className="col-12 text-center services-content-wrapper">
                    <span className="subtitle">EXPERTISE</span>
                    <h2 className="title">WHAT WE <span className="red-text">BUILD</span></h2>

                    <div className="services-timeline-container">

                        <div className="services-grid">
                            {servicesData.map((service, index) => (
                                <div
                                    key={service.id}
                                    className="service-item"
                                    onClick={() => handleServiceClick(service)}
                                >
                                    <div className="service-title-top">{service.title}</div>
                                    <div className="service-icon-wrapper">
                                        {service.icon}
                                    </div>
                                    <div className="timeline-dot"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {activeService && (
                <div className="service-popup-overlay" onClick={closePopup}>
                    <div className="service-popup-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-btn" onClick={closePopup}>&times;</button>
                        <div className="popup-inner">
                            <div className="popup-icon-header">
                                {activeService.icon}
                            </div>
                            <h3>{activeService.title}</h3>
                            <p className="popup-desc">{activeService.desc}</p>
                            <div className="offer-section">
                                <h4>What we offer:</h4>
                                <ul>
                                    {activeService.offer.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
});

export default ServicesCard;
