import React from 'react';
import './Intro.css';
import logo from '../../assets/F3 web logo.jpeg';

const Intro = () => {
  return (
    <section className="intro">
      <div className="intro-image-container">
        <img src={logo} alt="F3 Web Logo" className="full-screen-logo" />
      </div>
    </section>
  );
};

export default Intro;
