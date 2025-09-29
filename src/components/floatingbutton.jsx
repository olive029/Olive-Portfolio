// src/components/FloatingButton.jsx
import { useState, useEffect } from 'react';

const FloatingButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      setIsVisible(scrollTop > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  };

  if (!isVisible) return null;

  return (
    <div 
      className="fixed bottom-8 right-8 z-50 group cursor-pointer"
      onClick={scrollToContact}
    >
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 animate-bounce">
        <i className="fas fa-comments text-white text-xl"></i>
      </div>
      
      <div className="absolute right-16 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-70 text-white px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
        Let's Talk!
      </div>
    </div>
  );
};

export default FloatingButton;