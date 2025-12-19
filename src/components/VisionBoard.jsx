import React from 'react';
import { motion } from 'framer-motion';
import ImageUpload from './ImageUpload';
import { X } from 'lucide-react';
import './VisionBoard.css';

const VisionBoard = ({ images, onAddImage, onRemoveImage }) => {
    return (
        <div className="board-container">
            <div className="board-grid">
                <ImageUpload onUpload={onAddImage} />

                {images.map((img, index) => (
                    <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        key={img.id || index}
                        className="board-item-card"
                    >
                        <img
                            src={img.src}
                            alt="Vision"
                            className="board-img"
                        />
                        <div className="image-overlay" />
                        <button
                            onClick={() => onRemoveImage(img.id)}
                            className="delete-btn"
                        >
                            <X size={16} />
                        </button>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default VisionBoard;
