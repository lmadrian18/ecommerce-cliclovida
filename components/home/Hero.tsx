"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Truck, Zap } from "lucide-react";
import CountdownTimer from "./CountdownTimer";

const perks = [
  { icon: Truck, text: "Envío gratis +$15,000" },
  { icon: ShieldCheck, text: "2 años de garantía" },
  { icon: Zap, text: "Taller experto" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-ink">
      {/* Subtle grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Top gradient glow */}
      <div className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute -top-20 right-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />

      <div className="container-page relative flex min-h-screen flex-col justify-center py-16 lg:py-20">
        {/* Main grid: left content + right image */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* ── Left ── */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary"
            >
              🚲 Nueva temporada 2026
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mt-5 font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              Tu Aventura
              <br />
              <span className="text-accent">Comienza</span>
              <br />
              Aquí
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-6 max-w-lg text-lg leading-relaxed text-gray-400"
            >
              Las mejores bicicletas de montaña, ruta y urbanas en CDMX.
              Calidad, pasión y el mejor servicio desde Coyoacán.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link href="/catalogo" className="btn-primary">
                Ver Catálogo
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link href="/taller" className="btn-outline">
                Servicios de Taller
              </Link>
            </motion.div>

            {/* Perks */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-10 flex flex-wrap gap-5"
            >
              {perks.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-sm text-gray-500">
                  <Icon className="h-4 w-4 text-accent" />
                  {text}
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right: circular image frame ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative hidden items-center justify-center lg:flex"
          >
            {/* Slowly rotating outer ring */}
            <div className="absolute h-[520px] w-[520px] animate-[spin_30s_linear_infinite] rounded-full border border-accent/15" />
            {/* Dashed middle ring */}
            <div className="absolute h-[460px] w-[460px] rounded-full border border-dashed border-white/10" />
            {/* Inner accent ring */}
            <div className="absolute h-[420px] w-[420px] rounded-full border border-accent/25" />

            {/* Bike image */}
            <div className="relative h-[360px] w-[360px] overflow-hidden rounded-full border-4 border-accent/40 shadow-2xl shadow-accent/10">
              <Image
                src="https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80"
                alt="Bicicleta destacada"
                fill
                sizes="360px"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-ink/30" />
            </div>

            {/* Floating badge: rating */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="absolute -right-4 top-16 rounded-2xl border border-white/5 bg-[#111111] px-4 py-3 shadow-2xl"
            >
              <p className="text-xs font-medium text-gray-500">Calificación</p>
              <p className="font-display text-2xl font-bold text-accent">4.9 ★</p>
              <p className="text-xs text-gray-500">+1,200 reseñas</p>
            </motion.div>

            {/* Floating badge: models */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.85 }}
              className="absolute -left-6 bottom-20 rounded-2xl border border-white/5 bg-[#111111] px-4 py-3 shadow-2xl"
            >
              <p className="text-xs font-medium text-gray-500">Modelos</p>
              <p className="font-display text-2xl font-bold text-white">50+</p>
              <p className="text-xs text-primary">en stock</p>
            </motion.div>
          </motion.div>
        </div>

        {/* ── Bottom: countdown ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-14 border-t border-white/5 pt-10"
        >
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-600">
                Próxima promoción
              </p>
              <p className="mt-1 text-sm text-gray-400">
                ¡Prepárate! Grandes descuentos se aproximan.
              </p>
            </div>
            <CountdownTimer />
          </div>
        </motion.div>
      </div>

    </section>
  );
}
