import React, { useEffect, useState } from 'react';
import './Preloader.css';
import logo from '../../assets/B (9).png';

const Preloader = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(() => {
                        setIsComplete(true);
                        setTimeout(() => onComplete?.(), 500);
                    }, 300);
                    return 100;
                }
                return prev + Math.random() * 15;
            });
        }, 100);

        return () => clearInterval(timer);
    }, [onComplete]);

    return (
        <div className={`preloader ${isComplete ? 'preloader--complete' : ''}`}>
            <div className="preloader__content">
                <div className="preloader__logo">
                    <img src={logo} alt="B-Pictures" className="preloader__logo-img" />
                </div>

                <div className="preloader__tagline">
                    Creating Cinematic Experiences
                </div>

                <div className="preloader__progress">
                    <div className="preloader__bar">
                        <div
                            className="preloader__fill"
                            style={{ width: `${Math.min(progress, 100)}%` }}
                        />
                    </div>
                    <span className="preloader__percentage">
                        {Math.round(Math.min(progress, 100))}%
                    </span>
                </div>
            </div>

            <div className="preloader__overlay preloader__overlay--left" />
            <div className="preloader__overlay preloader__overlay--right" />
        </div>
    );
};

export default Preloader;
