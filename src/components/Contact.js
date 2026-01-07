import React, { useEffect, useRef, useState } from 'react';
import './Contact.css';

const Contact = () => {
    const sectionRef = useRef(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
    });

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

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Form submission logic would go here
        console.log('Form submitted:', formData);
        alert('Thank you for your message! We will get back to you soon.');
        setFormData({ name: '', email: '', phone: '', message: '' });
    };

    const socialLinks = [
        {
            name: 'Instagram',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" strokeLinecap="round" strokeLinejoin="round" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
            href: '#'
        },
        {
            name: 'Twitter',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
            href: '#'
        },
        {
            name: 'YouTube',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.33z" strokeLinecap="round" strokeLinejoin="round" />
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
            href: '#'
        },
        {
            name: 'LinkedIn',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" strokeLinecap="round" strokeLinejoin="round" />
                    <rect x="2" y="9" width="4" height="12" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="4" cy="4" r="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
            href: '#'
        },
    ];

    return (
        <section id="contact" className="contact section" ref={sectionRef}>
            <div className="contact__background">
                <div className="contact__gradient" />
                <div className="contact__lines">
                    <div className="contact__line" />
                    <div className="contact__line" />
                </div>
            </div>

            <div className="container">
                <div className="contact__content">
                    <div className="contact__info scroll-animate">
                        <h2 className="contact__title">Work With B-Pictures</h2>
                        <p className="contact__subtitle">
                            For collaborations, casting, business inquiries, and creative partnerships — reach out to us.
                        </p>

                        <div className="contact__details">
                            <div className="contact__detail">
                                <span className="contact__detail-label">Email</span>
                                <a href="mailto:hello@bpictures.com" className="contact__detail-value">
                                    hello@bpictures.com
                                </a>
                            </div>
                            <div className="contact__detail">
                                <span className="contact__detail-label">Location</span>
                                <span className="contact__detail-value">Los Angeles, California</span>
                            </div>
                        </div>

                        <div className="contact__social">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.href}
                                    className="contact__social-link"
                                    aria-label={social.name}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    <form className="contact__form scroll-animate" onSubmit={handleSubmit}>
                        <div className="contact__form-row">
                            <div className="contact__field">
                                <label htmlFor="name" className="contact__label">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="contact__input"
                                    placeholder="Your name"
                                    required
                                />
                            </div>
                            <div className="contact__field">
                                <label htmlFor="email" className="contact__label">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="contact__input"
                                    placeholder="your@email.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="contact__field">
                            <label htmlFor="phone" className="contact__label">Phone</label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="contact__input"
                                placeholder="+1 (555) 000-0000"
                            />
                        </div>

                        <div className="contact__field">
                            <label htmlFor="message" className="contact__label">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                className="contact__textarea"
                                placeholder="Tell us about your project or inquiry..."
                                rows="5"
                                required
                            />
                        </div>

                        <button type="submit" className="contact__submit btn-primary">
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
