"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingCart, Plus, Minus, Check, Truck, ShieldCheck, Wrench, ChevronRight } from "lucide-react";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { formatMXN } from "@/lib/utils";
import StarRating from "@/components/StarRating";
import ProductCard from "@/components/ProductCard";

const perks = [
  { icon: Truck, text: "Envío gratis en compras mayores a $15,000" },
  { icon: ShieldCheck, text: "2 años de garantía del fabricante" },
  { icon: Wrench, text: "Primer servicio de taller sin costo" },
];

export default function ProductDetail({ product, related }: { product: Product; related: Product[] }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  const handleAdd = () => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="container-page py-8 md:py-12">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-1 text-sm text-gray-600">
        <Link href="/" className="hover:text-accent">Inicio</Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/catalogo" className="hover:text-accent">Catálogo</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="truncate text-gray-400">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="relative aspect-square overflow-hidden rounded-3xl border border-white/5 bg-[#1a1a1a]"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
          {discount > 0 && (
            <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1.5 text-sm font-bold text-ink">
              -{discount}% OFF
            </span>
          )}
        </motion.div>

        {/* Info */}
        <div className="flex flex-col">
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">
            {product.brand} · {product.category}
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-2">
            <StarRating rating={product.rating} size={18} />
            <span className="text-sm text-gray-500">
              {product.rating} · {product.reviews} reseñas
            </span>
          </div>

          <div className="mt-5 flex items-end gap-3">
            <span className="font-display text-4xl font-bold text-white">{formatMXN(product.price)}</span>
            {product.oldPrice && (
              <span className="mb-1 text-lg text-gray-600 line-through">{formatMXN(product.oldPrice)}</span>
            )}
          </div>

          <p className="mt-5 leading-relaxed text-gray-400">{product.description}</p>

          {/* Features */}
          <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {product.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-gray-400">
                <Check className="h-4 w-4 shrink-0 text-accent" />
                {f}
              </li>
            ))}
          </ul>

          {/* Qty + add */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-full border border-white/10">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Disminuir"
                className="flex h-12 w-12 items-center justify-center rounded-full text-gray-400 hover:bg-white/5 hover:text-white"
              >
                <Minus className="h-5 w-5" />
              </button>
              <span className="w-10 text-center text-lg font-semibold text-white">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                aria-label="Aumentar"
                className="flex h-12 w-12 items-center justify-center rounded-full text-gray-400 hover:bg-white/5 hover:text-white"
              >
                <Plus className="h-5 w-5" />
              </button>
            </div>
            <button onClick={handleAdd} className="btn-primary flex-1 sm:flex-none sm:px-10">
              {added ? <><Check className="h-5 w-5" /> Agregado</> : <><ShoppingCart className="h-5 w-5" /> Agregar al carrito</>}
            </button>
          </div>

          {/* Perks */}
          <div className="mt-8 space-y-3 rounded-2xl border border-white/5 bg-[#111111] p-5">
            {perks.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 text-sm text-gray-400">
                <Icon className="h-5 w-5 shrink-0 text-accent" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16 md:mt-24">
          <h2 className="section-title mb-8">También te puede interesar</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
