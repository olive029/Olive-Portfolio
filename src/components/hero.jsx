// src/components/Hero.jsx
import { useState, useEffect } from 'react';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const texts = [
    { heading: "Hi, I'm Munjogu Olive", subtitle: "Web Developer & UI/UX Enthusiast" }
  ];

  useEffect(() => {
    const currentText = texts[0];
    
    const typeWriter = () => {
      if (!isDeleting) {
        // Typing logic
        if (currentIndex < currentText.heading.length) {
          setDisplayText(currentText.heading.substring(0, currentIndex + 1));
          setCurrentIndex(currentIndex + 1);
        } else {
          // Start deleting after a pause
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        // Deleting logic
        if (currentIndex > 0) {
          setDisplayText(currentText.heading.substring(0, currentIndex - 1));
          setCurrentIndex(currentIndex - 1);
        } else {
          setIsDeleting(false);
          // Restart typing
          setTimeout(() => setCurrentIndex(0), 500);
        }
      }
    };

    const timer = setTimeout(typeWriter, isDeleting ? 50 : 100);
    return () => clearTimeout(timer);
  }, [currentIndex, isDeleting]);

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative pt-20">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <div className="hero-content">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-blue-800 dark:text-blue-300 font-secondary">
            {displayText}
            <span className="cursor-blink">|</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8">
            Web Developer & UI/UX Enthusiast
          </p>
          
          <div className="flex justify-center space-x-4">
            <button 
              onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300 transform hover:scale-105"
            >
              View My Work
            </button>
            <button 
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="border-2 border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;