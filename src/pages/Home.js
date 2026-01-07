import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition from '../components/shared/PageTransition';
import './Home.css';
import logo from '../assets/B (9).png';

const Home = () => {
    const heroRef = useRef(null);

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!heroRef.current) return;
            const { clientX, clientY } = e;
            const x = (clientX / window.innerWidth - 0.5) * 20;
            const y = (clientY / window.innerHeight - 0.5) * 20;

            const bg = heroRef.current.querySelector('.home__hero-bg');
            if (bg) {
                bg.style.transform = `translate(${x}px, ${y}px) scale(1.1)`;
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const featuredServices = [
        { icon: '🎬', title: 'Film Production', desc: 'Full-scale feature films' },
        { icon: '🎵', title: 'Music Videos', desc: 'Stunning visual storytelling' },
        { icon: '📺', title: 'Commercials', desc: 'High-impact advertising' },
    ];

    return (
        <PageTransition>
            <div className="home">
                {/* Hero Section */}
                <section className="home__hero" ref={heroRef}>
                    <div className="home__hero-bg" />
                    <div className="home__hero-overlay" />
                    <div className="home__hero-vignette" />
                    <div className="home__hero-spotlight" />

                    {/* Animated lens flares */}
                    <div className="home__flare home__flare--1" />
                    <div className="home__flare home__flare--2" />
                    <div className="home__flare home__flare--3" />

                    <div className="home__hero-content">
                        <motion.span
                            className="home__hero-pretitle"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                        >
                            Welcome to
                        </motion.span>

                        <motion.div
                            className="home__hero-logo"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                        >
                            <img src={logo} alt="B-Pictures" className="home__hero-logo-img" />
                        </motion.div>

                        <motion.p
                            className="home__hero-tagline"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.8 }}
                        >
                            "We Don't Just Make Films — We Create Experiences."
                        </motion.p>

                        <motion.div
                            className="home__hero-cta"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8, duration: 0.8 }}
                        >
                            <Link to="/about" className="btn-primary">
                                Discover Our Vision
                                <span className="btn-arrow">→</span>
                            </Link>
                            <Link to="/services" className="btn-secondary">
                                Our Services
                            </Link>
                        </motion.div>
                    </div>

                    <div className="home__scroll-indicator">
                        <div className="home__scroll-mouse">
                            <div className="home__scroll-wheel" />
                        </div>
                        <span>Scroll</span>
                    </div>
                </section>

                {/* Featured Services */}
                <section className="home__featured">
                    <div className="container">
                        <motion.div
                            className="home__section-header"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="section-title">What We Do</h2>
                            <p className="section-subtitle">
                                Crafting cinematic experiences across every medium
                            </p>
                        </motion.div>

                        <div className="home__featured-grid">
                            {featuredServices.map((service, index) => (
                                <motion.div
                                    key={index}
                                    className="home__featured-card"
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.15, duration: 0.6 }}
                                    whileHover={{ y: -10 }}
                                >
                                    <span className="home__featured-icon">{service.icon}</span>
                                    <h3 className="home__featured-title">{service.title}</h3>
                                    <p className="home__featured-desc">{service.desc}</p>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            className="home__featured-cta"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                        >
                            <Link to="/services" className="btn-text">
                                Explore All Services →
                            </Link>
                        </motion.div>
                    </div>
                </section>

                {/* About Teaser */}
                <section className="home__about-teaser">
                    <div className="container">
                        <div className="home__about-content">
                            <motion.div
                                className="home__about-text"
                                initial={{ opacity: 0, x: -40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            >
                                <span className="home__about-label">About Us</span>
                                <h2 className="home__about-title">
                                    Born from a passion for
                                    <span className="text-gold"> extraordinary storytelling</span>
                                </h2>
                                <p className="home__about-desc">
                                    B-Pictures is a newly established film production company driven by
                                    passion for powerful storytelling and cinematic excellence. We're
                                    building something special — a studio that will create films
                                    connecting emotionally with audiences worldwide.
                                </p>
                                <Link to="/about" className="btn-primary">
                                    Our Story →
                                </Link>
                            </motion.div>

                            <motion.div
                                className="home__about-visual"
                                initial={{ opacity: 0, x: 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            >
                                <div className="home__about-box">
                                    <span className="home__about-box-icon">🎥</span>
                                    <span className="home__about-box-text">Creating Cinema</span>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Coming Soon Section - Replaces Projects */}
                <section className="home__projects">
                    <div className="container">
                        <motion.div
                            className="home__coming-soon"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="home__coming-soon-icon">🎬</span>
                            <h2 className="section-title">Projects Coming Soon</h2>
                            <p className="home__coming-soon-text">
                                We're a newly launched production company, and exciting projects
                                are in the works. Follow our journey as we bring captivating
                                stories to life. Stay tuned for announcements!
                            </p>
                            <Link to="/contact" className="btn-primary">
                                Partner With Us →
                            </Link>
                        </motion.div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="home__cta">
                    <div className="container">
                        <motion.div
                            className="home__cta-content"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2>Ready to Create Something Extraordinary?</h2>
                            <p>Let's bring your vision to life with cinematic excellence.</p>
                            <Link to="/contact" className="btn-primary btn-primary--large">
                                Start Your Project →
                            </Link>
                        </motion.div>
                    </div>
                </section>
            </div>
        </PageTransition>
    );
};

export default Home;
