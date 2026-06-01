"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag, Truck } from "lucide-react";
import { useCart, FREE_SHIPPING_THRESHOLD } from "@/context/CartContext";
import { formatMXN } from "@/lib/utils";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, setQuantity, subtotal, shipping, total } = useCart();
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-white/5 bg-[#111111] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
                <ShoppingBag className="h-5 w-5 text-accent" />
                Tu carrito
              </h2>
              <button
                onClick={closeCart}
                aria-label="Cerrar carrito"
                className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-white/5 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/10">
                  <ShoppingBag className="h-9 w-9 text-accent" />
                </div>
                <p className="text-lg font-semibold text-white">
                  Tu carrito está vacío
                </p>
                <p className="text-sm text-gray-500">
                  Explora nuestro catálogo y encuentra tu próxima aventura.
                </p>
                <Link href="/catalogo" onClick={closeCart} className="btn-primary mt-2">
                  Ver catálogo
                </Link>
              </div>
            ) : (
              <>
                {/* Free shipping bar */}
                <div className="border-b border-white/5 bg-accent/5 px-5 py-3 text-sm text-accent-300">
                  {remaining > 0 ? (
                    <p className="flex items-center gap-2">
                      <Truck className="h-4 w-4 shrink-0 text-accent" />
                      Te faltan <strong className="text-accent">{formatMXN(remaining)}</strong> para envío gratis
                    </p>
                  ) : (
                    <p className="flex items-center gap-2 font-semibold text-accent">
                      <Truck className="h-4 w-4 shrink-0" />
                      ¡Felicidades! Tu envío es gratis 🎉
                    </p>
                  )}
                </div>

                {/* Items */}
                <ul className="flex-1 divide-y divide-white/5 overflow-y-auto px-5">
                  {items.map(({ product, quantity }) => (
                    <li key={product.id} className="flex gap-4 py-4">
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#1a1a1a]">
                        <Image src={product.image} alt={product.name} fill sizes="80px" className="object-cover" />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between gap-2">
                          <Link
                            href={`/catalogo/${product.slug}`}
                            onClick={closeCart}
                            className="text-sm font-semibold leading-tight text-white hover:text-accent"
                          >
                            {product.name}
                          </Link>
                          <button
                            onClick={() => removeItem(product.id)}
                            aria-label="Eliminar"
                            className="text-gray-600 hover:text-red-500"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <span className="text-xs text-gray-600">{product.brand}</span>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center rounded-full border border-white/10">
                            <button
                              onClick={() => setQuantity(product.id, quantity - 1)}
                              aria-label="Disminuir"
                              className="flex h-7 w-7 items-center justify-center rounded-full text-gray-400 hover:bg-white/5 hover:text-white"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-7 text-center text-sm font-semibold text-white">{quantity}</span>
                            <button
                              onClick={() => setQuantity(product.id, quantity + 1)}
                              aria-label="Aumentar"
                              className="flex h-7 w-7 items-center justify-center rounded-full text-gray-400 hover:bg-white/5 hover:text-white"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <span className="text-sm font-bold text-white">
                            {formatMXN(product.price * quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Footer */}
                <div className="border-t border-white/5 px-5 py-4">
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between text-gray-500">
                      <span>Subtotal</span>
                      <span className="font-medium text-white">{formatMXN(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-gray-500">
                      <span>Envío</span>
                      <span className="font-medium text-white">
                        {shipping === 0 ? <span className="text-primary">Gratis</span> : formatMXN(shipping)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-white/5 pt-2 text-base font-bold">
                      <span className="text-white">Total</span>
                      <span className="text-accent">{formatMXN(total)}</span>
                    </div>
                  </div>
                  <Link href="/carrito" onClick={closeCart} className="btn-primary mt-4 w-full">
                    Ir al carrito
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
