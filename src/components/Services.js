import React, { useEffect, useRef } from 'react';
import './Services.css';

const Services = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.1 }
        );

        const elements = sectionRef.current?.querySelectorAll('.scroll-animate');
        elements?.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    const services = [
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
            title: 'Film & Movie Production',
            description: 'Full-scale feature film and movie production with state-of-the-art equipment and world-class crew.',
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
            title: 'Short Films & Web Series',
            description: 'Compelling short-form content and episodic series for digital platforms and festivals.',
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
            title: 'Music Videos',
            description: 'Visually stunning music videos that elevate artists\' vision with creative cinematography.',
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
            title: 'Ad Films & Commercials',
            description: 'High-impact advertising content that captures attention and drives brand engagement.',
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
            title: 'Script & Story Development',
            description: 'Expert screenplay writing and story development to bring your concepts to life.',
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
            title: 'Post-Production & Editing',
            description: 'Professional editing, color grading, VFX, and sound design for polished final cuts.',
        },
    ];

    return (
        <section id="services" className="services section" ref={sectionRef}>
            <div className="services__background">
                <div className="services__line services__line--1" />
                <div className="services__line services__line--2" />
                <div className="services__glow" />
            </div>

            <div className="container">
                <div className="services__header scroll-animate">
                    <h2 className="section-title">Our Services</h2>
                    <p className="section-subtitle">
                        From concept to final cut, we offer comprehensive production services
                        tailored to bring your creative vision to life with cinematic excellence.
                    </p>
                </div>

                <div className="services__grid">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="services__card scroll-animate"
                            style={{ transitionDelay: `${index * 0.1}s` }}
                        >
                            <div className="services__card-gradient" />
                            <div className="services__card-content">
                                <div className="services__icon">
                                    {service.icon}
                                </div>
                                <h3 className="services__title">{service.title}</h3>
                                <p className="services__description">{service.description}</p>
                            </div>
                            <div className="services__card-shine" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
