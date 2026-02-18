import React from "react";
import "./ScrollWipe.css";

const teamData = [
  {
    title: "Timeless Aesthetics",
    desc: "We believe great design never goes out of style. Each project is built on clean lines, thoughtful materials, and harmony between form and function.",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Made for You",
    desc: "Your home should tell your story. We tailor every detail — from layout to lighting — to reflect your lifestyle, personality, and vision.",
    img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Smooth Sailing",
    desc: "From concept to completion, we guide you through each step. Our transparent process ensures clarity, collaboration, and creativity at every stage.",
    img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop",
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
          <div className="content">
            <h2>{item.title}</h2>
            <p>{item.desc}</p>
          </div>
          <div className="img-box">
            <img src={item.img} alt={item.title} />
          </div>
        </section>
      ))}
    </div>
  );
};

export default ScrollWipe;
