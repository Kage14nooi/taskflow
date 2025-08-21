// components/Skills.js
"use client";

import { motion } from "framer-motion";

const skills = [
  { name: "HTML", color: "bg-orange-500" },
  { name: "CSS", color: "bg-blue-500" },
  { name: "JavaScript", color: "bg-yellow-400" },
  { name: "React", color: "bg-cyan-500" },
  { name: "Next.js", color: "bg-black text-white" },
  { name: "Tailwind CSS", color: "bg-sky-400" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-white text-center">
      <h2 className="text-3xl font-bold text-blue-600 mb-10">Skills</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto px-4">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className={`p-6 rounded-xl shadow-xl ${skill.color} text-white font-semibold`}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            {skill.name}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
