import React from 'react';
import './Preloader.css';
import logo from '../../assets/logo.png';

const Preloader = () => {
    return (
        <div className="preloader-overlay">
            <div className="preloader-content">
                <div className="loader-logo-wrapper">
                    <img src={logo} alt="F3 DenLads Logo" className="loader-logo" />
                    <div className="loader-ring"></div>
                </div>
                <div className="loader-text">
                    <span className="loader-word">F3</span>
                    <span className="loader-word red">DEVLABS</span>
                </div>
                <div className="loader-bar">
                    <div className="loader-progress"></div>
                </div>
            </div>
        </div>
    );
};

export default Preloader;
