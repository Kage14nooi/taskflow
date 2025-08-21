// components/Experience.js
"use client";
import { motion } from "framer-motion";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";

const experiences = [
  {
    type: "work",
    title: "Développeur Fullstack",
    company: "Votre Entreprise",
    period: "2023 - Présent",
    description:
      "Développement d'applications web avec React/Next.js et Node.js. Mise en place d'APIs RESTful et gestion de bases de données.",
    skills: ["React", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    type: "work",
    title: "Développeur Frontend",
    company: "Startup XYZ",
    period: "2022 - 2023",
    description:
      "Création d'interfaces utilisateur modernes et responsives. Collaboration avec l'équipe UX/UI.",
    skills: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    type: "education",
    title: "Formation Développement Web",
    company: "École/Bootcamp",
    period: "2021 - 2022",
    description: "Formation intensive en développement web fullstack.",
    skills: ["JavaScript", "React", "Node.js", "MongoDB"],
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -50 },
  show: { opacity: 1, x: 0 },
};

export default function Experience() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-4xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12"
        >
          Mon Parcours
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="relative"
        >
          {/* Ligne centrale */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-blue-200 dark:bg-blue-700"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Icône */}
              <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full z-10 flex items-center justify-center">
                {exp.type === "work" ? (
                  <FaBriefcase className="text-white text-xs" />
                ) : (
                  <FaGraduationCap className="text-white text-xs" />
                )}
              </div>

              {/* Contenu */}
              <div
                className={`ml-16 md:ml-0 md:w-5/12 ${
                  index % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
                }`}
              >
                <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                      {exp.title}
                    </h3>
                    <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-blue-600 dark:text-blue-400 font-medium mb-3">
                    {exp.company}
                  </p>

                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
