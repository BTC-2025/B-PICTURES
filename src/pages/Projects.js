import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition from '../components/shared/PageTransition';
import './Projects.css';

const Projects = () => {
    return (
        <PageTransition>
            <div className="projects-page">
                {/* Hero Section */}
                <section className="projects-page__hero">
                    <div className="projects-page__hero-bg" />
                    <div className="projects-page__hero-overlay" />

                    <div className="container">
                        <motion.div
                            className="projects-page__hero-content"
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="projects-page__hero-label">Our Work</span>
                            <h1 className="projects-page__hero-title">
                                <span className="text-gold">Projects</span> & Productions
                            </h1>
                            <p className="projects-page__hero-desc">
                                We're just getting started. Exciting projects are on the horizon.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Coming Soon Main Section */}
                <section className="projects-page__empty">
                    <div className="container">
                        <motion.div
                            className="projects-page__empty-content"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="projects-page__empty-icon-wrapper">
                                <span className="projects-page__empty-icon">🎬</span>
                                <div className="projects-page__empty-glow" />
                            </div>

                            <h2>Coming Soon</h2>
                            <p className="projects-page__empty-desc">
                                B-Pictures is a newly launched film production company.
                                We're currently in the early stages of developing our first
                                slate of projects that will showcase our vision for
                                extraordinary storytelling.
                            </p>

                            <div className="projects-page__empty-features">
                                <div className="projects-page__empty-feature">
                                    <span className="projects-page__empty-feature-icon">🎥</span>
                                    <h4>Feature Films</h4>
                                    <p>Compelling narratives with cinematic excellence</p>
                                </div>
                                <div className="projects-page__empty-feature">
                                    <span className="projects-page__empty-feature-icon">📺</span>
                                    <h4>Series & Shows</h4>
                                    <p>Engaging episodic content for modern audiences</p>
                                </div>
                                <div className="projects-page__empty-feature">
                                    <span className="projects-page__empty-feature-icon">🎵</span>
                                    <h4>Music Videos</h4>
                                    <p>Visual storytelling that elevates music</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Collaborate CTA */}
                <section className="projects-page__coming-soon">
                    <div className="container">
                        <motion.div
                            className="projects-page__coming-soon-content"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="projects-page__coming-soon-icon">✨</span>
                            <h2>Be Part of Our Journey</h2>
                            <p>
                                We're looking for talented creators, writers, and collaborators
                                to help bring our vision to life. If you have a story to tell
                                or want to be part of something extraordinary, let's connect.
                            </p>
                            <Link to="/contact" className="btn-primary">
                                Collaborate With Us →
                            </Link>
                        </motion.div>
                    </div>
                </section>
            </div>
        </PageTransition>
    );
};

export default Projects;
