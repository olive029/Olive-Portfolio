import { useState } from 'react';

const Skills = () => {
  const [activeSkill, setActiveSkill] = useState(null);

  const skills = [
    {
      name: "HTML",
      description: "Creating semantic, accessible markup with a focus on SEO best practices and clean structure."
    },
    {
      name: "CSS",
      description: "Crafting responsive layouts with modern CSS features including Flexbox, Grid, and animations."
    },
    {
      name: "JavaScript",
      description: "Building interactive web experiences with modern ES6+ features and DOM manipulation."
    },
    {
      name: "UI/UX Design",
      description: "Designing user-centered interfaces with a focus on usability and aesthetic appeal."
    },
    {
      name: "C",
      description: "Developing efficient algorithms and understanding low-level programming concepts."
    },
    {
      name: "C++",
      description: "Object-oriented programming with focus on memory management and performance optimization."
    },
    {
      name: "Java",
      description: "Building robust applications using Java with understanding of OOP principles and design patterns."
    }
  ];

  return (
    <section id="skills" className="py-24 opacity-100 visible">
      <div className="max-w-4xl mx-auto px-4 opacity-100">
        <h2 className="text-4xl font-bold text-center mb-12 font-secondary text-gray-800 dark:text-white">
          My Skills
        </h2>
        
        <div className="flex flex-wrap justify-center gap-4 opacity-100">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="relative group"
              onMouseEnter={() => setActiveSkill(index)}
              onMouseLeave={() => setActiveSkill(null)}
            >
              {/* Skill Button */}
              <button className="px-6 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full font-medium cursor-pointer transition-all duration-300 ease-in-out text-gray-800 dark:text-white hover:-translate-y-1 hover:shadow-lg hover:bg-blue-500 hover:border-blue-500 hover:text-white dark:hover:bg-purple-600 dark:hover:border-purple-600">
                {skill.name}
              </button>
              
              {/* Skill Popup */}
              {activeSkill === index && (
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 bg-white dark:bg-gray-800 px-4 py-3 rounded-lg shadow-lg w-64 opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 ease-in-out mb-3 z-50 text-sm text-gray-800 dark:text-white">
                  {skill.description}
                  {/* Arrow */}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-white dark:border-t-gray-800"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Skill Abstract Section */}
        <div className="mt-12 bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 px-6 py-4 rounded-full shadow-lg border border-gray-100 dark:border-gray-700 flex items-center justify-center cursor-pointer transition-all duration-300 ease-in-out hover:shadow-xl">
          <div className="font-semibold text-gray-800 dark:text-white text-center">
            Hover over skills to learn more about my expertise
          </div>
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 bg-white dark:bg-gray-800 px-4 py-3 rounded-lg shadow-lg w-72 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-in-out mb-3 text-sm text-gray-800 dark:text-white">
            Each skill represents years of practice and real-world project experience
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-white dark:border-t-gray-800"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;