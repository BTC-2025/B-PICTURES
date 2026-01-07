import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition from '../components/shared/PageTransition';
import './About.css';

const About = () => {
    const values = [
        {
            title: 'Creativity',
            description: 'Pushing boundaries and exploring new frontiers in visual storytelling.',
            icon: '✨',
        },
        {
            title: 'Excellence',
            description: 'Committed to the highest standards in every frame we produce.',
            icon: '🏆',
        },
        {
            title: 'Passion',
            description: 'Every project is fueled by our deep love for the art of cinema.',
            icon: '❤️',
        },
        {
            title: 'Innovation',
            description: 'Embracing cutting-edge technology to create immersive experiences.',
            icon: '💡',
        },
    ];

    const whatWeOffer = [
        {
            title: 'Feature Films',
            description: 'Compelling narratives brought to life with cinematic excellence.',
            icon: '🎬',
        },
        {
            title: 'Short Films',
            description: 'Impactful stories that resonate in every frame.',
            icon: '🎞️',
        },
        {
            title: 'Music Videos',
            description: 'Visual storytelling that elevates artists and their music.',
            icon: '🎵',
        },
        {
            title: 'Commercials',
            description: 'High-impact advertising content that captivates audiences.',
            icon: '📺',
        },
    ];

    return (
        <PageTransition>
            <div className="about-page">
                {/* Hero Section */}
                <section className="about-page__hero">
                    <div className="about-page__hero-bg" />
                    <div className="about-page__hero-overlay" />

                    <div className="container">
                        <motion.div
                            className="about-page__hero-content"
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="about-page__hero-label">Our Story</span>
                            <h1 className="about-page__hero-title">
                                About <span className="text-gold">B-Pictures</span>
                            </h1>
                            <p className="about-page__hero-desc">
                                A newly launched film production company born from passion,
                                driven by vision, and committed to extraordinary storytelling.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Story Section */}
                <section className="about-page__story">
                    <div className="container">
                        <div className="about-page__story-content">
                            <motion.div
                                className="about-page__story-text"
                                initial={{ opacity: 0, x: -40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            >
                                <h2>The Beginning of Something Special</h2>
                                <p>
                                    B-Pictures is a brand new film production company, just getting
                                    started on our journey to create extraordinary cinematic experiences.
                                    We believe in the power of storytelling to inspire, to challenge,
                                    and to unite.
                                </p>
                                <p>
                                    Our vision is to build a studio that produces films connecting
                                    emotionally with audiences worldwide. We're assembling a team of
                                    passionate creatives — directors, cinematographers, writers, and
                                    producers who share our unwavering commitment to artistic excellence.
                                </p>
                                <p>
                                    As a newly established studio, we carry the energy of fresh
                                    perspectives while honoring the timeless traditions of cinema.
                                    We're not just planning to make films — we're building a legacy
                                    of unforgettable stories.
                                </p>
                            </motion.div>

                            <motion.div
                                className="about-page__story-visual"
                                initial={{ opacity: 0, x: 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            >
                                <div className="about-page__story-card">
                                    <span className="about-page__story-icon">🎬</span>
                                    <span className="about-page__story-tagline">
                                        "We Create Experiences"
                                    </span>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Values Section */}
                <section className="about-page__values">
                    <div className="container">
                        <motion.div
                            className="about-page__section-header"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="section-title">Our Core Values</h2>
                            <p className="section-subtitle">
                                The principles that will guide everything we create
                            </p>
                        </motion.div>

                        <div className="about-page__values-grid">
                            {values.map((value, index) => (
                                <motion.div
                                    key={index}
                                    className="about-page__value-card"
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.6 }}
                                    whileHover={{ y: -8 }}
                                >
                                    <span className="about-page__value-icon">{value.icon}</span>
                                    <h3>{value.title}</h3>
                                    <p>{value.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* What We'll Create Section (Replaces Timeline) */}
                <section className="about-page__offerings">
                    <div className="container">
                        <motion.div
                            className="about-page__section-header"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="section-title">What We'll Create</h2>
                            <p className="section-subtitle">
                                Our vision for the types of productions we'll bring to life
                            </p>
                        </motion.div>

                        <div className="about-page__offerings-grid">
                            {whatWeOffer.map((item, index) => (
                                <motion.div
                                    key={index}
                                    className="about-page__offering-card"
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.6 }}
                                    whileHover={{ y: -8 }}
                                >
                                    <span className="about-page__offering-icon">{item.icon}</span>
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Join Us CTA (Replaces Team Section) */}
                <section className="about-page__join">
                    <div className="container">
                        <motion.div
                            className="about-page__join-content"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="about-page__join-icon">🌟</span>
                            <h2>Join Our Journey</h2>
                            <p>
                                We're at the beginning of an exciting adventure. Whether you're
                                a talented creative looking to collaborate, an investor interested
                                in film production, or someone with a story to tell — we'd love
                                to connect with you.
                            </p>
                            <Link to="/contact" className="btn-primary">
                                Get In Touch →
                            </Link>
                        </motion.div>
                    </div>
                </section>
            </div>
        </PageTransition>
    );
};

export default About;
