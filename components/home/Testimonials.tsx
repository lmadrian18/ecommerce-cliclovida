"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import StarRating from "@/components/StarRating";

export default function Testimonials() {
  return (
    <section className="bg-[#0d0d0d] py-16 md:py-24">
      <div className="container-page">
        <div className="mb-10 text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-accent">
            Lo que dicen nuestros clientes
          </span>
          <h2 className="section-title mt-1">Historias sobre dos ruedas</h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex flex-col rounded-2xl border border-white/5 bg-[#111111] p-6 transition-colors hover:bg-[#1a1a1a]"
            >
              <Quote className="h-8 w-8 text-accent/30" />
              <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-400">
                {t.text}
              </p>
              <StarRating rating={t.rating} size={15} className="mt-4" />
              <div className="mt-4 flex items-center gap-3 border-t border-white/5 pt-4">
                <div className="relative h-11 w-11 overflow-hidden rounded-full bg-white/5">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    sizes="44px"
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div>
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-gray-600">{t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
