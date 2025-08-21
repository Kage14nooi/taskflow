// components/Testimonials.js
"use client";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { FaStar, FaQuoteLeft } from "react-icons/fa";
import Image from "next/image";

const testimonials = [
  {
    name: "Marie Dubois",
    role: "CEO, StartupXYZ",
    content:
      "Tsilavina a livré un travail exceptionnel sur notre plateforme e-commerce. Son expertise technique et sa créativité ont dépassé nos attentes.",
    rating: 5,
    avatar: "/avatar1.jpg", // Remplacez par vos vraies images
  },
  {
    name: "Jean Martin",
    role: "Product Manager, TechCorp",
    content:
      "Collaboration fluide et résultats impeccables. Je recommande vivement Tsilavina pour tout projet web complexe.",
    rating: 5,
    avatar: "/avatar2.jpg",
  },
  {
    name: "Sophie Laurent",
    role: "Fondatrice, DesignStudio",
    content:
      "Un développeur qui comprend vraiment les enjeux business. Livraison dans les temps et qualité au rendez-vous.",
    rating: 5,
    avatar: "/avatar3.jpg",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-gray-900 dark:text-white mb-4"
        >
          Ce que disent mes clients
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-600 dark:text-gray-300 mb-12"
        >
          Découvrez les retours de ceux qui m'ont fait confiance
        </motion.p>

        <div className="relative h-80 flex items-center justify-center">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 100 }}
              animate={{
                opacity: index === current ? 1 : 0,
                x: index === current ? 0 : 100,
              }}
              transition={{ duration: 0.5 }}
              className={`absolute inset-0 ${
                index === current ? "z-10" : "z-0"
              }`}
            >
              <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl max-w-2xl mx-auto">
                <FaQuoteLeft className="text-blue-600 text-3xl mb-4 mx-auto" />

                <p className="text-gray-700 dark:text-gray-300 text-lg mb-6 italic">
                  "{testimonial.content}"
                </p>

                <div className="flex justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-xl" />
                  ))}
                </div>

                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-300">
                    {/* Placeholder pour l'avatar */}
                    <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold">
                      {testimonial.name.charAt(0)}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Indicateurs */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                index === current
                  ? "bg-blue-600"
                  : "bg-gray-300 dark:bg-gray-600"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
