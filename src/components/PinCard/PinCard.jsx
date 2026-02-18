import React, { forwardRef } from 'react';
import './PinCard.css';

const PinCard = forwardRef(({ number, title, img, content }, ref) => {
  return (
    <section className="pin-card container-fluid" ref={ref}>
      <div className="overlay"></div>
      <div className="row w-100 align-items-start justify-content-between">
        <div className="col-12 col-md-4">
          <span className="card-number">{number}</span>
        </div>
        <div className="col-12 col-md-7 pin-card-content">
          <h2>{title}</h2>
          <img src={img} alt={title} className="img-fluid" />
          <p>{content}</p>
        </div>
      </div>
    </section>
  );
});

export default PinCard;
