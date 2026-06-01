"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Wrench, ArrowRight, BadgeCheck, Cog, ShieldCheck } from "lucide-react";

const highlights = [
  { icon: BadgeCheck, text: "Mecánicos certificados" },
  { icon: Cog, text: "Refacciones originales" },
  { icon: ShieldCheck, text: "Garantía de 30 días" },
];

export default function TallerPromo() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Link
            href="/taller"
            className="group relative grid overflow-hidden rounded-3xl border border-white/5 bg-[#111111] md:grid-cols-2"
          >
            {/* Accent top edge */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

            {/* Image */}
            <div className="relative min-h-[240px] overflow-hidden md:min-h-full">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1565109042135-bb13c9c7f4c2?auto=format&fit=crop&w=900&q=80')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/20 to-transparent md:bg-gradient-to-r" />
            </div>

            {/* Content */}
            <div className="flex flex-col justify-center p-8 md:p-12">
              <span className="flex w-fit items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent">
                <Wrench className="h-4 w-4" />
                Servicio experto
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
                Taller Ciclo Vida
              </h2>
              <p className="mt-3 text-gray-400">
                Mantenimiento y reparación profesional para tu bicicleta.
                Afinaciones, ajustes, limpieza y más con la calidad que tu
                aventura merece.
              </p>

              <ul className="mt-6 space-y-2.5">
                {highlights.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-2 text-sm text-gray-400">
                    <Icon className="h-4 w-4 shrink-0 text-primary" />
                    {text}
                  </li>
                ))}
              </ul>

              <span className="btn-primary mt-8 w-fit">
                Conoce el taller
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
