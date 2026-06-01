"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, Package, Mail, ArrowRight } from "lucide-react";

export default function ConfirmacionPage() {
  const orderNumber = "CV-2026-" + (10000 + Math.floor(Math.random() * 89999));

  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="flex h-24 w-24 items-center justify-center rounded-full border border-accent/20 bg-accent/10"
      >
        <CheckCircle2 className="h-14 w-14 text-accent" />
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-8">
        <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">¡Gracias por tu compra!</h1>
        <p className="mx-auto mt-3 max-w-md text-gray-500">
          Tu pedido se ha confirmado con éxito. En breve recibirás un correo con los detalles y el seguimiento de tu envío.
        </p>

        <div className="mx-auto mt-8 max-w-md space-y-4 rounded-2xl border border-white/5 bg-[#111111] p-6 text-left">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
              <Package className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-gray-500">Número de pedido</p>
              <p className="font-semibold text-white">{orderNumber}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 border-t border-white/5 pt-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
              <Mail className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-gray-500">Confirmación enviada a</p>
              <p className="font-semibold text-white">tu correo electrónico</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/catalogo" className="btn-primary">
            Seguir comprando
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link href="/" className="btn-dark">Volver al inicio</Link>
        </div>
      </motion.div>
    </div>
  );
}
