import React from "react";
import "./ScrollWipe.css";
import amalanImg from "../../assets/amalan1.jpeg";
import MDImg from "../../assets/Md.jpeg";
import hariImg from "../../assets/Hari1.png";
import anishImg from "../../assets/anish.jpeg";
import infantImg from "../../assets/infant.jpeg";
import DiwanImg from "../../assets/Diwan.png";

const teamData = [
  {
    title: "Mr.Amalan Jerom A",
    desc: "Manages recruitment, team engagement, and internal processes to build a strong and motivated workforce. Focused on creating a collaborative environment that supports innovation, performance, and continuous improvement.",
    img: amalanImg,
    linkedin: "https://linkedin.com/in/amalan",
    portfolio: "https://portfolio.com/amalan"
  },
  {
    title: "Mr.Mariya Deisngh V",
    desc: "Designs and develops intelligent systems that transform data into actionable insights. Specializes in machine learning models, data analysis, automation, and AI-driven solutions to build smarter and more efficient digital products.",
    img: MDImg,
    linkedin: "https://www.linkedin.com/in/mariya-desingh-v-486778353",
    portfolio: "https://desingh-git.github.io/MD_Portfolio/"
  },
  {
    title: "Mr.Hariharan A",
    desc: "Builds end-to-end applications with seamless integration between frontend and backend systems.Focused on scalable architecture, clean code, performance optimization, and secure application development.",
    img: hariImg,
    linkedin: "http://www.linkedin.com/in/hariharan0404",
    portfolio: "https://portfolio.com/"
  },
  {
    title: "Mr.Anish Bosco C",
    desc: "Builds end-to-end applications with seamless integration between frontend and backend systems. Focused on scalable architecture, clean code, performance optimization, and secure application development.",
    img: anishImg,
    linkedin: "http://www.linkedin.com/in/anish-bosco-693742267",
    portfolio: "https://anishbosco3.netlify.app/"
  },
  {
    title: "Mr.Infant Arokia Raj P",
    desc: "Creates intuitive, engaging, and user-centered digital experiences. Combines research, wireframing, prototyping, and visual design to ensure every product is both functional and visually compelling.",
    img: infantImg,
    linkedin: "https://www.linkedin.com/in/infant-arockiaraj",
    portfolio: "https://portfolio.com/"
  },
  {
    title: "Mr.Diwan Singaroi R ",
    desc: "Develops high-performance, user-friendly Android applications tailored for speed, reliability, and smooth user experience. Experienced in modern Android frameworks, API integration, and scalable mobile architecture.",
    img: DiwanImg,
    linkedin: "https://linkedin.com/",
    portfolio: "https://portfolio.com/"
  },
];

const ScrollWipe = ({ onRegisterRef }) => {
  return (
    <div className="scroll-wipe-wrapper">
      {teamData.map((item, index) => (
        <section
          key={index}
          className={`wipe-section section-${index + 1}`}
          ref={(el) => onRegisterRef && onRegisterRef(el, index)}
        >
          {index === 0 && (
            <div className="section-header-title">
              <span className="wipe-subtitle">OUR EXPERTS</span>
              <h2 className="wipe-title">
                MEET THE <span className="red-text">TEAM</span>
              </h2>
            </div>
          )}
          <div className="content">
            <h4>{item.title}</h4>
            <p>{item.desc}</p>
            <div className="team-social-links">
              <a href={item.linkedin} target="_blank" rel="noopener noreferrer" className="team-link">
                LinkedIn
              </a>
              <a href={item.portfolio} target="_blank" rel="noopener noreferrer" className="team-link">
                Portfolio
              </a>
            </div>
          </div>
          <div className="img-box">
            <img src={item.img} alt={item.title} />
          </div>
        </section>
      ))}
    </div>
  );
};

export { teamData };
export default ScrollWipe;
