import { fadeUp } from "../useAnimation";
import { motion } from "framer-motion";
const About = () => {
  return (
    <motion.div
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
>

    <section id="about" className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">About Me</h2>
        <p className="text-gray-600 leading-relaxed">
          Motivated ECE graduate (2025) with hands-on experience in Full Stack
          Development. I enjoy building responsive web applications and REST APIs
          using React, Node.js, Express, MongoDB, and Django. Quick learner and
          adaptable team player.
        </p>
      </div>
    </section>
    </motion.div>

  );
};
export default About;
