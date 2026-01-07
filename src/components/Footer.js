import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import logo from '../assets/B (9).png';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer__glow" />

            <div className="container">
                <div className="footer__content">
                    <Link to="/" className="footer__logo">
                        <img src={logo} alt="B-Pictures" className="footer__logo-img" />
                    </Link>

                    <div className="footer__tagline">
                        Creating Cinematic Experiences
                    </div>

                    <div className="footer__divider" />

                    <div className="footer__bottom">
                        <p className="footer__copyright">
                            © {currentYear} B-Pictures — All Rights Reserved
                        </p>

                        <div className="footer__links">
                            <Link to="/contact" className="footer__link">Contact</Link>
                            <span className="footer__separator">|</span>
                            <Link to="/about" className="footer__link">About</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
