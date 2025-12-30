import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Users, Award, BookOpen, ChevronLeft, ChevronRight, Calendar, Phone, Mail, MapPin, VaultIcon } from 'lucide-react';
import { SiEducative } from 'react-icons/si';

export default function About() {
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


              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
                  <h3 className="text-4xl font-bold text-blue-600 mb-2">2500+</h3>
                  <p className="text-gray-600">Students</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
                  <h3 className="text-4xl font-bold text-purple-600 mb-2">150+</h3>
                  <p className="text-gray-600">Teachers</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
