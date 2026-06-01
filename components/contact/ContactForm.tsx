"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";

const subjects = [
  "Información de productos",
  "Servicio de taller",
  "Garantías y devoluciones",
  "Mayoreo y empresas",
  "Otro",
];

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: subjects[0], message: "" });

  const update = (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center rounded-2xl border border-accent/20 bg-accent/5 p-10 text-center"
      >
        <CheckCircle2 className="h-14 w-14 text-accent" />
        <h3 className="mt-4 font-display text-xl font-bold text-white">¡Mensaje enviado!</h3>
        <p className="mt-2 text-gray-400">
          Gracias por contactarnos, {form.name || "ciclista"}. Te responderemos en menos de 24 horas.
        </p>
        <button
          onClick={() => { setSent(false); setForm({ name: "", email: "", phone: "", subject: subjects[0], message: "" }); }}
          className="btn-primary mt-6"
        >
          Enviar otro mensaje
        </button>
      </motion.div>
    );
  }

  const inputClass = "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-gray-600 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";
  const labelClass = "mb-1.5 block text-sm font-medium text-gray-400";

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-white/5 bg-[#111111] p-6 sm:p-8">
      <h2 className="font-display text-xl font-bold text-white">Envíanos un mensaje</h2>
      <p className="mt-1 text-sm text-gray-500">Completa el formulario y te responderemos lo antes posible.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Nombre completo</label>
          <input required value={form.name} onChange={update("name")} placeholder="Tu nombre" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Correo electrónico</label>
          <input required type="email" value={form.email} onChange={update("email")} placeholder="tu@correo.com" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Teléfono</label>
          <input type="tel" value={form.phone} onChange={update("phone")} placeholder="55 5677 9313" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Asunto</label>
          <select value={form.subject} onChange={update("subject")} className={inputClass}>
            {subjects.map((s) => <option key={s} className="bg-[#111111]">{s}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label className={labelClass}>Mensaje</label>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={update("message")}
          placeholder="¿En qué podemos ayudarte?"
          className={`${inputClass} resize-none`}
        />
      </div>

      <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">
        <Send className="h-5 w-5" />
        Enviar mensaje
      </button>
    </form>
  );
}
