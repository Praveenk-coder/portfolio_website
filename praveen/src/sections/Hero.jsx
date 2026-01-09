import { motion } from "framer-motion";
import profile from "../assets/profile.jpeg";
import { fadeUp } from "../useAnimation.js";
import { FaGithub, FaLinkedin } from "react-icons/fa";


const Hero = () => {
  return (
    <motion.section
      className="min-h-screen flex items-center bg-gradient-to-br from-gray-50 to-gray-100 pt-24"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Hi, I’m <span className="text-blue-600">Praveen Kusume</span>
          </h1>

          <p className="mt-4 text-xl text-gray-600">
            Full Stack Developer | ECE Graduate (2025)
          </p>

          <p className="mt-2 text-gray-500">
            Python & MERN Stack Enthusiast
          </p>

          <div className="mt-6 flex gap-4">
            <a
              href="#projects"
              className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow hover:scale-105 transition"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="border border-blue-600 text-blue-600 px-6 py-3 rounded-xl hover:bg-blue-600 hover:text-white transition"
            >
              Contact Me
            </a>
            <a
  href="/Praveen_Kusume.pdf"
  download
  className="bg-gray-900 text-white px-6 py-3 rounded-xl shadow hover:bg-black transition"
>
  Download Resume
</a>
<div className="mt-6 flex gap-6">
  <a
    href="https://github.com/Praveenk-coder"
    target="_blank"
    rel="noopener noreferrer"
    className="text-gray-700 hover:text-black transition"
  >
    <FaGithub size={50} />
  </a>

  <a
    href="https://www.linkedin.com/in/praveen-kusume-313989272"
    target="_blank"
    rel="noopener noreferrer"
    className="text-blue-600 hover:text-blue-800 transition"
  >
    <FaLinkedin size={50} />
  </a>
</div>


          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <img
            src={profile}
            alt="Praveen"
            className="w-64 h-64 object-cover rounded-full shadow-xl border-4 border-white"
          />
        </motion.div>

      </div>
    </motion.section>
  );
};

export default Hero;
