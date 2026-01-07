import React, { useEffect, useRef, useState } from 'react';
import './Gallery.css';

const Gallery = () => {
    const sectionRef = useRef(null);
    const [selectedImage, setSelectedImage] = useState(null);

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

    // Placeholder gallery items with gradient colors
    const galleryItems = [
        { id: 1, title: 'Behind the Scenes', category: 'Production', gradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)' },
        { id: 2, title: 'Studio Setup', category: 'Equipment', gradient: 'linear-gradient(135deg, #0d1b2a 0%, #1b263b 100%)' },
        { id: 3, title: 'Script Reading', category: 'Pre-Production', gradient: 'linear-gradient(135deg, #2d132c 0%, #1a1a2e 100%)' },
        { id: 4, title: 'Cinematography', category: 'Production', gradient: 'linear-gradient(135deg, #1b263b 0%, #0d1b2a 100%)' },
        { id: 5, title: 'Color Grading', category: 'Post-Production', gradient: 'linear-gradient(135deg, #16213e 0%, #1a1a2e 100%)' },
        { id: 6, title: 'Sound Design', category: 'Post-Production', gradient: 'linear-gradient(135deg, #1a1a2e 0%, #2d132c 100%)' },
    ];

    const openModal = (item) => {
        setSelectedImage(item);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setSelectedImage(null);
        document.body.style.overflow = '';
    };

    return (
        <section id="gallery" className="gallery section" ref={sectionRef}>
            <div className="container">
                <div className="gallery__header scroll-animate">
                    <h2 className="section-title">Visual Reel</h2>
                    <p className="section-subtitle">
                        A glimpse into our creative process and the artistry behind our productions.
                    </p>
                </div>

                <div className="gallery__grid">
                    {galleryItems.map((item, index) => (
                        <div
                            key={item.id}
                            className={`gallery__item scroll-animate gallery__item--${index + 1}`}
                            style={{ transitionDelay: `${index * 0.1}s` }}
                            onClick={() => openModal(item)}
                        >
                            <div
                                className="gallery__image"
                                style={{ background: item.gradient }}
                            >
                                <div className="gallery__placeholder">
                                    <span className="gallery__placeholder-icon">🎥</span>
                                </div>
                            </div>
                            <div className="gallery__overlay">
                                <div className="gallery__vignette" />
                                <div className="gallery__content">
                                    <span className="gallery__category">{item.category}</span>
                                    <h3 className="gallery__title">{item.title}</h3>
                                    <span className="gallery__view">View</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Fullscreen Modal */}
            {selectedImage && (
                <div className="gallery__modal" onClick={closeModal}>
                    <button className="gallery__modal-close" onClick={closeModal}>
                        ✕
                    </button>
                    <div className="gallery__modal-content" onClick={(e) => e.stopPropagation()}>
                        <div
                            className="gallery__modal-image"
                            style={{ background: selectedImage.gradient }}
                        >
                            <div className="gallery__modal-placeholder">
                                <span className="gallery__modal-icon">🎥</span>
                                <span className="gallery__modal-text">{selectedImage.title}</span>
                            </div>
                        </div>
                        <div className="gallery__modal-info">
                            <span className="gallery__modal-category">{selectedImage.category}</span>
                            <h3 className="gallery__modal-title">{selectedImage.title}</h3>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Gallery;
