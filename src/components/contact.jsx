// src/components/Contact.jsx
import { useState } from 'react';
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDtQ8ihDppLRbZLE-VCvBohsvQc2w_p4Ao",
  authDomain: "portfolio-munjogu.firebaseapp.com",
  projectId: "portfolio-munjogu",
  storageBucket: "portfolio-munjogu.firebasestorage.app",
  messagingSenderId: "796392553059",
  appId: "1:796392553059:web:8aa94fa7746785d0d35656",
  measurementId: "G-HXRTXMS7F4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const Contact = () => {
  const [showMap, setShowMap] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactItems = [
    {
      icon: "fas fa-envelope",
      title: "Email",
      value: "omunjogu@gmail.com",
      link: "mailto:omunjogu@gmail.com",
      color: "text-red-500"
    },
    {
      icon: "fas fa-phone",
      title: "Phone",
      value: "0748828016",
      link: "tel:+254748828016",
      color: "text-green-500"
    },
    {
      icon: "fas fa-map-marker-alt",
      title: "Location",
      value: "Nairobi, Kenya",
      link: "#",
      color: "text-purple-500",
      onClick: () => setShowMap(true)
    },
    {
      icon: "fab fa-github",
      title: "GitHub",
      value: "github.com/Olive029",
      link: "https://github.com/Olive029",
      color: "text-gray-700 dark:text-gray-300"
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simple validation
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all fields');
      setIsSubmitting(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address');
      setIsSubmitting(false);
      return;
    }

    try {
      // Save form data to Firebase Firestore
      await addDoc(collection(db, "contactMessages"), {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        timestamp: serverTimestamp(),
        status: 'new'
      });

      // Show success modal and reset form
      setShowSuccessModal(true);
      setFormData({ name: '', email: '', message: '' }); // Reset form fields
      
    } catch (error) {
      console.error('Error sending message:', error);
      setShowErrorModal(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section id="contact" className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-12 font-secondary text-blue-800 dark:text-blue-300">
            Let's Talk!
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Information */}
            <div className="space-y-6">
              {contactItems.map((item, index) => (
                <div
                  key={index}
                  className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="flex items-center">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-r from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 flex items-center justify-center mr-4 ${item.color}`}>
                      <i className={`${item.icon} text-lg`}></i>
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 dark:text-white mb-1 font-secondary">
                        {item.title}
                      </h3>
                      {item.onClick ? (
                        <button
                          onClick={item.onClick}
                          className="text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                        >
                          {item.value}
                        </button>
                      ) : (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          {item.value}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Firebase Status Indicator */}
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-800 flex items-center justify-center mr-3">
                    <i className="fas fa-database text-green-600 dark:text-green-400"></i>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-green-800 dark:text-green-300">
                      Messages are securely stored via Firebase
                    </p>
                    <p className="text-xs text-green-600 dark:text-green-400">
                      Real-time database connection active
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white font-secondary">
                Send me a message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="Enter your email address"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="5"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-vertical"
                    placeholder="Type your message here..."
                    required
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition-all duration-200 flex items-center justify-center ${
                    isSubmitting 
                      ? 'bg-blue-400 cursor-not-allowed' 
                      : 'bg-blue-600 hover:bg-blue-700 transform hover:-translate-y-0.5'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <i className="fas fa-spinner fa-spin mr-2"></i>
                      Sending to Firebase...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane mr-2"></i>
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Success Modal */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
          showSuccessModal ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setShowSuccessModal(false)}
      >
        <div
          className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full transform transition-all duration-300 scale-95"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6 text-center">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-check text-3xl text-green-600 dark:text-green-400"></i>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
              Message Sent Successfully!
            </h3>
            
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Thank you for your message. I'll get back to you as soon as possible.
            </p>
            
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 mb-4">
              <i className="fas fa-database text-blue-500 mr-2"></i>
              <span className="text-sm text-blue-700 dark:text-blue-300">
                Message securely stored in Firebase
              </span>
            </div>
            
            <button
              onClick={() => setShowSuccessModal(false)}
              className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors duration-200"
            >
              OK
            </button>
          </div>
        </div>
      </div>

      {/* Error Modal */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
          showErrorModal ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setShowErrorModal(false)}
      >
        <div
          className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full transform transition-all duration-300"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6 text-center">
            <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-exclamation-triangle text-3xl text-red-600 dark:text-red-400"></i>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
              Sending Failed
            </h3>
            
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              There was an error sending your message. Please check your connection and try again.
            </p>
            
            <button
              onClick={() => setShowErrorModal(false)}
              className="w-full py-3 px-4 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-colors duration-200"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>

      {/* Map Modal */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${
          showMap ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setShowMap(false)}
      >
        <div
          className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto transform transition-transform duration-300"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white font-secondary">
              Nairobi, Kenya
            </h3>
            <button
              onClick={() => setShowMap(false)}
              className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white text-2xl"
            >
              &times;
            </button>
          </div>
          
          <div className="p-6">
            <div className="rounded-lg overflow-hidden h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63821.14298511815!2d36.74089054999999!3d-1.3592319999999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f04d2d27941a1%3A0x5f15d322e2479a0b!2sWestlands%2C%20Nairobi!5e0!3m2!1sen!2ske!4v1719397320951!5m2!1sen!2ske"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;