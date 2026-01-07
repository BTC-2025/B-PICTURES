import React, { useState } from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/shared/PageTransition';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });

        setTimeout(() => setIsSubmitted(false), 5000);
    };

    const contactInfo = [
        { icon: '📧', label: 'Email', value: 'bpicturesinfo@gmail.com', href: 'mailto:bpicturesinfo@gmail.com' },
        { icon: '📞', label: 'Phone', value: '+91 94443 69625', href: 'tel:+919444369625' },
        { icon: '📍', label: 'Location', value: 'Tiruvallur, Tamil Nadu', href: null },
    ];

    const socialLinks = [
        { name: 'Instagram', icon: '📸', href: '#' },
        { name: 'YouTube', icon: '🎬', href: '#' },
        { name: 'Facebook', icon: '📘', href: '#' },
    ];

    return (
        <PageTransition>
            <div className="contact-page">
                {/* Hero Section */}
                <section className="contact-page__hero">
                    <div className="contact-page__hero-bg" />
                    <div className="contact-page__hero-overlay" />

                    <div className="container">
                        <motion.div
                            className="contact-page__hero-content"
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="contact-page__hero-label">Get In Touch</span>
                            <h1 className="contact-page__hero-title">
                                Work With <span className="text-gold">B-Pictures</span>
                            </h1>
                            <p className="contact-page__hero-desc">
                                For collaborations, casting, business inquiries, and creative partnerships — reach out to us.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Contact Section */}
                <section className="contact-page__main">
                    <div className="container">
                        <div className="contact-page__grid">
                            {/* Contact Info */}
                            <motion.div
                                className="contact-page__info"
                                initial={{ opacity: 0, x: -40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            >
                                <h2>Let's Create Together</h2>
                                <p>
                                    Whether you have a project in mind or want to explore collaboration
                                    opportunities, we'd love to hear from you.
                                </p>

                                <div className="contact-page__info-list">
                                    {contactInfo.map((item, index) => (
                                        <div key={index} className="contact-page__info-item">
                                            <span className="contact-page__info-icon">{item.icon}</span>
                                            <div>
                                                <span className="contact-page__info-label">{item.label}</span>
                                                {item.href ? (
                                                    <a href={item.href} className="contact-page__info-value">
                                                        {item.value}
                                                    </a>
                                                ) : (
                                                    <span className="contact-page__info-value">{item.value}</span>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="contact-page__social">
                                    <h3>Follow Us</h3>
                                    <div className="contact-page__social-links">
                                        {socialLinks.map((social, index) => (
                                            <a
                                                key={index}
                                                href={social.href}
                                                className="contact-page__social-link"
                                                aria-label={social.name}
                                            >
                                                {social.icon}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>

                            {/* Contact Form */}
                            <motion.div
                                className="contact-page__form-wrapper"
                                initial={{ opacity: 0, x: 40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            >
                                {isSubmitted ? (
                                    <div className="contact-page__success">
                                        <span className="contact-page__success-icon">✓</span>
                                        <h3>Message Sent!</h3>
                                        <p>Thank you for reaching out. We'll get back to you soon.</p>
                                    </div>
                                ) : (
                                    <form className="contact-page__form" onSubmit={handleSubmit}>
                                        <div className="contact-page__form-row">
                                            <div className="contact-page__field">
                                                <label htmlFor="name">Name *</label>
                                                <input
                                                    type="text"
                                                    id="name"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    placeholder="Your name"
                                                    required
                                                />
                                            </div>
                                            <div className="contact-page__field">
                                                <label htmlFor="email">Email *</label>
                                                <input
                                                    type="email"
                                                    id="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    placeholder="your@email.com"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="contact-page__form-row">
                                            <div className="contact-page__field">
                                                <label htmlFor="phone">Phone</label>
                                                <input
                                                    type="tel"
                                                    id="phone"
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                    placeholder="+1 (555) 000-0000"
                                                />
                                            </div>
                                            <div className="contact-page__field">
                                                <label htmlFor="subject">Subject</label>
                                                <select
                                                    id="subject"
                                                    name="subject"
                                                    value={formData.subject}
                                                    onChange={handleChange}
                                                >
                                                    <option value="">Select a topic</option>
                                                    <option value="collaboration">Collaboration</option>
                                                    <option value="casting">Casting Inquiry</option>
                                                    <option value="business">Business Partnership</option>
                                                    <option value="press">Press & Media</option>
                                                    <option value="other">Other</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="contact-page__field">
                                            <label htmlFor="message">Message *</label>
                                            <textarea
                                                id="message"
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                placeholder="Tell us about your project or inquiry..."
                                                rows="6"
                                                required
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            className="contact-page__submit btn-primary"
                                            disabled={isSubmitting}
                                        >
                                            {isSubmitting ? 'Sending...' : 'Send Message →'}
                                        </button>
                                    </form>
                                )}
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Address Section */}
                <section className="contact-page__map">
                    <div className="contact-page__map-placeholder">
                        <span className="contact-page__map-icon">📍</span>
                        <div className="contact-page__address">
                            <h3>Our Office</h3>
                            <p>No.469, Pavalamalli Street</p>
                            <p>Narasimhapuram, Kakkalur</p>
                            <p>Tiruvallur - 602 003</p>
                            <p>Tamil Nadu, India</p>
                        </div>
                    </div>
                </section>
            </div>
        </PageTransition>
    );
};

export default Contact;
