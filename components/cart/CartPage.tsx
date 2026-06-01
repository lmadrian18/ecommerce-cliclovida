"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus, Trash2, ShoppingBag, ArrowLeft, Truck, Tag } from "lucide-react";
import { useCart, FREE_SHIPPING_THRESHOLD } from "@/context/CartContext";
import { formatMXN } from "@/lib/utils";

export default function CartPage() {
  const router = useRouter();
  const { items, removeItem, setQuantity, subtotal, shipping, total, clearCart } = useCart();
  const [processing, setProcessing] = useState(false);

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleCheckout = () => {
    setProcessing(true);
    setTimeout(() => { clearCart(); router.push("/checkout/confirmacion"); }, 900);
  };

  if (items.length === 0) {
    return (
      <div className="container-page flex flex-col items-center justify-center py-24 text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-accent/10">
          <ShoppingBag className="h-11 w-11 text-accent" />
        </div>
        <h1 className="mt-6 font-display text-2xl font-bold text-white">Tu carrito está vacío</h1>
        <p className="mt-2 max-w-sm text-gray-500">
          Parece que aún no has agregado ninguna bicicleta. ¡Es el momento perfecto para empezar tu aventura!
        </p>
        <Link href="/catalogo" className="btn-primary mt-6">Explorar catálogo</Link>
      </div>
    );
  }

  return (
    <div className="container-page py-10 md:py-14">
      <Link href="/catalogo" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-accent">
        <ArrowLeft className="h-4 w-4" />
        Seguir comprando
      </Link>

      <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">Tu carrito</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Items */}
        <div className="lg:col-span-2">
          {/* Free shipping progress */}
          <div className="mb-6 rounded-2xl border border-accent/20 bg-accent/5 p-4">
            <p className="flex items-center gap-2 text-sm text-accent-300">
              <Truck className="h-4 w-4 shrink-0 text-accent" />
              {remaining > 0 ? (
                <>Agrega <strong className="text-accent">{formatMXN(remaining)}</strong> más para obtener envío gratis</>
              ) : (
                <strong className="text-accent">¡Tu compra califica para envío gratis! 🎉</strong>
              )}
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/5">
              <motion.div
                className="h-full rounded-full bg-accent"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          <ul className="divide-y divide-white/5 rounded-2xl border border-white/5 bg-[#111111]">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="flex gap-4 p-4 sm:p-5">
                <Link
                  href={`/catalogo/${product.slug}`}
                  className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#1a1a1a] sm:h-28 sm:w-28"
                >
                  <Image src={product.image} alt={product.name} fill sizes="112px" className="object-cover" />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between gap-3">
                    <div>
                      <span className="text-xs font-medium uppercase text-primary">{product.brand}</span>
                      <Link href={`/catalogo/${product.slug}`} className="block font-display font-semibold leading-tight text-white hover:text-accent">
                        {product.name}
                      </Link>
                      <span className="text-sm text-gray-600">{product.category}</span>
                    </div>
                    <button onClick={() => removeItem(product.id)} aria-label="Eliminar" className="h-fit text-gray-600 hover:text-red-500">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <div className="flex items-center rounded-full border border-white/10">
                      <button onClick={() => setQuantity(product.id, quantity - 1)} aria-label="Disminuir" className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 hover:bg-white/5 hover:text-white">
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-9 text-center font-semibold text-white">{quantity}</span>
                      <button onClick={() => setQuantity(product.id, quantity + 1)} aria-label="Aumentar" className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 hover:bg-white/5 hover:text-white">
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <span className="font-display text-lg font-bold text-white">{formatMXN(product.price * quantity)}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <button onClick={clearCart} className="mt-4 text-sm font-medium text-gray-600 hover:text-red-500">
            Vaciar carrito
          </button>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 rounded-2xl border border-white/5 bg-[#111111] p-6">
            <h2 className="font-display text-lg font-bold text-white">Resumen del pedido</h2>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>
                <span className="font-medium text-white">{formatMXN(subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Envío</span>
                <span className="font-medium">
                  {shipping === 0 ? <span className="text-primary">Gratis</span> : <span className="text-white">{formatMXN(shipping)}</span>}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-white/5 pt-3 text-lg font-bold">
                <span className="text-white">Total</span>
                <span className="text-accent">{formatMXN(total)}</span>
              </div>
              <p className="text-xs text-gray-600">Impuestos incluidos. Calculado en MXN.</p>
            </div>

            <div className="mt-5 flex items-center gap-2 rounded-xl border border-white/5 bg-white/3 px-3 py-2.5 text-sm text-gray-600">
              <Tag className="h-4 w-4" />
              ¿Tienes un código? Aplícalo al finalizar.
            </div>

            <button onClick={handleCheckout} disabled={processing} className="btn-primary mt-5 w-full">
              {processing ? "Procesando..." : "Finalizar compra"}
            </button>
            <p className="mt-3 text-center text-xs text-gray-600">Pago seguro · Garantía de satisfacción</p>
          </div>
        </div>
      </div>
    </div>
  );
}
