import React from 'react';
import './Intro.css';

const Intro = () => {
  return (
    <section className="intro container-fluid">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          <h2>
            Best <span>Games 
            <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none"
              xmlns="http://www.w3.org/2000/svg">
              <path d="M22 12H18L15 21L9 3L6 12H2" stroke="currentColor" stroke-width="0.5"
                stroke-linecap="round" stroke-linejoin="round" />
            </svg> </span> To Try.
          </h2>
          <p>
            Here are a few of the most memorable and entertaining games I have enjoyed over the years. Each one
            stands out for its unique gameplay and lasting impact.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Intro;
