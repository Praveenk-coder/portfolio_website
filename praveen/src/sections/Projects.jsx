import { fadeUp } from "../useAnimation";
import { motion } from "framer-motion";
const Projects = () => {
  return (
    <motion.div
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
>

    <section id="projects" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Projects</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 border rounded-xl shadow">
            <h3 className="font-semibold text-xl">FoodieHub</h3>
            <p className="text-blue-600 text-sm">React • Node • MongoDB</p>
            <p className="mt-2 text-gray-600">
              Full-stack food ordering app with authentication, cart,
              email confirmation, and QR payment.
            </p>
            <a
              href="https://foodie-hub1.onrender.com"
              target="_blank"
              className="text-blue-600 mt-3 inline-block"
            >
              Live Demo →
            </a>
          </div>

          <div className="p-6 border rounded-xl shadow">
            <h3 className="font-semibold text-xl">IoT Drunk & Minor Driving System</h3>
            <p className="text-gray-600 mt-2">
              Prevents drunk and underage driving using alcohol sensors and
              biometric authentication.
            </p>
          </div>
        </div>
      </div>
    </section>
    </motion.div>
  );
};
export default Projects;


