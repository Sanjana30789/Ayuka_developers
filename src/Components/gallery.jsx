import React, { useState } from 'react';
import { X, Calendar, MapPin, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  const galleryItems = [
    {
      id: 1,
      title: "Annual Cultural Festival",
      category: "activity",
      image: "./2.png",
    },
    {
      id: 2,
      title: "Science Fair Exhibition",
      category: "activity",
      image: "./christ.png",
    },
    {
      id: 3,
      title: "Sports Day Championship",
      category: "activity",
      image: "./4.png",
    },
    {
      id: 4,
      title: "Art Workshop Session",
      category: "activity",
      image: "./3.png",
    },
    {
      id: 5,
      title: "Tech Innovation Summit",
      category: "event",
      image: "./5.png",
    },
    {
      id: 6,
      title: "Music & Dance Performance",
      category: "event",
      image: "./6.png",
    },
    {
      id: 7,
      title: "Community Service Day",
      category: "event",
      image: "./7.png",
    },
    {
      id: 8,
      title: "Leadership Conference",
      category: "event",
      image: "./8.png",
    }
  ];

  const filteredItems = activeTab === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeTab);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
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
        {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h1 className="text-4xl sm:text-5xl text-white font-bold mb-4 text-center bg ">
            Gallery
          </h1>
          <p className="text-lg text-gray-600 text-center">
            Explore our vibrant activities and memorable events
          </p>
        </div> */}
        <div className="relative z-10 text-center text-white px-6">
          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-5xl font-bold mb-6"
          >
            Explore the Gallery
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
                      World-class infrastructure designed to nurture excellence in education, sports, and creativity
                    </motion.p>
          </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-3 mb-12">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-6 py-3 rounded-full font-semibold transition-all ${
              activeTab === 'all'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-300'
                : 'bg-white text-gray-700 hover:bg-gray-50 shadow'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setActiveTab('event')}
            className={`px-6 py-3 rounded-full font-semibold transition-all ${
              activeTab === 'event'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-300'
                : 'bg-white text-gray-700 hover:bg-gray-50 shadow'
            }`}
          >
            Events
          </button>
          <button
            onClick={() => setActiveTab('activity')}
            className={`px-6 py-3 rounded-full font-semibold transition-all ${
              activeTab === 'activity'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-300'
                : 'bg-white text-gray-700 hover:bg-gray-50 shadow'
            }`}
          >
            Activities
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
              onClick={() => setSelectedImage(item)}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <div className="flex items-center gap-2 text-sm opacity-90">
                    <Calendar className="w-4 h-4" />
                    <span>{item.date}</span>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                  item.category === 'event' 
                    ? 'bg-purple-100 text-purple-700' 
                    : 'bg-green-100 text-green-700'
                }`}>
                  {item.category.toUpperCase()}
                </span>
                <h3 className="font-bold text-gray-900 mt-2 mb-1 line-clamp-1">
                  {item.title}
                </h3>
                <div className="flex items-center gap-1 text-xs text-gray-600">
                  <MapPin className="w-3 h-3" />
                  <span className="line-clamp-1">{item.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No items found in this category.</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <div 
            className="relative bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
            >
              <X className="w-6 h-6 text-gray-700" />
            </button>

            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full h-96 object-cover rounded-t-3xl"
            />

            <div className="p-8">
              <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-4 ${
                selectedImage.category === 'event' 
                  ? 'bg-purple-100 text-purple-700' 
                  : 'bg-green-100 text-green-700'
              }`}>
                {selectedImage.category.toUpperCase()}
              </span>

              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {selectedImage.title}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
                <div className="flex items-start gap-3">
                  <div className="bg-indigo-100 p-3 rounded-lg">
                    <Calendar className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Date</p>
                    <p className="font-semibold text-gray-900">{selectedImage.date}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-indigo-100 p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Location</p>
                    <p className="font-semibold text-gray-900">{selectedImage.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-indigo-100 p-3 rounded-lg">
                    <Users className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Attendees</p>
                    <p className="font-semibold text-gray-900">{selectedImage.attendees}</p>
                  </div>
                </div>
              </div>

              <p className="text-gray-600 leading-relaxed">
                This {selectedImage.category} brought together our community for an unforgettable experience. 
                Participants engaged in various activities and created lasting memories while celebrating 
                our shared values and goals.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;