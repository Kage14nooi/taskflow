"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import SkillCard from "./SkillCard";
import SkillModal from "./SkillModal";
import { FaReact, FaJs, FaNode, FaGitAlt, FaHtml5 } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiFramer } from "react-icons/si";

// 🌟 Liste de compétences avec contenu dynamique
const skills = [
  {
    name: "JavaScript",
    icon: <FaJs size={30} className="text-yellow-500" />,
    description:
      "Langage principal pour le développement web côté client et serveur.",
    level: 90,
  },
  {
    name: "React",
    icon: <FaReact size={30} className="text-blue-500" />,
    description:
      "Bibliothèque JavaScript pour créer des interfaces dynamiques.",
    level: 85,
  },
  {
    name: "Next.js",
    icon: <SiNextdotjs size={30} className="text-black dark:text-white" />,
    description: "Framework React avec SSR, ISR et plus.",
    level: 70,
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss size={30} className="text-cyan-500" />,
    description: "Framework CSS utilitaire pour un style rapide et moderne.",
    level: 80,
  },
  {
    name: "Node.js",
    icon: <FaNode size={30} className="text-green-600" />,
    description: "Environnement d’exécution JavaScript côté serveur.",
    level: 75,
  },
  {
    name: "Git",
    icon: <FaGitAlt size={30} className="text-red-500" />,
    description: "Système de contrôle de version pour gérer ton code.",
    level: 85,
  },
  {
    name: "Framer Motion",
    icon: <SiFramer size={30} className="text-pink-500" />,
    description: "Librairie d’animations pour React.",
    level: 60,
  },
  {
    name: "HTML",
    icon: <FaHtml5 size={30} className="text-orange-500" />,
    description: "Langage de base pour structurer les pages web.",
    level: 95,
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15 },
  },
};

export default function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState(null);

  return (
    <>
      <motion.section
        id="skillsSection"
        className="px-6 py-10 bg-white dark:bg-gray-900"
        initial="hidden"
        animate="show"
        variants={containerVariants}
      >
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-800 dark:text-white">
          Skills
        </h2>

        {/* 🧱 Grille responsive des cartes */}
        <motion.div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <SkillCard
              key={skill.name}
              skill={skill}
              onClick={() => setSelectedSkill(skill)}
            />
          ))}
        </motion.div>
      </motion.section>

      {/* 💬 Affiche la modale avec les infos de la compétence sélectionnée */}
      <SkillModal
        isOpen={!!selectedSkill}
        onClose={() => setSelectedSkill(null)}
        skill={selectedSkill}
      />
    </>
  );
}
