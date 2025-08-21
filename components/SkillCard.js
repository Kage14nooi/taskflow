"use client";
import { motion } from "framer-motion";

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function SkillCard({ skill, onClick }) {
  // ✅ Ajoute une vérification de sécurité
  if (!skill) return null;

  return (
    <motion.div
      onClick={onClick}
      variants={itemVariants}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="cursor-pointer rounded-2xl bg-gradient-to-r from-blue-100 to-blue-200 dark:from-gray-800 dark:to-gray-700 text-blue-900 dark:text-white shadow-md hover:shadow-xl p-6 text-center"
    >
      <div className="flex justify-center mb-2">{skill.icon}</div>
      <div className="font-semibold">{skill.name}</div>
      {/* Barre de progression */}
      <div className="w-full bg-gray-300 dark:bg-gray-700 rounded-full h-3 overflow-hidden mt-auto">
        <div
          className="bg-blue-500 h-3 rounded-full transition-all duration-500"
          style={{ width: `${skill.level}%` }}
          aria-label={`${skill.name} proficiency level`}
        />
      </div>
    </motion.div>
  );
}
