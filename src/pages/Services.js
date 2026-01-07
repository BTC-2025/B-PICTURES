import React from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/shared/PageTransition';
import './Services.css';

const Services = () => {
    const services = [
        {
            icon: '🎬',
            title: 'Film & Movie Production',
            description: 'Full-scale feature film production from concept to premiere. We handle every aspect including pre-production planning, casting, filming, and distribution partnerships.',
            features: ['Feature Films', 'Documentary Films', 'Independent Cinema', 'Co-Productions'],
        },
        {
            icon: '📺',
            title: 'Short Films & Web Series',
            description: 'Compelling short-form content and episodic series optimized for digital platforms, streaming services, and film festivals.',
            features: ['Short Films', 'Web Series', 'Pilot Episodes', 'Digital Content'],
        },
        {
            icon: '🎵',
            title: 'Music Videos',
            description: 'Visually stunning music videos that elevate artists\' vision with creative cinematography, innovative concepts, and professional execution.',
            features: ['Concept Development', 'Performance Videos', 'Narrative Videos', 'Lyric Videos'],
        },
        {
            icon: '📢',
            title: 'Ad Films & Commercials',
            description: 'High-impact advertising content that captures attention and drives brand engagement across television, digital, and social platforms.',
            features: ['TV Commercials', 'Digital Ads', 'Brand Films', 'Social Media Content'],
        },
        {
            icon: '✍️',
            title: 'Script & Story Development',
            description: 'Expert screenplay writing and story development services to transform your ideas into compelling narratives ready for production.',
            features: ['Screenwriting', 'Story Consulting', 'Script Doctoring', 'Adaptation'],
        },
        {
            icon: '🎞️',
            title: 'Post-Production & Editing',
            description: 'Professional post-production services including editing, color grading, VFX, sound design, and final mastering for theatrical release.',
            features: ['Video Editing', 'Color Grading', 'VFX & CGI', 'Sound Design'],
        },
    ];

    const process = [
        { step: '01', title: 'Discovery', desc: 'Understanding your vision and goals' },
        { step: '02', title: 'Development', desc: 'Script, storyboard, and planning' },
        { step: '03', title: 'Production', desc: 'Bringing the vision to life' },
        { step: '04', title: 'Post', desc: 'Editing, VFX, and final touches' },
        { step: '05', title: 'Delivery', desc: 'Distribution and premiere' },
    ];

    return (
        <PageTransition>
            <div className="services-page">
                {/* Hero Section */}
                <section className="services-page__hero">
                    <div className="services-page__hero-bg" />
                    <div className="services-page__hero-overlay" />

                    <div className="container">
                        <motion.div
                            className="services-page__hero-content"
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="services-page__hero-label">What We Offer</span>
                            <h1 className="services-page__hero-title">
                                Our <span className="text-gold">Services</span>
                            </h1>
                            <p className="services-page__hero-desc">
                                Comprehensive production services tailored to bring your
                                creative vision to life with cinematic excellence.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Services Grid */}
                <section className="services-page__grid-section">
                    <div className="container">
                        <div className="services-page__grid">
                            {services.map((service, index) => (
                                <motion.div
                                    key={index}
                                    className="services-page__card"
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.6 }}
                                    whileHover={{ y: -10 }}
                                >
                                    <div className="services-page__card-header">
                                        <span className="services-page__card-icon">{service.icon}</span>
                                        <h3>{service.title}</h3>
                                    </div>
                                    <p className="services-page__card-desc">{service.description}</p>
                                    <ul className="services-page__card-features">
                                        {service.features.map((feature, i) => (
                                            <li key={i}>{feature}</li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Process Section */}
                <section className="services-page__process">
                    <div className="container">
                        <motion.div
                            className="services-page__section-header"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="section-title">Our Process</h2>
                            <p className="section-subtitle">
                                From initial concept to final delivery, we guide you through every step
                            </p>
                        </motion.div>

                        <div className="services-page__process-steps">
                            {process.map((item, index) => (
                                <motion.div
                                    key={index}
                                    className="services-page__step"
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.6 }}
                                >
                                    <span className="services-page__step-number">{item.step}</span>
                                    <h4>{item.title}</h4>
                                    <p>{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="services-page__cta">
                    <div className="container">
                        <motion.div
                            className="services-page__cta-content"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                        >
                            <h2>Ready to Start Your Project?</h2>
                            <p>Let's discuss how we can bring your vision to life.</p>
                            <a href="/contact" className="btn-primary">
                                Get In Touch →
                            </a>
                        </motion.div>
                    </div>
                </section>
            </div>
        </PageTransition>
    );
};

export default Services;
