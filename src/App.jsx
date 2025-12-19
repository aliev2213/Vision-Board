import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import VisionJourney from './components/VisionJourney';
import initialImages from './initialImages';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const [started, setStarted] = useState(false);
  const [images] = useState(() => {
    const saved = localStorage.getItem('visionBoardImages_v3');
    // For this update, we want to FORCE new images to ensure the new one appears
    // so we might want to merge or just reset if the ID 0 isn't there.
    // simpler: just load initialImages for this session or if array is empty
    if (saved) {
      const parsed = JSON.parse(saved);
      // Check if our new hero image is there, if not, prepend it
      if (!parsed.find(img => img.id === 0)) {
        return [initialImages[0], ...parsed];
      }
      return parsed;
    }
    return initialImages;
  });

  const handleEnter = () => {
    setStarted(true);
  };

  return (
    <main>
      <AnimatePresence mode='wait'>
        {!started && (
          <motion.div
            key="hero"
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8 }}
          >
            <Hero onEnter={handleEnter} />
          </motion.div>
        )}

        {started && (
          <motion.div
            key="journey"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <VisionJourney images={images} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;
