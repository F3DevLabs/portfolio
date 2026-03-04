import React, { forwardRef } from 'react';
import './DevCycleCard.css';
import devCycleImg from '../../assets/devcycle.png';

const DevCycleCard = forwardRef((props, ref) => {
    return (
        <section className="dev-cycle-card pin-card container-fluid" ref={ref}>
            <div className="overlay"></div>
            <div className="row w-100 align-items-start justify-content-center h-100 m-0 p-0">
                <div className="col-12 text-center dev-cycle-content-wrapper">
                    <span className="subtitle">OUR PROCESS</span>
                    <h2 className="title">DEVELOPMENT <span className="red-text">CYCLE</span></h2>

                    <div className="dev-cycle-image-container">
                        <img src={devCycleImg} alt="Development Cycle" className="img-fluid" />
                    </div>
                </div>
            </div>
        </section>
    );
});

export default DevCycleCard;
