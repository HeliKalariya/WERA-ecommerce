import { useState, useEffect } from "react";
import { motion } from "framer-motion";

// Import images
import image1 from "../assets/dicount3.png";
import image2 from "../assets/home19.png"; 
import image3 from "../assets/home20.png"; 

const images = [
  { src: image1, height: "h-[250px] sm:h-[300px] md:h-[400px] lg:h-[800px]" },
  { src: image2, height: "h-[250px] sm:h-[300px] md:h-[400px] lg:h-[800px]" },
  { src: image3, height: "h-[250px] sm:h-[300px] md:h-[400px] lg:h-[800px]" },
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-320 z-10 h-[500px] sm:h-[500px] lg:h-[700px] bg-[#e2cdae] overflow-hidden">
      {images.map((img, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: index === currentIndex ? 1 : 0 }}
          transition={{ duration: 1 }}
          className={`absolute w-full h-full ${index === currentIndex ? "block" : "hidden"}`}
        >
          <motion.img
            src={img.src}
            alt={`Slide ${index}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className={`w-full h-full object-cover ${img.height}`}
          />
        </motion.div>
      ))}

      {/* Navigation Dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex ? "bg-black" : "bg-gray-400"
            }`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}