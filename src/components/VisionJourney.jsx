import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, ArrowRight } from 'lucide-react';
import './VisionJourney.css';

const VisionJourney = ({ images }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    const currentImage = images[currentIndex];

    // Auto-advance if needed, or just let user explore
    // keeping it manual for "Immersive Journey" feel

    return (
        <div className="journey-container">
            <AnimatePresence mode='wait'>
                <motion.div
                    key={currentImage.id || currentIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="journey-background"
                >
                    <div
                        className="bg-image"
                        style={{ backgroundImage: `url(${currentImage.src})` }}
                    />
                    <div className="bg-overlay" />
                </motion.div>
            </AnimatePresence>

            <div className="journey-content">
                <motion.div
                    key={`text-${currentIndex}`}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="text-container"
                >
                    <h2 className="journey-title gradient-text">{currentImage.description}</h2>
                    <div className="journey-divider" />
                    <p className="journey-plan">{currentImage.plan}</p>
                </motion.div>

                <div className="journey-controls">
                    <button onClick={prevSlide} className="nav-btn prev">
                        <ChevronLeft size={32} />
                    </button>
                    <div className="progress-indicators">
                        {images.map((_, idx) => (
                            <div
                                key={idx}
                                className={`indicator ${idx === currentIndex ? 'active' : ''}`}
                                onClick={() => setCurrentIndex(idx)}
                            />
                        ))}
                    </div>
                    <button onClick={nextSlide} className="nav-btn next">
                        <ChevronRight size={32} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VisionJourney;
