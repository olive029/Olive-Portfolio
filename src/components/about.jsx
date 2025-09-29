// src/components/About.jsx
const About = () => {
    return (
      <section id="about" className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-5xl font-parisienne text-center mb-12 text-blue-800 dark:text-blue-300">
            About Me
          </h2>
          
          <div className="about-content text-lg text-gray-700 dark:text-gray-300 leading-relaxed space-y-6">
            <p>
              Hey there! I'm Olive Wambui, a software engineering student with a serious passion for all things web development. 
              I'm particularly drawn to front-end development. I love being at the intersection of design and technology, 
              where I can focus on creating websites that are not only functional but also truly enjoyable to use.
            </p>
            
            <p>
              My curiosity doesn't stop at the front end, though. I'm always exploring the wider tech landscape because 
              I believe understanding how all the pieces connect is what makes a great developer. I'm excited to keep learning, 
              building, and maybe one day creating something that makes a real difference.
            </p>
          </div>
        </div>
      </section>
    );
  };
  
  export default About;