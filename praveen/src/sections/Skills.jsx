import { motion } from "framer-motion";
import { fadeUp } from "../useAnimation";

import react from "../assets/skills/react.png";
import node from "../assets/skills/node.png";
import js from "../assets/skills/javascript.png";
import python from "../assets/skills/python.png";
import mongodb from "../assets/skills/mongodb.png";
import tailwind from "../assets/skills/tailwind.png";
import django from "../assets/skills/django.png";
import html from "../assets/skills/html.png";
import css from "../assets/skills/css.png";
import sql from "../assets/skills/sql.png";
import restapi from "../assets/skills/restapi.png";
import git from "../assets/skills/git.png";

const skills = [
  { name: "React", img: react },
  { name: "Node.js", img: node },
  { name: "JavaScript", img: js },
  { name: "Python", img: python },
  { name: "MongoDB", img: mongodb },
  { name: "Tailwind", img: tailwind },
  { name: "Django", img: django },
  { name: "HTML5", img: html },
  { name: "CSS3", img: css },
  { name: "SQL", img: sql },
  { name: "REST API", img: restapi },
  { name: "Git", img: git },
];

const Skills = () => {
  return (
    <motion.div
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
>

    <section id="skills" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          Skills & Technologies
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.15 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center bg-gray-50 p-4 rounded-xl shadow hover:shadow-lg"
            >
              <img src={skill.img} alt={skill.name} className="w-14 h-14 mb-3" />
              <p className="font-medium text-gray-700">{skill.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    </motion.div>

  );
};

export default Skills;
