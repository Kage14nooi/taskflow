// components/Footer.js
"use client";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: <FaGithub size={20} />,
      href: "https://github.com/votre-username",
      label: "GitHub",
    },
    {
      icon: <FaLinkedin size={20} />,
      href: "https://linkedin.com/in/votre-profil",
      label: "LinkedIn",
    },
    {
      icon: <FaTwitter size={20} />,
      href: "https://twitter.com/votre-username",
      label: "Twitter",
    },
    {
      icon: <FaEnvelope size={20} />,
      href: "mailto:votre.email@gmail.com",
      label: "Email",
    },
  ];

  const quickLinks = [
    { name: "Accueil", href: "#home" },
    { name: "À propos", href: "#about" },
    { name: "Projets", href: "#projects" },
    { name: "Compétences", href: "#skillsSection" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Section principale */}
          <div className="md:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-blue-400 mb-4">
                Tsilavina
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Développeur Fullstack passionné par la création d'expériences
                web modernes et performantes. Toujours prêt à relever de
                nouveaux défis techniques et à collaborer sur des projets
                innovants.
              </p>

              {/* Contact info */}
              <div className="space-y-2 text-gray-300">
                <div className="flex items-center gap-3">
                  <FaMapMarkerAlt className="text-blue-400" />
                  <span>Antananarivo, Madagascar</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaEnvelope className="text-blue-400" />
                  <a
                    href="mailto:votre.email@gmail.com"
                    className="hover:text-blue-400 transition-colors"
                  >
                    votre.email@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <FaPhone className="text-blue-400" />
                  <span>+261 xx xx xxx xx</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Liens rapides */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h4 className="text-lg font-semibold mb-4 text-blue-400">
                Navigation
              </h4>
              <ul className="space-y-2">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Services */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="text-lg font-semibold mb-4 text-blue-400">
                Services
              </h4>
              <ul className="space-y-2 text-gray-300">
                <li>Développement Web</li>
                <li>Applications React</li>
                <li>APIs REST</li>
                <li>E-commerce</li>
                <li>Consulting Tech</li>
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Réseaux sociaux et copyright */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="border-t border-gray-800 mt-8 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Réseaux sociaux */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Copyright */}
            <div className="text-gray-400 text-sm text-center md:text-right">
              <p>© {currentYear} Tsilavina. Tous droits réservés.</p>
              <p className="mt-1">Développé avec ❤️ et Next.js</p>
            </div>
          </div>
        </motion.div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-8 p-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl"
        >
          <h3 className="text-xl font-bold mb-2">
            Prêt à donner vie à votre projet ?
          </h3>
          <p className="text-blue-100 mb-4">
            Contactez-moi pour discuter de vos besoins
          </p>
          <a
            href="#contact"
            className="inline-block bg-white text-blue-600 px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors"
          >
            Démarrons ensemble
          </a>
        </motion.div>
      </div>
    </footer>
  );
}
