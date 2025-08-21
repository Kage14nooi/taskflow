"use client";
import { motion, AnimatePresence } from "framer-motion";

export default function SkillModal({ isOpen, onClose, skill }) {
  return (
    <AnimatePresence>
      {isOpen && skill && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-md w-full shadow-lg"
          >
            {/* 🧠 Icône et nom */}
            <div className="flex items-center gap-3 mb-4">
              {skill.icon}
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                {skill.name}
              </h3>
            </div>

            {/* 📝 Description */}
            <p className="text-gray-600 dark:text-gray-300">
              {skill.description}
            </p>

            {/* ❌ Bouton Fermer */}
            <button
              onClick={onClose}
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded w-full sm:w-auto"
            >
              Fermer
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
