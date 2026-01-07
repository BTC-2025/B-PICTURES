import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/shared/PageTransition';
import './Gallery.css';

const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [filter, setFilter] = useState('all');

    const galleryItems = [
        { id: 1, title: 'Behind the Scenes', category: 'production', gradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)' },
        { id: 2, title: 'Studio Setup', category: 'equipment', gradient: 'linear-gradient(135deg, #0d1b2a 0%, #1b263b 100%)' },
        { id: 3, title: 'Script Reading', category: 'preproduction', gradient: 'linear-gradient(135deg, #2d132c 0%, #1a1a2e 100%)' },
        { id: 4, title: 'Cinematography', category: 'production', gradient: 'linear-gradient(135deg, #1b263b 0%, #0d1b2a 100%)' },
        { id: 5, title: 'Color Grading', category: 'postproduction', gradient: 'linear-gradient(135deg, #16213e 0%, #1a1a2e 100%)' },
        { id: 6, title: 'Sound Design', category: 'postproduction', gradient: 'linear-gradient(135deg, #1a1a2e 0%, #2d132c 100%)' },
        { id: 7, title: 'Set Design', category: 'production', gradient: 'linear-gradient(135deg, #0d1b2a 0%, #16213e 100%)' },
        { id: 8, title: 'Casting Session', category: 'preproduction', gradient: 'linear-gradient(135deg, #1a1a2e 0%, #0d1b2a 100%)' },
        { id: 9, title: 'Visual Effects', category: 'postproduction', gradient: 'linear-gradient(135deg, #16213e 0%, #2d132c 100%)' },
    ];

    const categories = [
        { id: 'all', label: 'All' },
        { id: 'production', label: 'Production' },
        { id: 'preproduction', label: 'Pre-Production' },
        { id: 'postproduction', label: 'Post-Production' },
        { id: 'equipment', label: 'Equipment' },
    ];

    const filteredItems = filter === 'all'
        ? galleryItems
        : galleryItems.filter(item => item.category === filter);

    const openModal = (item) => {
        setSelectedImage(item);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setSelectedImage(null);
        document.body.style.overflow = '';
    };

    return (
        <PageTransition>
            <div className="gallery-page">
                {/* Hero Section */}
                <section className="gallery-page__hero">
                    <div className="gallery-page__hero-bg" />
                    <div className="gallery-page__hero-overlay" />

                    <div className="container">
                        <motion.div
                            className="gallery-page__hero-content"
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="gallery-page__hero-label">Visual Reel</span>
                            <h1 className="gallery-page__hero-title">
                                Our <span className="text-gold">Gallery</span>
                            </h1>
                            <p className="gallery-page__hero-desc">
                                A glimpse into our creative process and the artistry behind our productions.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Filters */}
                <section className="gallery-page__filters">
                    <div className="container">
                        <div className="gallery-page__filter-buttons">
                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    className={`gallery-page__filter-btn ${filter === cat.id ? 'gallery-page__filter-btn--active' : ''}`}
                                    onClick={() => setFilter(cat.id)}
                                >
                                    {cat.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Gallery Grid */}
                <section className="gallery-page__grid-section">
                    <div className="container">
                        <motion.div className="gallery-page__grid" layout>
                            <AnimatePresence mode="popLayout">
                                {filteredItems.map((item) => (
                                    <motion.div
                                        key={item.id}
                                        className="gallery-page__item"
                                        layout
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.4 }}
                                        onClick={() => openModal(item)}
                                        whileHover={{ scale: 1.03 }}
                                    >
                                        <div
                                            className="gallery-page__item-image"
                                            style={{ background: item.gradient }}
                                        >
                                            <div className="gallery-page__item-placeholder">
                                                <span>🎥</span>
                                            </div>
                                        </div>
                                        <div className="gallery-page__item-overlay">
                                            <div className="gallery-page__item-vignette" />
                                            <div className="gallery-page__item-content">
                                                <span className="gallery-page__item-category">
                                                    {categories.find(c => c.id === item.category)?.label}
                                                </span>
                                                <h3>{item.title}</h3>
                                                <span className="gallery-page__item-view">View →</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </motion.div>
                    </div>
                </section>

                {/* Modal */}
                <AnimatePresence>
                    {selectedImage && (
                        <motion.div
                            className="gallery-page__modal"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={closeModal}
                        >
                            <button className="gallery-page__modal-close" onClick={closeModal}>
                                ✕
                            </button>
                            <motion.div
                                className="gallery-page__modal-content"
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div
                                    className="gallery-page__modal-image"
                                    style={{ background: selectedImage.gradient }}
                                >
                                    <div className="gallery-page__modal-placeholder">
                                        <span>🎥</span>
                                        <span className="gallery-page__modal-title">{selectedImage.title}</span>
                                    </div>
                                </div>
                                <div className="gallery-page__modal-info">
                                    <span className="gallery-page__modal-category">
                                        {categories.find(c => c.id === selectedImage.category)?.label}
                                    </span>
                                    <h3>{selectedImage.title}</h3>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </PageTransition>
    );
};

export default Gallery;
