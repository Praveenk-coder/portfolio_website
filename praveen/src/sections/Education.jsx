import { fadeUp } from "../useAnimation";
import { motion } from "framer-motion";
const Education = () => {
  return (
    <motion.div
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
>

    <section className="py-16 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Education</h2>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold">
              B.Tech – Electronics & Communication Engineering
            </h3>
            <p className="text-gray-600">
              BVC Institute of Technology and Science (JNTUK)
            </p>
            <p className="text-gray-500">2021 – 2025</p>
            <p className="text-blue-600 font-medium">62.7%</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold">Intermediate (MPC)</h3>
            <p className="text-gray-600">SKBR Junior College</p>
            <p className="text-blue-600 font-medium">72.8%</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold">SSC</h3>
            <p className="text-gray-600">ZPP High School</p>
            <p className="text-blue-600 font-medium">GPA 9.7 / 10</p>
          </div>
        </div>
      </div>
    </section>
    </motion.div>

  );
};

export default Education;
