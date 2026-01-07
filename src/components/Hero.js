import React, { useEffect, useState } from 'react';
import './Hero.css';

const Hero = () => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        setIsLoaded(true);

        const handleMouseMove = (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            setMousePosition({ x, y });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="home" className="hero">
            {/* Parallax Background Layer */}
            <div
                className="hero__background"
                style={{
                    transform: `translate(${mousePosition.x}px, ${mousePosition.y}px) scale(1.1)`
                }}
            />

            {/* Gradient Overlays */}
            <div className="hero__overlay hero__overlay--gradient" />
            <div className="hero__overlay hero__overlay--vignette" />
            <div className="hero__overlay hero__overlay--spotlight" />

            {/* Lens Flare Effects */}
            <div className="hero__flare hero__flare--1" />
            <div className="hero__flare hero__flare--2" />

            {/* Content */}
            <div className="hero__content">
                <div className={`hero__title-wrapper ${isLoaded ? 'hero__title-wrapper--loaded' : ''}`}>
                    <span className="hero__pre-title">Welcome to</span>
                    <h1 className="hero__title">
                        <span className="hero__title-b">B</span>
                        <span className="hero__title-dash">-</span>
                        <span className="hero__title-pictures">Pictures</span>
                    </h1>
                </div>

                <div className={`hero__tagline-wrapper ${isLoaded ? 'hero__tagline-wrapper--loaded' : ''}`}>
                    <p className="hero__tagline">
                        "We Don't Just Make Films — We Create Experiences."
                    </p>
                </div>

                <div className={`hero__cta-wrapper ${isLoaded ? 'hero__cta-wrapper--loaded' : ''}`}>
                    <button
                        className="hero__cta btn-primary"
                        onClick={() => scrollToSection('about')}
                    >
                        <span className="hero__cta-text">Discover Our Vision</span>
                        <span className="hero__cta-icon">→</span>
                    </button>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="hero__scroll-indicator">
                <div className="hero__scroll-mouse">
                    <div className="hero__scroll-wheel" />
                </div>
                <span className="hero__scroll-text">Scroll</span>
            </div>
        </section>
    );
};

export default Hero;
