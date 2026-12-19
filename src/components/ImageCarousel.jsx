import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "./ImageCarousel.scss";

const ImageCarousel = ({ images }) => {
  const [index, setIndex] = useState(0);

  if (!images || images.length === 0) return null;

  const prev = () => {
    setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  };

  const next = () => {
    setIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  };

  return (
    <div className="carousel">

      <div className="carousel-image-container">

        <AnimatePresence mode="wait">
          <motion.img key={index} src={images[index]} alt={`Project screenshot ${index + 1}`} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} />
        </AnimatePresence>

        {images.length > 1 && (
          <>
            <button className="arrow left" onClick={prev} aria-label="Previous image" >
              ‹
            </button>

            <button className="arrow right" onClick={next} aria-label="Next image">
              ›
            </button>
          </>
        )}

        <div className="image-counter">
          {index + 1} / {images.length}
        </div>

      </div>

      {images.length > 1 && (
        <div className="dots">
          {images.map((_, i) => (
            <button key={i} className={i === index ? "dot active" : "dot"} onClick={() => setIndex(i)} aria-label={`Go to image ${i + 1}`} aria-current={i === index ? "true" : undefined}/>
          ))}
        </div>
      )}

    </div>
  );
};

export default ImageCarousel;
