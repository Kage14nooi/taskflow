"use client";

import { useState, useRef } from "react";
import emailjs from "emailjs-com";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Contact() {
  const form = useRef();

  const [sending, setSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);

    emailjs
      .sendForm(
        "service_r0y169q", // Remplace service id
        "template_oy9fm6f", // Remplace
        form.current,
        "aWZHTFvvk2hhpeoW7" // Remplace
      )
      .then(
        (result) => {
          toast.success("📨 Message envoyé avec succès !");
          setSending(false);
          form.current.reset();
        },
        (error) => {
          toast.error("❌ Échec de l'envoi. Réessayez.");
          setSending(false);
        }
      );
  };

  return (
    <section id="contact" className="py-20 bg-gray-100 text-center px-4">
      <h2 className="text-3xl font-bold text-blue-600 mb-6">Contactez-moi</h2>

      <p className="text-lg text-gray-700 mb-6">
        N’hésitez pas à m’envoyer un message :
      </p>

      <form
        ref={form}
        onSubmit={sendEmail}
        className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow-md space-y-4"
      >
        <input
          type="text"
          name="name"
          placeholder="Votre nom"
          required
          className="w-full p-3 border border-gray-300 rounded-lg"
        />
        <input
          type="email"
          name="email"
          placeholder="Votre e-mail"
          required
          className="w-full p-3 border border-gray-300 rounded-lg"
        />
        <textarea
          name="message"
          rows="5"
          placeholder="Votre message"
          required
          className="w-full p-3 border border-gray-300 rounded-lg"
        ></textarea>
        <button
          type="submit"
          disabled={sending}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          {sending ? "Envoi en cours..." : "Envoyer le message"}
        </button>
      </form>

      {/* ✅ Affiche les toasts */}
      <ToastContainer position="top-right" autoClose={3000} />
    </section>
  );
}
