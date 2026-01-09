import { fadeUp } from "../useAnimation";
import { motion } from "framer-motion";
const Certifications = () => {
  return (
    <motion.div
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
>

    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Certifications & Training
        </h2>

        <ul className="text-gray-600 space-y-2">
          <li>• Full Stack Development – Sathya Technologies</li>
          <li>• Python Full Stack Internship – Talentshine</li>
          <li>• MongoDB Atlas Security</li>
          <li>• Computer Vision – Make Skilled</li>
        </ul>
      </div>
    </section>
    </motion.div>

  );
};

export default Certifications;
