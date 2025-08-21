"use client"; // Active le rendu côté client
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

// 📦 Liste des projets (à personnaliser)
const projects = [
  {
    title: "Mon Portfolio",
    description:
      "Un site personnel construit avec Next.js, Tailwind CSS et Framer Motion.",
    technologies: ["Next.js", "Tailwind", "Framer Motion"],
    github: "https://github.com/ton-utilisateur/portfolio",
    live: "https://tonportfolio.vercel.app",
  },
  {
    title: "App météo",
    description:
      "Application météo utilisant l’API OpenWeatherMap avec React Native.",
    technologies: ["React Native", "Expo", "API météo"],
    github: "https://github.com/ton-utilisateur/meteo-app",
    live: "https://expo.dev/@ton-utilisateur/meteo",
  },
  {
    title: "To-do List",
    description: "Liste de tâches simple avec React et stockage local.",
    technologies: ["React", "localStorage"],
    github: "https://github.com/ton-utilisateur/todo-app",
    live: "#", // pas de déploiement
  },
];

// 💫 Variants d’animation Framer Motion
const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2, // effet d’apparition décalé
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Projects() {
  const [selected, setSelected] = useState(null); // Projet sélectionné pour la modal

  return (
    <section
      id="projects"
      className="py-20 bg-white dark:bg-gray-900 text-center"
    >
      <h2 className="text-3xl font-bold text-blue-600 mb-10">Mes projets</h2>

      {/* 🧩 Grille des projets */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4"
        initial="hidden"
        animate="show"
        variants={containerVariants}
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="bg-gray-100 dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition cursor-pointer"
            variants={cardVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelected(project)} // ouvrir la modal au clic
          >
            <h3 className="text-xl font-semibold text-blue-700 dark:text-blue-400 mb-2">
              {project.title}
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              {project.description}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* 🎯 Modal détaillée avec AnimatePresence */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)} // clic en dehors de la modal
          >
            <motion.div
              onClick={(e) => e.stopPropagation()} // empêche la fermeture si clic à l’intérieur
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-md w-full shadow-lg text-left"
            >
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                {selected.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {selected.description}
              </p>

              {/* 🛠️ Technologies */}
              <div className="flex flex-wrap gap-2 mb-4">
                {selected.technologies?.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-blue-100 dark:bg-blue-700 text-blue-600 dark:text-white px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* 🔗 Liens externes */}
              <div className="flex gap-4 items-center mt-4">
                {selected.github && (
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline flex items-center gap-1"
                  >
                    <FaGithub /> GitHub
                  </a>
                )}
                {selected.live && selected.live !== "#" && (
                  <a
                    href={selected.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline flex items-center gap-1"
                  >
                    <FaExternalLinkAlt /> Live
                  </a>
                )}
              </div>

              {/* ❌ Fermer la modal */}
              <button
                onClick={() => setSelected(null)}
                className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded w-full sm:w-auto"
              >
                Fermer
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
