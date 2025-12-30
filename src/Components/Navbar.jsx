import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500
        ${
          scrolled
            ? "bg-white/85 backdrop-blur-lg shadow-xl border-b border-gray-200"
            : "bg-white/80 backdrop-blur-md shadow-lg"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/school.jpg"
            alt="School Logo"
            className="w-12 h-12 object-contain"
          />
          <span className="font-bold text-lg bg-gradient-to-r from-red-600 to-purple-600 bg-clip-text text-transparent">
            Sanskriti Public School
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 font-semibold text-gray-700">
          <Link to="/" className="hover:text-blue-600 transition">Home</Link>
          <Link to="/about" className="hover:text-blue-600 transition">About</Link>
          <Link to="/facilities" className="hover:text-blue-600 transition">Facilities</Link>
          <Link to="/gallery" className="hover:text-blue-600 transition">Gallery</Link>
          <Link to="/contact" className="hover:text-blue-600 transition">Contact</Link>
        </div>

        {/* Desktop Button */}
        <Link
          to="/admission"
          className="hidden md:block bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-6 py-2.5 rounded-full font-semibold shadow-lg"
        >
          Admission
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
        >
          <div className="w-6 h-5 flex flex-col justify-between">
            <span className={`w-full h-0.5 bg-gray-700 ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`w-full h-0.5 bg-gray-700 ${mobileMenuOpen ? "opacity-0" : ""}`} />
            <span className={`w-full h-0.5 bg-gray-700 ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: mobileMenuOpen ? "auto" : 0, opacity: mobileMenuOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="md:hidden overflow-hidden bg-white/95 backdrop-blur-lg border-t border-gray-200"
      >
        <div className="px-6 py-4 space-y-4">
          {[
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
            { name: "Facilities", path: "/facilities" },
            { name: "Gallery", path: "/gallery" },
            { name: "Contact", path: "/contact" },
          ].map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-gray-700 font-semibold hover:text-blue-600 transition"
            >
              {item.name}
            </Link>
          ))}

          <Link
            to="/admission"
            className="block text-center bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-6 py-2.5 rounded-full font-semibold shadow-lg"
          >
            Admission
          </Link>
        </div>
      </motion.div>
    </motion.nav>
  );
}
