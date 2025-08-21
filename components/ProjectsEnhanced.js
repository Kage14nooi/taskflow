// components/ProjectsEnhanced.js
"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaCode,
  FaDatabase,
  FaServer,
} from "react-icons/fa";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    shortDescription: "Plateforme e-commerce complète avec paiements Stripe",
    fullDescription:
      "Application fullstack e-commerce avec gestion des utilisateurs, panier, paiements sécurisés et tableau de bord admin. Intégration Stripe pour les paiements et système de notifications en temps réel.",
    image: "/project1.jpg", // Ajoutez vos images
    technologies: {
      frontend: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
      backend: ["Node.js", "Express", "JWT"],
      database: ["PostgreSQL", "Redis"],
      others: ["Stripe API", "Cloudinary", "Vercel"],
    },
    features: [
      "Authentification sécurisée",
      "Paiements Stripe",
      "Dashboard admin",
      "Notifications temps réel",
      "Gestion d'inventaire",
    ],
    github: "https://github.com/votre-username/ecommerce",
    live: "https://votre-ecommerce.vercel.app",
    category: "fullstack",
  },
  {
    id: 2,
    title: "Task Management App",
    shortDescription: "Application de gestion de tâches collaborative",
    fullDescription:
      "Outil de productivité permettant la création d'équipes, assignation de tâches, suivi de progression avec notifications push et synchronisation en temps réel.",
    image: "/project2.jpg",
    technologies: {
      frontend: ["React", "TypeScript", "Material-UI"],
      backend: ["Node.js", "Socket.io", "Express"],
      database: ["MongoDB", "Redis"],
      others: ["JWT", "Cloudinary", "Push Notifications"],
    },
    features: [
      "Collaboration temps réel",
      "Notifications push",
      "Assignation de tâches",
      "Tableaux Kanban",
      "Rapports de productivité",
    ],
    github: "https://github.com/votre-username/task-manager",
    live: "https://votre-task-app.vercel.app",
    category: "fullstack",
  },
  {
    id: 3,
    title: "Portfolio Dashboard",
    shortDescription: "Dashboard analytics pour portfolio",
    fullDescription:
      "Tableau de bord personnel avec analytics de visite, gestion de contenu CMS et API personnalisée pour le suivi des performances.",
    image: "/project3.jpg",
    technologies: {
      frontend: ["Next.js", "Chart.js", "Tailwind CSS"],
      backend: ["Next.js API Routes", "Prisma"],
      database: ["PostgreSQL"],
      others: ["Google Analytics API", "Vercel Analytics"],
    },
    features: [
      "Analytics en temps réel",
      "CMS personnalisé",
      "Graphiques interactifs",
      "Export de données",
      "SEO optimisé",
    ],
    github: "https://github.com/votre-username/portfolio-dashboard",
    live: "https://votre-dashboard.vercel.app",
    category: "frontend",
  },
];

const categories = ["tous", "fullstack", "frontend", "backend"];

export default function ProjectsEnhanced() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState("tous");

  const filteredProjects =
    activeCategory === "tous"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Mes Projets
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Découvrez une sélection de mes réalisations, du frontend au backend
          </p>
        </motion.div>

        {/* Filtres */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-100 dark:bg-gray-800 p-1 rounded-full">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full transition-all duration-300 capitalize ${
                  activeCategory === category
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-gray-600 dark:text-gray-300 hover:text-blue-600"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Grille des projets */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                {/* Image du projet */}
                <div className="relative h-48 bg-gradient-to-br from-blue-400 to-purple-500">
                  {/* Placeholder pour l'image */}
                  <div className="absolute inset-0 flex items-center justify-center text-white text-lg font-semibold">
                    {project.title}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {project.shortDescription}
                  </p>

                  {/* Technologies principales */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.frontend
                      .slice(0, 3)
                      .map((tech, i) => (
                        <span
                          key={i}
                          className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500 dark:text-gray-400 capitalize">
                      {project.category}
                    </span>

                    <div className="flex gap-2">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-gray-600 hover:text-blue-600 transition-colors"
                        >
                          <FaGithub size={20} />
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-gray-600 hover:text-blue-600 transition-colors"
                        >
                          <FaExternalLinkAlt size={20} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal détaillée */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                onClick={(e) => e.stopPropagation()}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              >
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                    {selectedProject.title}
                  </h3>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ×
                  </button>
                </div>

                {/* Image du projet */}
                <div className="relative h-64 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl mb-6">
                  <div className="absolute inset-0 flex items-center justify-center text-white text-2xl font-bold">
                    {selectedProject.title}
                  </div>
                </div>

                {/* Description complète */}
                <p className="text-gray-700 dark:text-gray-300 text-lg mb-6 leading-relaxed">
                  {selectedProject.fullDescription}
                </p>

                {/* Fonctionnalités */}
                <div className="mb-6">
                  <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    Fonctionnalités clés
                  </h4>
                  <ul className="grid md:grid-cols-2 gap-2">
                    {selectedProject.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-center text-gray-600 dark:text-gray-300"
                      >
                        <span className="text-blue-600 mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stack technique détaillé */}
                <div className="mb-6">
                  <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    Stack Technique
                  </h4>

                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                      <div className="flex items-center mb-2">
                        <FaCode className="text-blue-600 mr-2" />
                        <h5 className="font-semibold text-gray-900 dark:text-white">
                          Frontend
                        </h5>
                      </div>
                      <div className="space-y-1">
                        {selectedProject.technologies.frontend.map(
                          (tech, i) => (
                            <span
                              key={i}
                              className="block text-sm text-gray-600 dark:text-gray-300"
                            >
                              {tech}
                            </span>
                          )
                        )}
                      </div>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                      <div className="flex items-center mb-2">
                        <FaServer className="text-green-600 mr-2" />
                        <h5 className="font-semibold text-gray-900 dark:text-white">
                          Backend
                        </h5>
                      </div>
                      <div className="space-y-1">
                        {selectedProject.technologies.backend.map((tech, i) => (
                          <span
                            key={i}
                            className="block text-sm text-gray-600 dark:text-gray-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                      <div className="flex items-center mb-2">
                        <FaDatabase className="text-purple-600 mr-2" />
                        <h5 className="font-semibold text-gray-900 dark:text-white">
                          Database
                        </h5>
                      </div>
                      <div className="space-y-1">
                        {selectedProject.technologies.database.map(
                          (tech, i) => (
                            <span
                              key={i}
                              className="block text-sm text-gray-600 dark:text-gray-300"
                            >
                              {tech}
                            </span>
                          )
                        )}
                      </div>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                      <div className="flex items-center mb-2">
                        <span className="text-orange-600 mr-2">⚡</span>
                        <h5 className="font-semibold text-gray-900 dark:text-white">
                          Autres
                        </h5>
                      </div>
                      <div className="space-y-1">
                        {selectedProject.technologies.others.map((tech, i) => (
                          <span
                            key={i}
                            className="block text-sm text-gray-600 dark:text-gray-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Liens */}
                <div className="flex gap-4">
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-lg transition-colors"
                    >
                      <FaGithub />
                      Voir le code
                    </a>
                  )}
                  {selectedProject.live && (
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
                    >
                      <FaExternalLinkAlt />
                      Voir le projet
                    </a>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
