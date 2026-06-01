"use client";

import { motion } from "framer-motion";
import { CalendarClock, Phone, MessageCircle } from "lucide-react";
import { STORE, waLink } from "@/lib/constants";

/**
 * Sección placeholder de agendamiento de citas.
 *
 * 🔧 PARA SUSTITUIR POR UN FORMULARIO REAL:
 * Reemplaza el bloque marcado con "=== BOOKING SLOT ===" por tu
 * componente de reserva. El resto del layout puede conservarse.
 */
export default function AppointmentPlaceholder() {
  const wa = waLink("Hola, me gustaría agendar una cita en el Taller Ciclo Vida.");

  return (
    <section id="agenda" className="bg-[#0d0d0d] py-16 md:py-24">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-white/5"
        >
          {/* Header */}
          <div className="relative overflow-hidden bg-[#111111] px-6 py-8 text-center sm:px-10">
            {/* Accent glow blobs */}
            <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-accent/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-primary/10 blur-2xl" />
            {/* Accent top border */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
            <div className="relative">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent/10 text-accent">
                <CalendarClock className="h-7 w-7" />
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                Agenda tu cita —{" "}
                <span className="text-accent">Próximamente</span>
              </h2>
            </div>
          </div>

          {/* === BOOKING SLOT ===
              Sustituye este bloque por el formulario real (<BookingForm />). */}
          <div className="bg-[#0d0d0d] px-6 py-8 text-center sm:px-10">
            <p className="mx-auto max-w-md text-gray-500">
              Estamos trabajando en nuestro sistema de citas en línea. Por ahora
              contáctanos por WhatsApp o teléfono y con gusto te atendemos.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white transition-all hover:bg-[#1da851] hover:shadow-lg active:scale-95 sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                Escríbenos por WhatsApp
              </a>
              <a href={`tel:${STORE.phoneTel}`} className="btn-dark w-full sm:w-auto">
                <Phone className="h-5 w-5" />
                {STORE.phone}
              </a>
            </div>

            <p className="mt-6 text-xs text-gray-600">
              Horario del taller: {STORE.hours.weekdays} · {STORE.hours.saturday}
            </p>
          </div>
          {/* === FIN BOOKING SLOT === */}
        </motion.div>
      </div>
    </section>
  );
}
