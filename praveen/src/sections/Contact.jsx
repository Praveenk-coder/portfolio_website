import { FaGithub, FaLinkedin } from "react-icons/fa";
import { fadeUp } from "../useAnimation";
import { motion } from "framer-motion";
const Contact = () => {

  return (
    <motion.div
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
>

    <section id="contact" className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Contact Me</h2>

        <p className="text-gray-600">📧 praveenkusume84@gmail.com</p>
        <p className="text-gray-600">📞 +91 9676996830</p>
        <p className="text-gray-600">
          📍 Amalapuram, Andhra Pradesh
        </p>
        <div className="mt-6 flex justify-center gap-6">
  <a
    href="https://github.com/Praveenk-coder"
    target="_blank"
    rel="noopener noreferrer"
    className="text-gray-700 hover:text-black transition"
  >
    <FaGithub size={50} />
  </a>

  <a
    href="https://www.linkedin.com/in/praveen-kusume"
    target="_blank"
    rel="noopener noreferrer"
    className="text-blue-600 hover:text-blue-800 transition"
  >
    <FaLinkedin size={50} />
  </a>
  </div>

        
      </div>
    </section>
    </motion.div>

  );
};

export default Contact;
