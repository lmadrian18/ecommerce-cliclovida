"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const categories = [
  {
    name: "Montaña",
    href: "/catalogo?cat=Monta%C3%B1a",
    tagline: "Conquista cualquier sendero",
    image: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Ruta",
    href: "/catalogo?cat=Ruta",
    tagline: "Velocidad sin límites",
    image: "https://images.unsplash.com/photo-1571333250630-f0230c320b6d?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Urbana",
    href: "/catalogo?cat=Urbana",
    tagline: "Muévete con estilo",
    image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Accesorios",
    href: "/catalogo?section=accesorios",
    tagline: "Todo lo que necesitas",
    image: "https://images.unsplash.com/photo-1559348349-86f1f65817fe?auto=format&fit=crop&w=800&q=80",
  },
];

export default function CategoriesSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-page">
        <div className="mb-10 text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-accent">
            Encuentra tu estilo
          </span>
          <h2 className="section-title mt-1">Explora por categoría</h2>
          <p className="mx-auto mt-3 max-w-xl text-gray-500">
            Bicicletas y accesorios para cada tipo de aventura.
          </p>
        </div>

        {/* 4-column grid: 2×2 on sm, 4 on md+ */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <Link
                href={cat.href}
                className="group relative block h-72 overflow-hidden rounded-2xl border border-white/5 sm:h-80"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url('${cat.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />
                {/* Accent top bar on hover */}
                <div className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <h3 className="font-display text-xl font-bold sm:text-2xl">{cat.name}</h3>
                  <p className="mt-0.5 text-xs text-gray-300 sm:text-sm">{cat.tagline}</p>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-accent transition-transform group-hover:translate-x-1 sm:text-sm">
                    Explorar <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
