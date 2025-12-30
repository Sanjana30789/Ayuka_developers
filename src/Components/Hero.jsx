import React, { useState, useEffect } from 'react';
import { GraduationCap, Users, Award, BookOpen, ChevronLeft, ChevronRight, Calendar, Phone, Mail, MapPin, VaultIcon } from 'lucide-react';
import { SiEducative } from 'react-icons/si';
import { motion, AnimatePresence } from 'framer-motion';

// Hero Component
// function Hero() {
//   return (
//     <section
//       className="relative h-screen flex items-center justify-center bg-cover bg-center"
//       style={{ backgroundImage: "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600')" }}
//     >
//       <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70"></div>

//       <div className="relative z-10 text-center text-white px-6">
//         <motion.h1
//           initial={{ opacity: 0, y: -40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="text-5xl md:text-7xl font-bold mb-4"
//         >
//           Welcome to Sanskriti Public School
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.3, duration: 0.8 }}
//           className="mt-6 text-xl md:text-2xl max-w-3xl mx-auto text-gray-200"
//         >
//           Empowering young minds with knowledge, discipline and values.
//         </motion.p>

//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.6, duration: 0.8 }}
//           className="mt-10 flex justify-center gap-6"
//         >
//           <button className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-xl">
//             Admission Open
//           </button>

