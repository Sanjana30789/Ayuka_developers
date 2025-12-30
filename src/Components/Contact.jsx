import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, Facebook, Twitter, Instagram, Linkedin, Link2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';


const ContactUsPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      content: "+91 - 9050435037, +91 - 9728011723, +91 - 8396035037",
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      content: "spskhandra@gmail.com",
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Address",
      content: "Sanskriti Public School, Village Khandra, P.O. Shera, Distt. Panipat, Haryana (Pin Code : 132113)",
      
    },
    {
      icon: <Link2 className="w-6 h-6" />,
      title: "Website",
      content: "http://www.spskhandra.com/",
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <div className="relative h-[60vh] flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 overflow-hidden">
       <div className="absolute inset-0 bg-black/40"></div>
       <motion.div
                 animate={{
                   scale: [1, 1.2, 1],
                   rotate: [0, 90, 0],
                 }}
                 transition={{
                   duration: 20,
                   repeat: Infinity,
                   ease: "linear"
                 }}
                 className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl"
               ></motion.div>
               
               <motion.div
                 animate={{
                   scale: [1.2, 1, 1.2],
                   rotate: [90, 0, 90],
                 }}
                 transition={{
                   duration: 15,
                   repeat: Infinity,
                   ease: "linear"
                 }}
                 className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-pink-500/20 to-orange-500/20 rounded-full blur-3xl"
               ></motion.div>
        
        <div className="relative z-10 text-center text-white px-6">
                  <motion.h1
                    initial={{ opacity: 0, y: -40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-5xl font-bold mb-6"
                  >
                    Get in Touch
                  </motion.h1>
        
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="w-32 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto mb-6"
                  ></motion.div>
        
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="text-xl md:text-2xl max-w-3xl mx-auto text-gray-200"
                  >
                    We would love to hear your queries..
                  </motion.p>
                </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 -mt-32">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="bg-gradient-to-br from-indigo-500 to-purple-500 w-14 h-14 rounded-xl flex items-center justify-center text-white mb-4">
                {info.icon}
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">{info.title}</h3>
              <p className="text-gray-800 font-semibold mb-1">{info.content}</p>
              <p className="text-gray-600 text-sm">{info.subContent}</p>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Send us a Message</h2>
            <p className="text-gray-600 mb-8">
              Fill out the form below and our team will get back to you within 24 hours.
            </p>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12">
                <div className="bg-green-100 rounded-full p-6 mb-6">
                  <CheckCircle className="w-16 h-16 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                <p className="text-gray-600 text-center">
                  Thank you for contacting us. We'll get back to you soon.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:outline-none transition-colors"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:outline-none transition-colors"
                    placeholder="How can we help you?"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:outline-none transition-colors resize-none"
                    placeholder="Tell us more about your inquiry..."
                  ></textarea>
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-4 rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </button>
              </div>
            )}
          </div>

          {/* Map and Additional Info */}
          <div className="space-y-8">
            {/* Map */}
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
              <div className="h-80 bg-gradient-to-br from-indigo-400 to-purple-400 relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d6950.314782023538!2d76.848251!3d29.424196!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ddf9f4d9a594f%3A0x6a02c073d66e08e1!2sShyam%20farms!5e0!3m2!1sen!2sus!4v1767094787607!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  className="absolute inset-0"
                ></iframe>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="bg-white rounded-3xl shadow-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Quick Answers</h3>
              <div className="space-y-4">
                <div className="border-l-4 border-indigo-500 pl-4">
                  <h4 className="font-bold text-gray-900 mb-1">What are your response times?</h4>
                  <p className="text-gray-600 text-sm">
                    We typically respond to all inquiries within 24 hours during business days.
                  </p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <h4 className="font-bold text-gray-900 mb-1">Do you offer support?</h4>
                  <p className="text-gray-600 text-sm">
                    Yes! We provide comprehensive support to all our clients via email and phone.
                  </p>
                </div>
                <div className="border-l-4 border-indigo-500 pl-4">
                  <h4 className="font-bold text-gray-900 mb-1">Where are you located?</h4>
                  <p className="text-gray-600 text-sm">
                    Our main office is in Haryana, with team members across multiple time zones.
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl shadow-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Follow Us</h3>
              <p className="mb-6 opacity-90">
                Stay connected with us on social media for updates and news.
              </p>
              <div className="flex gap-4">
                <button className="bg-white/20 hover:bg-white/30 p-3 rounded-xl transition-all duration-300 transform hover:scale-110">
                  <Facebook className="w-6 h-6" />
                </button>
                <button className="bg-white/20 hover:bg-white/30 p-3 rounded-xl transition-all duration-300 transform hover:scale-110">
                  <Twitter className="w-6 h-6" />
                </button>
                <button className="bg-white/20 hover:bg-white/30 p-3 rounded-xl transition-all duration-300 transform hover:scale-110">
                  <Instagram className="w-6 h-6" />
                </button>
                <button className="bg-white/20 hover:bg-white/30 p-3 rounded-xl transition-all duration-300 transform hover:scale-110">
                  <Linkedin className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUsPage;