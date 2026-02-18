import React from 'react';
import './Outro.css';

const Outro = () => {
  return (
    <section className="outro container-fluid">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          <h2>
            Conatct <span>Gaming 
            <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none"
              xmlns="http://www.w3.org/2000/svg">
              <path
                d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                stroke="currentColor" stroke-width="0.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg> </span> Out There.
          </h2>
          <p>
            These games have shaped my gaming journey and left a lasting impression. Whether you're looking for epic
            adventures or challenging gameplay, each of these titles offers something truly special. Enjoy exploring
            these worlds!
          </p>
        </div>
      </div>
    </section>
  );
};

export default Outro;
