import { useState } from 'react';

const Header = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLetsTalkClick = () => {
    scrollToSection('contact');
  };

  return (
    <>
      {/* Floating Talk Button */}
      <div 
        className="fixed right-8 bottom-8 w-15 h-15 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 dark:from-blue-600 dark:to-purple-600 text-white flex items-center justify-center text-2xl shadow-lg cursor-pointer z-50 transition-all duration-300 ease-in-out hover:scale-110 hover:shadow-xl animate-bounce"
        id="floating-talk-btn"
        onClick={handleLetsTalkClick}
      >
        <i className="fas fa-comments"></i>
        <span className="absolute right-16 bg-black bg-opacity-70 text-white px-3 py-2 rounded-2xl text-sm opacity-0 transition-opacity duration-300 pointer-events-none whitespace-nowrap hover:opacity-100">
          Let's Talk!
        </span>
      </div>

      {/* Header */}
      <header className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/20 py-4 px-8 mb-10">
        <nav>
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center text-2xl font-semibold">
              <span className="text-gray-800 dark:text-white transition-colors duration-300 tracking-tight">Olive</span>
              <span className="relative flex items-center mx-1 h-6">
                <svg width="14" height="12" viewBox="0 0 14 12" fill="none" className="text-gray-600 dark:text-gray-400 mx-0.5 transition-colors duration-300">
                  <path 
                    d="M1.83685 4.19021C2.50472 5.35898 3.23081 6.5572 3.80331 7.77375C4.05248 8.30325 4.35843 9.36185 4.81149 9.75018C5.73454 10.5414 6.29678 10.273 6.76796 9.06143C7.13194 8.12547 7.20283 7.08915 7.54655 6.12672C7.91111 5.10596 9.23909 6.70274 9.78252 7.06503C10.3171 7.42139 13.574 9.528 12.8869 7.60406C12.6687 6.99301 12.6107 6.33922 12.4777 5.70748C12.3451 5.07774 12.1099 4.28137 12.0784 3.65119C12.0399 2.88207 11.719 2.12838 11.719 1.3154" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
                <svg width="9" height="10" viewBox="0 0 9 10" fill="none" className="text-gray-600 dark:text-gray-400 mx-0.5 transition-colors duration-300">
                  <path 
                    d="M1 9C2.23995 7.12464 3.87268 5.18927 4.17593 2.59926C4.22017 2.22137 4.11111 0.731563 4.11111 1.04233C4.11111 1.49132 4.41831 2.03152 4.55761 2.40705C4.98522 3.55977 5.31447 4.69324 5.92593 5.70352C6.43274 6.54092 7.08081 7.96204 8 7.96204" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="text-gray-600 dark:text-gray-300 transition-colors duration-300 font-medium ml-1">Munjogu</span>
            </div>

            {/* Navigation Links */}
            <ul className="hidden md:flex items-center space-x-8 list-none m-0 p-0">
              <li>
                <a 
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('about');
                  }}
                  className="text-gray-600 dark:text-gray-300 font-medium text-base relative py-2 transition-all duration-300 hover:text-gray-800 dark:hover:text-white"
                >
                  About
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 hover:w-full"></span>
                </a>
              </li>
              <li>
                <a 
                  href="#skills"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('skills');
                  }}
                  className="text-gray-600 dark:text-gray-300 font-medium text-base relative py-2 transition-all duration-300 hover:text-gray-800 dark:hover:text-white"
                >
                  Skills
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 hover:w-full"></span>
                </a>
              </li>
              <li>
                <a 
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('projects');
                  }}
                  className="text-gray-600 dark:text-gray-300 font-medium text-base relative py-2 transition-all duration-300 hover:text-gray-800 dark:hover:text-white"
                >
                  Projects
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 hover:w-full"></span>
                </a>
              </li>
              <li className="relative">
                <button 
                  className="flex items-center space-x-1 text-gray-600 dark:text-gray-300 font-medium text-base px-3 py-2 rounded-lg transition-all duration-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-gray-800 dark:hover:text-white"
                  onMouseEnter={() => setIsDropdownOpen(true)}
                  onMouseLeave={() => setIsDropdownOpen(false)}
                >
                  <span>Contact</span>
                  <i className="fas fa-chevron-down text-xs"></i>
                </button>
                
                {isDropdownOpen && (
                  <div 
                    className="absolute top-full right-0 mt-2 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 py-2 min-w-[200px] z-50 transition-all duration-300"
                    onMouseEnter={() => setIsDropdownOpen(true)}
                    onMouseLeave={() => setIsDropdownOpen(false)}
                  >
                    <a 
                      href="https://wa.me/254748828016" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex items-center px-5 py-3 transition-all duration-200 hover:bg-gray-50 dark:hover:bg-gray-700 border-l-3 border-l-transparent hover:border-l-green-500"
                    >
                      <div className="w-6 mr-3 flex justify-center text-green-500">
                        <i className="fab fa-whatsapp"></i>
                      </div>
                      <span>WhatsApp</span>
                    </a>
                    <a 
                      href="tel:+254748828016" 
                      className="flex items-center px-5 py-3 transition-all duration-200 hover:bg-gray-50 dark:hover:bg-gray-700 border-l-3 border-l-transparent hover:border-l-green-500"
                    >
                      <div className="w-6 mr-3 flex justify-center text-green-500">
                        <i className="fas fa-phone"></i>
                      </div>
                      <span>Call</span>
                    </a>
                    <a 
                      href="mailto:omunjogu@gmail.com" 
                      className="flex items-center px-5 py-3 transition-all duration-200 hover:bg-gray-50 dark:hover:bg-gray-700 border-l-3 border-l-transparent hover:border-l-red-500"
                    >
                      <div className="w-6 mr-3 flex justify-center text-red-500">
                        <i className="fas fa-envelope"></i>
                      </div>
                      <span>Email</span>
                    </a>
                    <a 
                      href="https://github.com/Olive029" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex items-center px-5 py-3 transition-all duration-200 hover:bg-gray-50 dark:hover:bg-gray-700 border-l-3 border-l-transparent hover:border-l-gray-700 dark:hover:border-l-gray-300"
                    >
                      <div className="w-6 mr-3 flex justify-center text-gray-700 dark:text-gray-300">
                        <i className="fab fa-github"></i>
                      </div>
                      <span>GitHub</span>
                    </a>
                  </div>
                )}
              </li>
            </ul>

            {/* Mobile Menu Button */}
            <button className="md:hidden text-gray-600 dark:text-gray-300">
              <i className="fas fa-bars text-xl"></i>
            </button>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Header;