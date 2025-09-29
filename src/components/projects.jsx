// src/components/Projects.jsx
import { useState, useEffect } from 'react';

const Projects = () => {
  const [activeModal, setActiveModal] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Infomatrics",
      description: "A web page keen on providing civic education and equipping the community with information and their civic responsibility.",
      modalDescription: "Infomatrics is a comprehensive civic education platform designed to empower communities with essential information about their civic responsibilities. The platform features interactive learning modules, real-time updates on civic matters, and tools to help citizens engage more effectively with their local government.",
      image: "project1.png",
      icon: "fas fa-chart-line",
      liveDemo: "https://infomatrics-xnqf.vercel.app/",
      technologies: ["HTML5", "CSS3", "JavaScript"]
    },
    {
      id: 2,
      title: "X sign up mockup",
      description: "A clean UI/UX design mockup sign up process. Includes responsive design for all device types.",
      modalDescription: "This X (formerly Twitter) sign-up mockup showcases a modern, user-friendly interface for the registration process. The design focuses on simplicity and intuitive user experience, with clear call-to-action elements and responsive layouts that work seamlessly across all device types.",
      image: "project2.png",
      icon: "fab fa-twitter",
      liveDemo: "https://x-mockup-kgkq.vercel.app/",
      technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"]
    },
    {
      id: 3,
      title: "Facebook sign up mockup",
      description: "A clean UI/UX design mockup sign up process. Includes responsive design for all device types.",
      modalDescription: "A clean and modern UI/UX design mockup of the Facebook sign-up process. This project demonstrates attention to detail in form design, validation feedback, and creating a seamless user onboarding experience. The design is fully responsive and follows Facebook's design principles while adding subtle improvements.",
      image: "project3.png",
      icon: "fab fa-facebook",
      liveDemo: "https://facebook-mockup.vercel.app/",
      technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"]
    },
    {
      id: 4,
      title: "WeatherApp",
      description: "A responsive weather web page based on location data.",
      modalDescription: "A responsive weather application that provides real-time weather data based on user location or search input. The app features a clean, intuitive interface with detailed weather information, 5-day forecasts, and dynamic background changes based on current weather conditions.",
      image: "project4.png",
      icon: "fas fa-cloud-sun",
      liveDemo: "https://weather-app-ashen-phi-67.vercel.app/",
      technologies: ["HTML5", "CSS3", "JavaScript", "API Integration", "Responsive Design"]
    },
    {
      id: 5,
      title: "Google Business",
      description: "A clean and modern UI/UX design mockup of the Google Business KE sign in page.",
      modalDescription: "A clean and modern UI/UX design mockup of the Google Business KE sign in page. This project demonstrates attention to detail in form design, validation feedback, and creating a seamless user onboarding experience. The design is fully responsive and follows Google's design principles.",
      image: "project5.png",
      icon: "fas fa-cloud-googlelogo",
      liveDemo: "https://google-my-business.vercel.app/",
      technologies: ["HTML5", "CSS3"]
    }
  ];

  const openModal = (projectId) => {
    setActiveModal(projectId);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setActiveModal(null);
    document.body.style.overflow = 'auto';
  };

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <>
      <section id="projects" className="py-10 bg-transparent">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="section-title text-4xl font-bold text-center mb-12 relative">
            My Projects
          </h2>
          
          <div className="projects-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="project-card bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 cursor-pointer"
                data-project={project.id}
                onClick={() => openModal(project.id)}
              >
                <div className="project-image h-48 overflow-hidden relative rounded-t-xl">
                  <img 
                    src={project.image} 
                    alt={`${project.title} Project`}
                    className="w-full h-full object-cover transition-transform duration-500"
                  />
                  <i className={`${project.icon} absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl text-white opacity-0 transition-opacity duration-300`}></i>
                </div>
                
                <div className="project-info p-6">
                  <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <a 
                    href={project.liveDemo} 
                    className="project-link inline-flex items-center text-blue-600 dark:text-blue-400 font-medium transition-colors duration-300"
                    onClick={(e) => e.stopPropagation()}
                    target={project.liveDemo !== '#' ? "_blank" : undefined}
                    rel={project.liveDemo !== '#' ? "noopener noreferrer" : undefined}
                  >
                    {project.liveDemo !== '#' ? 'View Project' : 'View Details'}
                    <i className="fas fa-arrow-right ml-2 transition-transform duration-300"></i>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modals */}
      {projects.map((project) => (
        <div
          key={project.id}
          className={`modal fixed inset-0 bg-black bg-opacity-70 z-50 transition-opacity duration-300 ${
            activeModal === project.id ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          id={`modal-${project.id}`}
          onClick={closeModal}
        >
          <div
            className="modal-content bg-white dark:bg-gray-800 mx-auto my-16 max-w-4xl w-11/12 rounded-2xl shadow-2xl transform transition-transform duration-500 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
              <h3 className="modal-title text-2xl font-bold text-gray-800 dark:text-white">
                {project.title}
              </h3>
              <button
                className="close-modal text-2xl text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors duration-300"
                onClick={closeModal}
              >
                &times;
              </button>
            </div>
            
            <div className="modal-body p-6 space-y-6">
              <div className="modal-image rounded-lg overflow-hidden">
                <img 
                  src={project.image} 
                  alt={`${project.title} Project`}
                  className="w-full h-64 object-cover"
                />
              </div>
              
              <p className="modal-description text-gray-600 dark:text-gray-300 leading-relaxed text-base">
                {project.modalDescription}
              </p>
              
              <div className="modal-tech flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="tech-tag px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium border border-blue-200 dark:border-blue-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="modal-links flex gap-4 mt-4">
                <a
                  href={project.liveDemo}
                  className="modal-btn inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo <i className="fas fa-external-link-alt ml-2"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}

      <style jsx>{`
        /* Custom styles to enhance Tailwind */
        .section-title {
          color: var(--text-light);
        }

        .dark-theme .section-title {
          color: var(--text-dark);
        }

        .section-title::after {
          content: '';
          display: block;
          width: 80px;
          height: 4px;
          background: var(--accent-light);
          margin: 10px auto;
          border-radius: 2px;
        }

        .dark-theme .section-title::after {
          background: var(--accent-dark);
        }

        .project-card:hover .project-image img {
          transform: scale(1.1);
        }

        .project-card:hover .project-image i {
          opacity: 1;
        }

        .project-link:hover i {
          transform: translateX(5px);
        }

        .modal {
          display: ${activeModal ? 'block' : 'none'};
          overflow-y: auto;
        }

        .tech-tag {
          background: rgba(59, 130, 246, 0.1);
        }

        .dark-theme .tech-tag {
          background: rgba(59, 130, 246, 0.2);
        }

        .modal-btn:hover {
          box-shadow: 0 10px 20px rgba(59, 130, 246, 0.3);
        }
      `}</style>
    </>
  );
};

export default Projects;