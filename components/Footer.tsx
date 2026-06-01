"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Facebook, Instagram, MapPin, Phone, Mail, Send, MessageCircle } from "lucide-react";
import { STORE, waLink } from "@/lib/constants";

const socials = [
  { icon: Facebook, href: STORE.social.facebook.href, label: "Facebook" },
  { icon: Instagram, href: STORE.social.instagram.href, label: "Instagram" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
    setEmail("");
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <footer className="border-t border-white/5 bg-[#0d0d0d] text-gray-400">
      {/* Newsletter strip */}
      <div className="border-b border-white/5">
        <div className="container-page flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
          <div>
            <h3 className="font-display text-xl font-bold text-white">
              Únete a la comunidad Ciclo Vida
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Recibe ofertas exclusivas, rutas y consejos directo en tu correo.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="flex w-full max-w-sm gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Tu correo electrónico"
              className="flex-1 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm text-white placeholder:text-gray-600 focus:border-accent focus:outline-none"
            />
            <button type="submit" className="btn-primary shrink-0 !px-4 !py-2.5" aria-label="Suscribirse">
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
        {sent && (
          <p className="container-page pb-3 text-center text-sm text-accent md:text-right">
            ¡Gracias por suscribirte! 🚴
          </p>
        )}
      </div>

      {/* Main */}
      <div className="container-page grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <Image
              src="/img/logo_ciclovida.png"
              alt="Ciclo Vida"
              width={32}
              height={32}
              className="h-8 w-8 object-contain"
            />
            <span className="font-display text-lg font-extrabold">
              <span className="text-white">Ciclo</span>
              <span className="text-primary">Vida</span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-gray-600">
            {STORE.slogan}. Las mejores bicicletas y accesorios con servicio
            experto en Coyoacán, CDMX.
          </p>
          <div className="mt-5 flex gap-2.5">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gray-500 transition-colors hover:border-accent hover:text-accent"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Tienda */}
        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-600">Tienda</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/catalogo" className="transition-colors hover:text-accent">Catálogo</Link></li>
            <li><Link href="/catalogo?cat=Montaña" className="transition-colors hover:text-accent">Montaña</Link></li>
            <li><Link href="/catalogo?cat=Ruta" className="transition-colors hover:text-accent">Ruta</Link></li>
            <li><Link href="/catalogo?cat=Urbana" className="transition-colors hover:text-accent">Urbana</Link></li>
          </ul>
        </div>

        {/* Empresa */}
        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-600">Empresa</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/noticias" className="transition-colors hover:text-accent">Noticias</Link></li>
            <li><Link href="/taller" className="transition-colors hover:text-accent">Taller</Link></li>
            <li><Link href="/contacto" className="transition-colors hover:text-accent">Contacto</Link></li>
            <li><Link href="/contacto" className="transition-colors hover:text-accent">Garantías</Link></li>
          </ul>
        </div>

        {/* Contacto */}
        <div className="col-span-2 md:col-span-1">
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-600">Contacto</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{STORE.address.street}, {STORE.address.neighborhood}, {STORE.address.zip} {STORE.address.city}</span>
            </li>
            <li>
              <a href={`tel:${STORE.phoneTel}`} className="flex items-center gap-2 transition-colors hover:text-accent">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                {STORE.phone}
              </a>
            </li>
            <li>
              <a
                href={waLink("Hola, me gustaría más información sobre Ciclo Vida.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-[#25D366]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" />
                {STORE.whatsapp.display}
              </a>
            </li>
            <li>
              <a href={`mailto:${STORE.email}`} className="flex items-center gap-2 transition-colors hover:text-accent">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                {STORE.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-gray-700 md:flex-row">
          <p>© {new Date().getFullYear()} Ciclo Vida. Todos los derechos reservados.</p>
          <p className="flex gap-4">
            <Link href="#" className="hover:text-accent">Aviso de privacidad</Link>
            <Link href="#" className="hover:text-accent">Términos y condiciones</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
