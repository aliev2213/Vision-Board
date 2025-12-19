import React, { useRef } from 'react';
import { Upload, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import './VisionBoard.css';

const ImageUpload = ({ onUpload }) => {
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (event) => {
                onUpload(event.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="upload-card"
            onClick={() => fileInputRef.current.click()}
        >
            <div className="upload-content">
                <div className="icon-wrapper">
                    <Plus className="upload-icon" />
                </div>
                <p className="upload-text-main">Add to Board</p>
                <p className="upload-text-sub">Upload Image</p>
            </div>
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden-input"
            />
        </motion.div>
    );
};

export default ImageUpload;