//           <button className="border-2 border-white px-8 py-4 rounded-lg hover:bg-white hover:text-black transition-all transform hover:scale-105 backdrop-blur-sm">
//             Explore Campus
//           </button>
//         </motion.div>
//       </div>
//     </section>
//   );
// }
function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: "https://lh4.googleusercontent.com/proxy/aK7zoLFtOnDakgMw-1aBiegYP9caBQjFgC7BiDTNJyAPXeNdpzjjv2T5iQ-9vA8gRsGY4COLzpDn1hmu0QYhfA",
      title: "Welcome to Sanskriti Public School",
      subtitle: "Empowering young minds with knowledge, discipline and values."
    },
    {
      image: "https://lh3.googleusercontent.com/proxy/RG9Nxlgt22eyzqfdKAZQ9GO85c5QulinBIiwUSs-Nx7bI5rlfyBCGQNwkFlvtkPBWm-m_peVJamFl9_288A",
      title: "Excellence in Education",
      subtitle: "Building tomorrow's leaders through innovative learning and holistic development."
    },
    {
      image: "https://storage.pehlapanna.com/sansksriti_model_school_khandra_b08a6ff370.webp",
      title: "Nurturing Future Leaders",
      subtitle: "Where tradition meets innovation in creating well-rounded individuals."
    },
    {
      image: "https://lh5.googleusercontent.com/proxy/ioH_FiXrLPwVmqY_HxHD_UfYwmx9Tx4TA8wo9S6yRDBvO7SGciTyTesnEd5CM1kRp2K2VS6TBun2O0Q_1ywMIQ",
      title: "A Community of Excellence",
      subtitle: "Join us in shaping bright futures through quality education and strong values."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Slideshow */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${slides[currentSlide].image}')` }}
        />
      </AnimatePresence>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6 }}
          >
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-4"
            >
              {slides[currentSlide].title}
            </motion.h1>

            <motion.p
              className="mt-6 text-xl md:text-2xl max-w-3xl mx-auto text-gray-200"
            >
              {slides[currentSlide].subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mt-10 flex justify-center gap-6 flex-wrap"
            >
              {/* <button className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-xl">
                Admission Open
              </button> */}

              {/* <button className="border-2 border-white px-8 py-4 rounded-lg hover:bg-white hover:text-black transition-all transform hover:scale-105 backdrop-blur-sm">
                Explore Campus
              </button> */}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-md p-4 rounded-full transition-all transform hover:scale-110 group"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-md p-4 rounded-full transition-all transform hover:scale-110 group"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all ${
              currentSlide === index 
                ? 'bg-yellow-400 w-12 h-3' 
                : 'bg-white/50 hover:bg-white/70 w-3 h-3'
            } rounded-full`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute bottom-12 right-12 z-20 bg-black/30 backdrop-blur-md px-4 py-2 rounded-full text-white font-semibold">
        {currentSlide + 1} / {slides.length}
      </div>
    </section>
  );
}

// About Us Component
function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section className="py-20 px-6 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.h2
            variants={itemVariants}
            className="text-5xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
          >
            About Us
          </motion.h2>

          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto mb-12"
          ></motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants}>
              <img
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800"
                alt="School Building"
                className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
              />
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-lg text-gray-700 font-bold leading-relaxed">
                “Learning gives creativity, Creativity leads to thinking, Thinking provides knowledge, Knowledge makes you great.”
              </p>

              <p className="text-lg text-gray-700 leading-relaxed">
                The Sanskriti Public School is devoted towards character building and all-round personality development covering area of - 
                <br /><br />
                <div className="space-y-3 text-lg">
  <div className="flex items-center gap-3">
    <span className="text-blue-600 text-xl">➤</span>
    <span>Confidence Building</span>
  </div>

  <div className="flex items-center gap-3">
    <span className="text-blue-600 text-xl">➤</span>
    <span>Fluency</span>
  </div>

  <div className="flex items-center gap-3">
    <span className="text-blue-600 text-xl">➤</span>
    <span>Leadership</span>
  </div>

  <div className="flex items-center gap-3">
    <span className="text-blue-600 text-xl">➤</span>
    <span>Physical Development</span>
  </div>
</div>

              </p>

               <p className="text-lg text-gray-700  leading-relaxed">
                Our primary goal is to make a conscious effort to link group of students to one another across the world and thus initiate understanding of global issues. We provide novel sports facilities and plethora of co-curricular activities to ensure a synchronized growth of a child’s body, mind and soul besides keeping them very much attached to the elementary roots of Indian culture and ethos while developing in them the global outlook on life.
              </p>


              {/* <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
                  <h3 className="text-4xl font-bold text-blue-600 mb-2">2500+</h3>
                  <p className="text-gray-600">Students</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
                  <h3 className="text-4xl font-bold text-purple-600 mb-2">150+</h3>
                  <p className="text-gray-600">Teachers</p>
                </div>
              </div> */}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Why Choose Us Component
function WhyChooseUs() {
  const features = [
    {
      icon: <GraduationCap className="w-12 h-12" />,
      title: "Commitment to Excellence",
      description: "We are dedicated to delivering measurable and meaningful outcomes for every student.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <SiEducative className="w-12 h-12" />,
      title: "Value-Based Education",
      description: "Our institution focuses on nurturing strong values alongside academic growth.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <BookOpen className="w-12 h-12" />,
      title: "Student-Centric Learning Environment",
      description: "We provide a dynamic and supportive learning atmosphere that encourages every child to thrive.",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Experienced & Dedicated Faculty",
      description: "Our educators come from accomplished backgrounds and are deeply committed to student success.",
      color: "from-green-500 to-teal-500"
    }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold text-center mb-6">Why Choose Us</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto mb-16"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border border-white/20 hover:bg-white/20 transition-all"
            >
              <motion.div
                className={`bg-gradient-to-br ${feature.color} w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-lg`}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-300 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Views Component
function LeadershipViews() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const leaders = [
    {
      name: "Mr. Karamveer Chopra",
      position: "CHAIRPERSON",
      image: "./chair.png",
      quote : `"Somewhere, something incredible is waiting to be know."`,
      message: "I came across this amazing quote quite suddenly when I was looking for some information in the internet and realized how relevant it is for all of us: children, parents and teachers. There is never any point in the life of a person when he can sit back and say.There is nothing more to learn, I can relax with the comforting thought that the universe around me is an open book. I know it all.Education is not just about the subjects that are learnt and taught in school. Becoming educated is not restricted to being in school and then in college, gathering certificates and feeling proud for oneself. It is a lifelong exercise that can be unbelievably exciting if only we wish to jump onto the train of experience and take a trip to every conceivable place on the earth. Now we know that this cannot be done literally, so how do we manage it, first in school and then as we go on through the journey of life? First, we all have to on the same page: children, teachers and parents have to understand that education is not restricted to lessons taught in the classroom from text books. Parents and teachers must encourage children to ask as many questions as they can. For it is in wanting to know that will result in actually getting to know. Besides all of the above, that add to children becoming truly educated, schools and teachers must ensure that children have a society of enriching experiences. "
    },
    {
      name: "Jyoti Gehlawat",
      position: "Principal",
      image: "./princ.png",
       quote : `"Children must be taught how to think, not what to think"`,
      message: "We Believe in the perfection that exits in each individual and that can be manifested through the right guidance on the part of the school. There is a spark of genius in every student which needs a teacher to kindle it. We as facilitators try to imbibe in our students the value of courage, honesty, curiosity along with a spirit to work hard and be an achiever which will help make the world deem even better place to live in. SANSKRITI PUBLIC SCHOOL aims at: Mastery in communication skills, clarity and independence in thoughts, an appreciation of scientific economic, mental health and hygiene with ethical and cultural values. We specially seek co-operation of community and parents in this Humans of tomorrow project towards a better society. Constructive suggestions from our respected parents and well-wishers will elevate us on the ladder of success. Let us work together towards a better and happy world!!"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % leaders.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % leaders.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + leaders.length) % leaders.length);

  return (
    <section className="py-20 px-6 bg-gradient-to-br from-indigo-50 to-purple-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold text-center mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Our Views
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto mb-16"></div>
        </motion.div>

        <div className="relative">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl shadow-2xl p-12 md:p-16"
          >
            <div className="grid md:grid-cols-3 gap-12 items-center">
              <div className="md:col-span-1">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl blur-xl opacity-50"></div>
                  <img
                    src={leaders[currentSlide].image}
                    alt={leaders[currentSlide].name}
                    className="relative rounded-2xl w-full h-80 object-cover shadow-xl"
                  />
                </div>
                <div className="mt-6 text-center">
                  <h3 className="text-2xl font-bold text-gray-800">{leaders[currentSlide].name}</h3>
                  <p className="text-lg text-indigo-600 font-semibold mt-2">{leaders[currentSlide].position}</p>
                </div>
              </div>

              <div className="md:col-span-2">
                <div className="relative">
                  <div className="text-8xl text-indigo-200 absolute -top-6 -left-4">"</div>
                  <p className="text-xl text-gray-700 font-bold leading-relaxed relative z-10 pl-8">
                    {leaders[currentSlide].quote}
                  </p> <br />
                  <p className="text-xl text-gray-700 leading-relaxed relative z-10 pl-8">
                    {leaders[currentSlide].message}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white p-3 rounded-full shadow-lg hover:bg-indigo-100 transition-all"
          >
            <ChevronLeft className="w-6 h-6 text-indigo-600" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white p-3 rounded-full shadow-lg hover:bg-indigo-100 transition-all"
          >
            <ChevronRight className="w-6 h-6 text-indigo-600" />
          </button>

          <div className="flex justify-center gap-3 mt-8">
            {leaders.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  currentSlide === index ? 'bg-indigo-600 w-8' : 'bg-indigo-200'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Latest Circulars Component
function LatestCirculars() {
  const circulars = [
    {
      title: "New Openings",
      description: "Admission Open for 2025-26"
    },
    {

      title: "New Openings",
      description: "Admission Open for 2025-26"
    },
    {

      title: "New Openings",
      description: "Admission Open for 2025-26"
    },
    {
      
      title: "New Openings",
      description: "Admission Open for 2025-26"
    },
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-br from-slate-900 to-gray-800 text-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold text-center mb-6">Latest Circulars</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto mb-16"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {circulars.map((circular, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="bg-gradient-to-br from-blue-900/50 to-purple-900/50 backdrop-blur-lg p-8 rounded-2xl border border-white/10 hover:border-white/30 transition-all shadow-xl"
            >
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-3 rounded-xl">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-yellow-400 text-sm font-semibold mb-2">{circular.date}</p>
                  <h3 className="text-xl font-bold mb-3">{circular.title}</h3>
                  <p className="text-gray-300">{circular.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          {/* <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-8 py-4 rounded-lg font-semibold hover:from-yellow-500 hover:to-orange-600 transition-all transform hover:scale-105 shadow-xl">
            View All Circulars
          </button> */}
        </motion.div>
      </div>
    </section>
  );
}

// Memories Component
function Memories() {
  const memories = [
    {
      image: "https://storage.pehlapanna.com/sansksriti_model_school_khandra_b08a6ff370.webp",
      title: "Christmas Day Celebration"
    },
    {
      image: "https://lh5.googleusercontent.com/proxy/ioH_FiXrLPwVmqY_HxHD_UfYwmx9Tx4TA8wo9S6yRDBvO7SGciTyTesnEd5CM1kRp2K2VS6TBun2O0Q_1ywMIQ",
      title: "Christmas Day Celebration"
    },
    {
      image: "./3.png",
      title: "Christmas Day Celebration"
    },
    {
      image: "./4.png",
      title: "Christmas Day Celebration"
    },
    {
      image: "./christ.png",
      title: "Christmas Day Celebration"
    },
    {
      image: "./21.png",
      title: "Christmas Day Celebration"
    },
    {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy0kt3lf-9wPK7rmjgwRh6OstGx4VZw-ZOnQ&s",
      title: "Christmas Day Celebration"
    },
    {
      image: "https://lh3.googleusercontent.com/proxy/RG9Nxlgt22eyzqfdKAZQ9GO85c5QulinBIiwUSs-Nx7bI5rlfyBCGQNwkFlvtkPBWm-m_peVJamFl9_288A",
      title: "Christmas Day Celebration"
    },
    
    
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-br from-pink-50 to-orange-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold text-center mb-6 bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">
            Memorable Moments
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto mb-16"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {memories.map((memory, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-2xl shadow-2xl"
            >
              <img
                src={memory.image}
                alt={memory.title}
                className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white text-xl font-bold">{memory.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          {/* <button className="bg-gradient-to-r from-pink-500 to-orange-500 text-white px-8 py-4 rounded-lg font-semibold hover:from-pink-600 hover:to-orange-600 transition-all transform hover:scale-105 shadow-xl">
            View Gallery
          </button> */}
        </motion.div>
      </div>
    </section>
  );
}

// Footer Component



export default function App() {
  return (
    <div className="overflow-x-hidden">
      <Hero />
      <About />
      <WhyChooseUs />
      <LeadershipViews />
      <LatestCirculars />
      <Memories />
    </div>
  );
}