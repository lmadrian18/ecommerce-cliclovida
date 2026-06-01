"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { formatMXN } from "@/lib/utils";
import StarRating from "./StarRating";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-[#111111] shadow-sm transition-colors hover:bg-[#1a1a1a]"
    >
      <Link
        href={`/catalogo/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-[#1a1a1a]"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          <span className="rounded-full bg-ink/80 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
            {product.category}
          </span>
          {discount > 0 && (
            <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-ink">
              -{discount}%
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <span className="text-xs font-medium uppercase tracking-wide text-primary">
          {product.brand}
        </span>
        <Link href={`/catalogo/${product.slug}`}>
          <h3 className="mt-1 line-clamp-2 font-display font-semibold leading-tight text-white transition-colors hover:text-accent">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-1.5">
          <StarRating rating={product.rating} size={14} />
          <span className="text-xs text-gray-600">({product.reviews})</span>
        </div>

        <div className="mt-3 flex items-end gap-2">
          <span className="font-display text-xl font-bold text-white">
            {formatMXN(product.price)}
          </span>
          {product.oldPrice && (
            <span className="mb-0.5 text-sm text-gray-600 line-through">
              {formatMXN(product.oldPrice)}
            </span>
          )}
        </div>

        <button
          onClick={() => addItem(product)}
          className="btn-primary mt-4 w-full !py-2.5 text-sm"
        >
          <ShoppingCart className="h-4 w-4" />
          Agregar
        </button>
      </div>
    </motion.div>
  );
}
