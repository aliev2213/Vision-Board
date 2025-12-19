import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import './Hero.css';

const Hero = ({ onEnter }) => {
    const text = "If Ashraf Aliev had a Perfect Life in December 2026 what would it look like?";
    const words = text.split(" ");

    const containerStats = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.12, delayChildren: 0.04 * i },
        }),
    };

    const childStats = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
    };

    return (
        <motion.section
            initial="hidden"
            animate="visible"
            variants={containerStats}
            className="hero-section"
        >
            <h1 className="hero-title">
                {words.map((word, index) => (
                    <motion.span variants={childStats} key={index} className="word-wrapper">
                        {word === "Ashraf" || word === "Aliev" ? (
                            <span className="sc-gold">{word}</span>
                        ) : (
                            word
                        )}
                    </motion.span>
                ))}
            </h1>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3, duration: 1 }}
                className="hero-cta"
            >
                <button
                    onClick={onEnter}
                    className="start-btn"
                >
                    <span className="btn-text">Start Visualization</span>
                    <ArrowDown className="icon-bounce" />
                </button>
            </motion.div>
        </motion.section>
    );
};

export default Hero;
