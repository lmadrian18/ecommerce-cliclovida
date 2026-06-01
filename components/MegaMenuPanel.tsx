"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BIKE_CATEGORIES, ACCESSORY_CATEGORIES } from "@/data/categories";
import { getFeaturedProducts } from "@/data/products";
import { formatMXN } from "@/lib/utils";

interface Props {
  onClose: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const featured = getFeaturedProducts().slice(0, 2);

export default function MegaMenuPanel({ onClose, onMouseEnter, onMouseLeave }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="absolute left-0 top-full z-50 w-full border-t-2 border-accent bg-[#111111] shadow-2xl shadow-black/60"
    >
      <div className="container-page py-7">
        <div className="grid grid-cols-3 gap-8">

          {/* ─ Col 1: Bicicletas ─ */}
          <div>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-gray-600">
              Bicicletas
            </p>
            <ul className="space-y-0.5">
              {BIKE_CATEGORIES.map((cat) => (
                <li key={cat.name}>
                  <Link
                    href={`/catalogo?cat=${encodeURIComponent(cat.name)}`}
                    onClick={onClose}
                    className="group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-white/5 hover:text-accent"
                  >
                    <span className="text-base leading-none">{cat.emoji}</span>
                    {cat.name}
                    <ArrowRight className="ml-auto h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t border-white/5 pt-3">
              <Link
                href="/catalogo"
                onClick={onClose}
                className="flex items-center gap-1.5 px-3 text-sm font-semibold text-accent hover:underline"
              >
                Ver todas las bicicletas
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* ─ Col 2: Accesorios ─ */}
          <div>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-gray-600">
              Accesorios
            </p>
            <ul className="space-y-0.5">
              {ACCESSORY_CATEGORIES.map((cat) => (
                <li key={cat.name}>
                  <Link
                    href={`/catalogo?cat=${cat.slug}`}
                    onClick={onClose}
                    className="group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-white/5 hover:text-accent"
                  >
                    <span className="text-base leading-none">{cat.emoji}</span>
                    {cat.name}
                    <ArrowRight className="ml-auto h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t border-white/5 pt-3">
              <Link
                href="/catalogo?section=accesorios"
                onClick={onClose}
                className="flex items-center gap-1.5 px-3 text-sm font-semibold text-accent hover:underline"
              >
                Ver todos los accesorios
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* ─ Col 3: Destacados ─ */}
          <div>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-gray-600">
              Destacados
            </p>
            <div className="grid grid-cols-2 gap-3">
              {featured.map((product) => (
                <Link
                  key={product.id}
                  href={`/catalogo/${product.slug}`}
                  onClick={onClose}
                  className="group relative overflow-hidden rounded-xl border border-white/5 bg-[#1a1a1a] transition-colors hover:border-accent/30"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="160px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/80 to-transparent" />
                    <span className="absolute left-2 top-2 rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold text-ink">
                      Nueva temporada
                    </span>
                  </div>
                  <div className="p-2.5">
                    <p className="line-clamp-1 text-xs font-semibold text-white group-hover:text-accent">
                      {product.name}
                    </p>
                    <p className="mt-0.5 text-xs font-bold" style={{ color: "#EAB308" }}>
                      {formatMXN(product.price)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
}
