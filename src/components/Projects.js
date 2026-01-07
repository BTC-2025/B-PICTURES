import React, { useEffect, useRef } from 'react';
import './Projects.css';

const Projects = () => {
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

    const upcomingProjects = [
        {
            title: 'Project Aurora',
            genre: 'Drama / Thriller',
            status: 'In Development',
        },
        {
            title: 'Midnight Sun',
            genre: 'Romance / Drama',
            status: 'Pre-Production',
        },
        {
            title: 'The Silent Echo',
            genre: 'Mystery / Suspense',
            status: 'Coming Soon',
        },
        {
            title: 'Beyond Horizons',
            genre: 'Sci-Fi / Adventure',
            status: 'In Development',
        },
    ];

    return (
        <section id="projects" className="projects section" ref={sectionRef}>
            <div className="projects__background">
                <div className="projects__spotlight" />
            </div>

            <div className="container">
                <div className="projects__header scroll-animate">
                    <h2 className="section-title">Our Projects</h2>
                    <p className="section-subtitle">
                        Upcoming cinematic experiences currently in development.
                        Stay tuned for extraordinary stories that will captivate your imagination.
                    </p>
                </div>

                <div className="projects__grid">
                    {upcomingProjects.map((project, index) => (
                        <div
                            key={index}
                            className="projects__card scroll-animate"
                            style={{ transitionDelay: `${index * 0.15}s` }}
                        >
                            {/* Poster Placeholder */}
                            <div className="projects__poster">
                                <div className="projects__poster-overlay" />
                                <div className="projects__poster-content">
                                    <span className="projects__poster-icon">🎬</span>
                                    <span className="projects__poster-text">Coming Soon</span>
                                </div>
                                <div className="projects__poster-lines">
                                    <div className="projects__poster-line" />
                                    <div className="projects__poster-line" />
                                    <div className="projects__poster-line" />
                                </div>
                            </div>

                            {/* Card Info */}
                            <div className="projects__info">
                                <h3 className="projects__title">{project.title}</h3>
                                <span className="projects__genre">{project.genre}</span>
                                <span className="projects__status">{project.status}</span>
                            </div>

                            {/* Hover Glow */}
                            <div className="projects__glow" />
                        </div>
                    ))}
                </div>

                <div className="projects__cta scroll-animate">
                    <p className="projects__cta-text">
                        More exciting projects in the pipeline...
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Projects;
