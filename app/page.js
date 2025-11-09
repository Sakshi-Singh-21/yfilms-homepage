'use client';

import React, { useState } from 'react';
import { Send, Menu, X } from 'lucide-react';

export default function YFilmsHomepage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('https://vernanbackend.ezlab.in/api/contact-us/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitSuccess(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: ''
        });
        setTimeout(() => setSubmitSuccess(false), 5000);
      } else {
        setErrors({ submit: 'Failed to submit form. Please try again.' });
      }
    } catch (error) {
      setErrors({ submit: 'Network error. Please check your connection.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50 border-b-2 border-orange-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-orange-600">Y</span>
              <span className="text-2xl font-light">Films</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-orange-600 transition-colors">Services</a>
              <a href="#stories" className="text-gray-700 hover:text-orange-600 transition-colors">Their Stories</a>
              <a href="#story" className="text-gray-700 hover:text-orange-600 transition-colors">Our Story</a>
              <a href="#varnan" className="text-gray-700 hover:text-orange-600 transition-colors">Varnan</a>
              <button className="px-6 py-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors">
                Let's Talk
              </button>
            </div>
            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4">
            <a href="#home" className="block py-2 text-gray-700 hover:text-orange-600">Services</a>
            <a href="#stories" className="block py-2 text-gray-700 hover:text-orange-600">Their Stories</a>
            <a href="#story" className="block py-2 text-gray-700 hover:text-orange-600">Our Story</a>
            <a href="#varnan" className="block py-2 text-gray-700 hover:text-orange-600">Varnan</a>
            <button className="w-full mt-4 px-6 py-2 bg-orange-500 text-white rounded-full">Let's Talk</button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative py-20 px-4 overflow-hidden">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative flex justify-center">
            <svg className="absolute w-96 h-96 opacity-10 animate-spin-slow" viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="80" fill="none" stroke="#f97316" strokeWidth="0.5"/>
              <circle cx="100" cy="100" r="70" fill="none" stroke="#f97316" strokeWidth="0.5"/>
              <circle cx="100" cy="100" r="60" fill="none" stroke="#f97316" strokeWidth="0.5"/>
            </svg>
            <div className="relative z-10 bg-white p-12 rounded-lg shadow-lg border-4 border-pink-400">
              <div className="text-center">
                <span className="text-6xl font-bold text-orange-600">Y</span>
                <span className="text-4xl font-light">Films</span>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="border-4 border-purple-400 p-8 bg-white rounded-lg">
              <p className="text-2xl md:text-3xl font-serif italic text-gray-800 leading-relaxed">
                Varnan is where stories find their voice and form
              </p>
            </div>
            <p className="text-orange-600 text-xl font-light">Films . Brands . Art</p>
            <p className="text-gray-700 leading-relaxed">
              Since 2009, V've been telling stories - stories of people, their journeys, and the places that shape them. 
              From grand narratives to quiet moments in village squares. But every story starts the same way - by 
              listening with intention. V believes it takes trust, patience, and an eye for the unseen to capture what truly matters. 
              V doesn't just tell stories - V honors them.
            </p>
          </div>
        </div>
      </section>

      {/* About Team Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <span className="text-3xl font-bold text-orange-600">Y</span>
            <span className="text-2xl font-light">Films</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-yellow-50 p-8 rounded-lg shadow-md transform rotate-2">
              <p className="text-gray-800 leading-relaxed italic">
                Some craft films. Some build brands. Some curate art. We bring it all together - a collective of storytellers 
                driven by one belief: every project deserves to be more than just a message; it should become a masterpiece.
              </p>
            </div>
            <div className="flex justify-center items-center space-x-8">
              <div className="text-center">
                <div className="w-20 h-32 bg-gray-800 rounded-full mb-2"></div>
                <p className="text-sm text-gray-600 italic">Film Makers</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-32 bg-gray-800 rounded-full mb-2"></div>
                <div className="absolute -mt-8 bg-green-500 text-white px-3 py-1 rounded-full text-xs">Team Lead</div>
                <p className="text-sm text-gray-600 italic">Branding Experts</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-32 bg-gray-800 rounded-full mb-2"></div>
                <p className="text-sm text-gray-600 italic">Art Curators</p>
              </div>
            </div>
          </div>
          <div className="text-center mt-12">
            <p className="text-gray-700 mb-4">Take a closer look at the stories V bring to life.</p>
            <button className="px-8 py-3 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors">
              View Portfolio
            </button>
          </div>
        </div>
      </section>

      {/* About Us Stats Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <span className="text-3xl font-bold text-orange-600">Y</span>
            <span className="text-2xl font-light">Films</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-light text-gray-800 mb-4">A montage of familiar faces and names.</h2>
              <p className="text-gray-700 leading-relaxed">
                Some stories come from the biggest names. Others begin with bold, rising voices. 
                We've been fortunate to walk alongside both - listening, creating, and building stories that matter.
              </p>
              <div className="flex space-x-6">
                <div className="bg-yellow-100 p-6 rounded-lg transform -rotate-2 shadow-md">
                  <p className="text-4xl font-bold text-gray-800">85+</p>
                  <p className="text-orange-500 text-sm">Projects</p>
                </div>
                <div className="bg-yellow-100 p-6 rounded-lg transform rotate-1 shadow-md">
                  <p className="text-4xl font-bold text-gray-800">50+</p>
                  <p className="text-orange-500 text-sm">Happy Clients</p>
                </div>
                <div className="bg-yellow-100 p-6 rounded-lg transform -rotate-1 shadow-md">
                  <p className="text-4xl font-bold text-gray-800">10+</p>
                  <p className="text-orange-500 text-sm">Experts Team</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-2xl font-serif italic text-gray-800 leading-relaxed">
                Every project is more than just a brief - it's a new chapter waiting to be written. 
                Together, we've crafted tales that inspire, connect, and endure.
              </p>
              <div className="flex flex-wrap gap-4 items-center opacity-50">
                <span className="text-red-500 text-2xl font-script transform -rotate-12">Coca Cola</span>
                <span className="text-red-500 text-3xl font-bold">TED</span>
                <span className="text-orange-400 text-2xl font-script">Amazon</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <span className="text-3xl font-bold text-orange-600">Y</span>
            <span className="text-2xl font-light">Films</span>
          </div>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-light text-gray-800 mb-4">The Highlight Reel</h2>
            <p className="text-gray-600">Watch the magic we've captured.</p>
          </div>
          <div className="relative bg-gray-100 rounded-lg p-8 border-4 border-green-300">
            <div className="flex items-center justify-center space-x-4">
              <button className="text-4xl text-gray-600 hover:text-gray-800">&lt;</button>
              <div className="bg-black w-full max-w-2xl aspect-video rounded-lg flex items-center justify-center">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                  <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1"></div>
                </div>
              </div>
              <button className="text-4xl text-gray-600 hover:text-gray-800">&gt;</button>
            </div>
            <svg className="absolute top-4 left-4 w-24 h-24 text-orange-400 opacity-30" viewBox="0 0 100 100">
              <rect x="10" y="10" width="30" height="80" fill="currentColor"/>
              <rect x="50" y="30" width="15" height="60" fill="currentColor"/>
              <circle cx="75" cy="25" r="10" fill="currentColor"/>
            </svg>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <span className="text-3xl font-bold text-orange-600">Y</span>
            <span className="text-2xl font-light">Films</span>
          </div>
          <div className="text-center mb-12">
            <p className="text-xl text-gray-700">The storyboard reveals the breadth of our craft.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-2 rounded-lg shadow-lg transform rotate-2 hover:rotate-0 transition-transform">
              <div className="bg-amber-100 aspect-[3/4] rounded-lg mb-2 flex items-center justify-center">
                <div className="text-6xl">🎬</div>
              </div>
              <p className="text-center font-serif text-gray-800">Film Production</p>
            </div>
            <div className="bg-white p-2 rounded-lg shadow-lg transform -rotate-1 hover:rotate-0 transition-transform">
              <div className="bg-orange-100 aspect-[3/4] rounded-lg mb-2 flex items-center justify-center">
                <div className="text-6xl">✨</div>
              </div>
              <p className="text-center font-serif text-gray-800">Branding</p>
            </div>
            <div className="bg-white p-2 rounded-lg shadow-lg transform rotate-1 hover:rotate-0 transition-transform">
              <div className="bg-pink-100 aspect-[3/4] rounded-lg mb-2 flex items-center justify-center">
                <div className="text-6xl">🎨</div>
              </div>
              <p className="text-center font-serif text-gray-800">Art Curation</p>
            </div>
          </div>
          <div className="mt-12 border-t-4 border-orange-400">
            <svg className="w-full h-16 text-orange-400" viewBox="0 0 800 60" preserveAspectRatio="none">
              <pattern id="mandala" x="0" y="0" width="80" height="60" patternUnits="userSpaceOnUse">
                <circle cx="40" cy="30" r="15" fill="none" stroke="currentColor" strokeWidth="1"/>
                <circle cx="40" cy="30" r="10" fill="none" stroke="currentColor" strokeWidth="1"/>
                <circle cx="40" cy="30" r="5" fill="none" stroke="currentColor" strokeWidth="1"/>
              </pattern>
              <rect x="0" y="0" width="800" height="60" fill="url(#mandala)"/>
            </svg>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-white relative overflow-hidden">
        <svg className="absolute top-0 right-0 w-96 h-96 text-orange-300 opacity-20" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="0.5"/>
          <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeWidth="0.5"/>
          <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="0.5"/>
          <circle cx="100" cy="100" r="50" fill="none" stroke="currentColor" strokeWidth="0.5"/>
        </svg>
        <svg className="absolute bottom-0 left-0 w-96 h-96 text-orange-300 opacity-20" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="0.5"/>
          <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeWidth="0.5"/>
          <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="0.5"/>
        </svg>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="mb-8">
            <span className="text-3xl font-bold text-orange-600">Y</span>
            <span className="text-2xl font-light">Films</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-light text-gray-800">Join the Story</h2>
              <p className="text-gray-700">Ready to bring your vision to life? Let's talk.</p>
              
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Whether you have an idea, a question, or simply want to explore how V can work together, V're just a message away.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Let's catch up over coffee (or tea).<br/>
                  Great stories always begin with a good conversation
                </p>
                <div className="flex items-center space-x-4 pt-8">
                  <div className="w-12 h-12 bg-blue-500 rounded-full"></div>
                  <div className="w-12 h-12 bg-yellow-400 rounded-full"></div>
                  <div className="w-12 h-12 bg-green-500 rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-lg shadow-lg">
              {submitSuccess && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 font-semibold">Form Submitted Successfully!</p>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name*"
                    className={`w-full px-4 py-3 bg-white border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                      errors.name ? 'border-red-500 focus:ring-red-500' : 'border-orange-200 focus:ring-orange-500'
                    }`}
                  />
                  {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                </div>

                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your email*"
                    className={`w-full px-4 py-3 bg-white border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                      errors.email ? 'border-red-500 focus:ring-red-500' : 'border-orange-200 focus:ring-orange-500'
                    }`}
                  />
                  {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                </div>

                <div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone"
                    className={`w-full px-4 py-3 bg-white border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                      errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-orange-200 focus:ring-orange-500'
                    }`}
                  />
                  {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                </div>

                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Your message*"
                    className={`w-full px-4 py-3 bg-white border rounded-lg focus:outline-none focus:ring-2 transition-all resize-none ${
                      errors.message ? 'border-red-500 focus:ring-red-500' : 'border-orange-200 focus:ring-orange-500'
                    }`}
                  ></textarea>
                  {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
                </div>

                {errors.submit && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-600">{errors.submit}</p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="w-full px-8 py-3 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <span>Submitting...</span>
                  ) : (
                    <>
                      <span>Submit</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

              <div className="mt-6 pt-6 border-t border-orange-200 flex justify-between text-sm">
                <a href="mailto:vernata@varnanfilms.co.in" className="text-orange-600 hover:underline">
                  vernata@varnanfilms.co.in
                </a>
                <a href="tel:+919871884907" className="text-orange-600 hover:underline">
                  +91 98718 84907
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }

        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&display=swap');

        .font-script {
          font-family: 'Caveat', cursive;
        }
      `}</style>
    </div>
  );
}