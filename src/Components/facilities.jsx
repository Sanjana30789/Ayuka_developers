import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Microscope, 
  Computer, 
  Activity,
  Music,
  Bus,
  Utensils,
  HeartPulse,
  Library,
  Palette,
  Trophy,
  Wifi,
  Video,
  Globe,
  Droplets,
  Users
} from 'lucide-react';

export default function FacilitiesPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const facilities = [
    {
      icon: <Library className="w-8 h-8" />,
      title: "School in 5.25 Acres of land with lush green environment",
      category: "Infrastructure",
      gradient: "from-blue-500 to-cyan-500",
      image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600"
    },
    {
      icon: <Microscope className="w-8 h-8" />,
      title: "Experienced, qualified & dedicated staff",
      category: "Faculty",
      gradient: "from-purple-500 to-pink-500",
      image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600"
    },
    {
      icon: <Computer className="w-8 h-8" />,
      title: "CCTV cameras in all classrooms for surveillance of the students",
      category: "Security",
      gradient: "from-green-500 to-teal-500",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600"
    },
    {
      icon: <Video className="w-8 h-8" />,
      title: "A school of learners",
      category: "academic",
      gradient: "from-orange-500 to-red-500",
      image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600"
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: "A great place to be and to learn",
      category: "Environment",
      gradient: "from-indigo-500 to-purple-500",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600"
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: "Well equipped labs",
      category: "academic",
      gradient: "from-red-500 to-pink-500",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600"
    },
    {
      icon: <Droplets className="w-8 h-8" />,
      title: "Strive for excellence in Academic, Sports and skills",
      category: "academic",
      gradient: "from-cyan-500 to-blue-500",
      image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=600"
    },
    {
      icon: <Music className="w-8 h-8" />,
      title: " Provide the best infrastructure and technology in emerging fields of study and knowledge",
      category: "Infrastructure",
      gradient: "from-pink-500 to-rose-500",
      image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600"
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Affordable fee",
      category: "academic",
      gradient: "from-yellow-500 to-orange-500",
      image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600"
    },
  ];

  const categories = [
    { id: 'all', label: 'All Facilities', color: 'from-blue-600 to-purple-600' },
    { id: 'academic', label: 'Academic', color: 'from-blue-500 to-cyan-500' },
    { id: 'Infrastructure', label: 'Infrastructure', color: 'from-indigo-500 to-purple-500' },
    { id: 'Environment', label: 'Enviornment', color: 'from-pink-500 to-rose-500' },
    { id: 'Security', label: 'Security', color: 'from-green-500 to-emerald-500' }
  ];

  const filteredFacilities = activeCategory === 'all' 
    ? facilities 
    : facilities.filter(f => f.category === activeCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Animated Background Shapes */}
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
            className="text-6xl md:text-7xl font-bold mb-6"
          >
            Our Facilities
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
      </section>

      {/* Category Filter */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeCategory === category.id
                    ? `bg-gradient-to-r ${category.color} text-white shadow-xl`
                    : 'bg-white text-gray-700 hover:shadow-lg'
                }`}
              >
                {category.label}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="py-12 px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredFacilities.map((facility, index) => (
              <motion.div
                key={facility.title}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  
                  {/* Icon Badge */}
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`absolute top-4 right-4 w-14 h-14 bg-gradient-to-br ${facility.gradient} rounded-xl flex items-center justify-center text-white shadow-lg`}
                  >
                    {facility.icon}
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
                    {facility.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {facility.description}
                  </p>

                  {/* Learn More Link */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mt-4 flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-4 transition-all"
                  >
                    <span>Learn More</span>
                    <span>→</span>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      {/* <section className="py-20 px-6 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
        <div className="max-w-4xl mx-auto text-center text-white">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Visit Our Campus
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-200 mb-10"
          >
            Experience our world-class facilities firsthand. Schedule a campus tour today!
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-10 py-4 rounded-full font-semibold text-lg shadow-2xl hover:shadow-3xl transition-all"
            >
              Book a Tour
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-blue-900 transition-all"
            >
              Download Brochure
            </motion.button>
          </motion.div>
        </div>
      </section> */}
    </div>
  );
}