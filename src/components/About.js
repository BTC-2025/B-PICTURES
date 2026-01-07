import React, { useEffect, useRef } from 'react';
import './About.css';

const About = () => {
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

    const visionCards = [
        {
            icon: '🎬',
            title: 'Our Vision',
            description: 'To become a leading force in cinema, creating films that resonate across cultures and generations.',
        },
        {
            icon: '✨',
            title: 'Our Mission',
            description: 'To craft authentic stories with exceptional production quality, pushing the boundaries of visual storytelling.',
        },
        {
            icon: '🎯',
            title: 'Our Passion',
            description: 'Every frame we create is fueled by our love for cinema and our commitment to artistic excellence.',
        },
    ];

    return (
        <section id="about" className="about section" ref={sectionRef}>
            <div className="about__background">
                <div className="about__gradient about__gradient--1" />
                <div className="about__gradient about__gradient--2" />
            </div>

            <div className="container">
                <div className="about__header scroll-animate">
                    <h2 className="section-title">About B-Pictures</h2>
                    <p className="section-subtitle">
                        B-Pictures is a newly established film production company driven by passion for
                        powerful storytelling and cinematic excellence. We create films that connect
                        emotionally, inspire audiences, and leave a lasting impact.
                    </p>
                </div>

                <div className="about__content">
                    <div className="about__story scroll-animate">
                        <div className="about__story-accent" />
                        <h3 className="about__story-title">The Beginning of a New Era</h3>
                        <p className="about__story-text">
                            Founded with a dream to revolutionize storytelling, B-Pictures emerged from a
                            collective vision of filmmakers who believe in the transformative power of cinema.
                            We are not just a production company — we are storytellers, dreamers, and artists
                            dedicated to bringing extraordinary visions to life.
                        </p>
                        <p className="about__story-text">
                            Our team combines technical mastery with creative brilliance, ensuring every project
                            we undertake exceeds expectations. From concept to screen, we pour our hearts into
                            crafting experiences that captivate, inspire, and endure.
                        </p>
                    </div>

                    <div className="about__vision-cards">
                        {visionCards.map((card, index) => (
                            <div
                                key={index}
                                className="about__card scroll-animate"
                                style={{ transitionDelay: `${index * 0.15}s` }}
                            >
                                <div className="about__card-glow" />
                                <span className="about__card-icon">{card.icon}</span>
                                <h4 className="about__card-title">{card.title}</h4>
                                <p className="about__card-description">{card.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
