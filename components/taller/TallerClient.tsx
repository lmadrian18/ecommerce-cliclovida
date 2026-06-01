"use client";

import { motion } from "framer-motion";
import {
  CalendarClock, Clock, BadgeCheck, Cog, ShieldCheck, Wrench, Settings,
  CircleDot, Disc3, Sparkles, ClipboardCheck, Cable, Package, AlertTriangle,
  type LucideIcon,
} from "lucide-react";
import { services, type Service } from "@/data/services";
import { formatMXN } from "@/lib/utils";
import AppointmentPlaceholder from "./AppointmentPlaceholder";

const iconMap: Record<Service["icon"], LucideIcon> = {
  Wrench, Settings, CircleDot, Disc3, Sparkles, ClipboardCheck, Cable, Package,
};

const reasons = [
  { icon: BadgeCheck, title: "Mecánicos certificados", text: "Nuestro equipo está capacitado y certificado para atender cualquier bicicleta con la máxima precisión." },
  { icon: Cog, title: "Refacciones originales", text: "Solo usamos componentes y refacciones originales que garantizan el mejor rendimiento y durabilidad." },
  { icon: ShieldCheck, title: "Garantía de 30 días", text: "Respaldamos cada servicio con 30 días de garantía en mano de obra. Tu tranquilidad es lo primero." },
];

const policies = [
  { text: "Se requiere anticipo para comenzar cualquier trabajo." },
  { text: "No nos responsabilizamos por bicicletas después de 30 días." },
  { text: "A 15 días de finalizar el servicio se cobrarán $20 MXN/día de almacenaje." },
];

export default function TallerClient() {
  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-ink">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1565109042135-bb13c9c7f4c2?auto=format&fit=crop&w=1920&q=80')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/50" />
        {/* Accent glow */}
        <div className="pointer-events-none absolute -bottom-20 left-1/3 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

        <div className="container-page relative flex min-h-[60vh] flex-col justify-center py-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent"
          >
            <Wrench className="h-4 w-4" />
            Servicio experto
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
            className="max-w-2xl font-display text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Taller <span className="text-primary">Ciclo Vida</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-5 max-w-xl text-lg text-gray-400"
          >
            Mantenimiento y reparación profesional para tu bicicleta.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
            className="group relative mt-8 w-fit"
          >
            <button
              disabled aria-disabled="true"
              className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-6 py-3 font-semibold text-accent/60"
            >
              <CalendarClock className="h-5 w-5" />
              Agenda tu cita
            </button>
            <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/10 bg-[#111111] px-3 py-1.5 text-sm font-medium text-white opacity-0 shadow-xl transition-opacity duration-200 group-hover:opacity-100">
              Próximamente
              <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-b border-r border-white/10 bg-[#111111]" />
            </span>
          </motion.div>
        </div>
      </section>

      {/* ── Servicios ── */}
      <section className="container-page py-16 md:py-24">
        <div className="mb-10 text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-accent">Nuestros servicios</span>
          <h2 className="section-title mt-1">Cuidamos cada detalle de tu bici</h2>
          <p className="mx-auto mt-3 max-w-xl text-gray-500">
            Precios transparentes y tiempos estimados para que sepas exactamente qué esperar.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.08 }}
                className="group flex flex-col rounded-2xl border border-white/5 bg-[#111111] p-6 transition-colors hover:bg-[#1a1a1a]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-ink">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold leading-tight text-white">{service.name}</h3>
                <p className="mt-2 flex-1 text-sm text-gray-500">{service.description}</p>
                <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4">
                  <span className="font-display text-xl font-bold text-accent">{formatMXN(service.price)}</span>
                  <span className="flex items-center gap-1.5 text-sm text-gray-600">
                    <Clock className="h-4 w-4" />{service.time}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── ¿Por qué elegirnos? ── */}
      <section className="bg-[#0d0d0d] py-16 md:py-24">
        <div className="container-page">
          <div className="mb-10 text-center">
            <span className="text-sm font-semibold uppercase tracking-wide text-accent">¿Por qué elegirnos?</span>
            <h2 className="section-title mt-1">Tu bicicleta en buenas manos</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {reasons.map((reason, i) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="rounded-2xl border border-white/5 bg-[#111111] p-8 text-center"
              >
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <reason.icon className="h-8 w-8" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-white">{reason.title}</h3>
                <p className="mt-2 text-gray-500">{reason.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Políticas ── */}
      <section className="container-page py-10 md:py-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="overflow-hidden rounded-2xl border border-accent/20"
        >
          <div className="flex items-center gap-3 border-b border-accent/20 bg-accent/10 px-6 py-4">
            <AlertTriangle className="h-5 w-5 shrink-0 text-accent" />
            <h3 className="font-display font-bold text-accent">Políticas del taller</h3>
          </div>
          <ul className="divide-y divide-white/5 bg-[#111111]">
            {policies.map(({ text }) => (
              <li key={text} className="flex items-start gap-3 px-6 py-4 text-sm text-gray-400">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-accent/60" />
                {text}
              </li>
            ))}
          </ul>
        </motion.div>
      </section>

      {/* ── Agendar cita ── */}
      <AppointmentPlaceholder />
    </div>
  );
}
