import { MapPin, Phone, Mail, Clock, Facebook, Instagram, MessageCircle } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import { STORE, waLink } from "@/lib/constants";

export const metadata = {
  title: "Contacto | Ciclo Vida",
  description: "Ponte en contacto con Ciclo Vida en Jardines de Coyoacán, CDMX. Llámanos, escríbenos o visítanos.",
};

const info = [
  {
    icon: MapPin,
    title: "Dirección",
    lines: [STORE.address.street, STORE.address.neighborhood, `${STORE.address.zip} ${STORE.address.city}`],
  },
  {
    icon: Phone,
    title: "Teléfono",
    lines: [STORE.phone, `WhatsApp: ${STORE.whatsapp.display}`],
  },
  {
    icon: Mail,
    title: "Correo",
    lines: [STORE.email],
  },
  {
    icon: Clock,
    title: "Horario",
    lines: [STORE.hours.weekdays, STORE.hours.saturday, STORE.hours.sunday],
  },
];

const socials = [
  { icon: Facebook, href: STORE.social.facebook.href, label: "Facebook", handle: STORE.social.facebook.handle },
  { icon: Instagram, href: STORE.social.instagram.href, label: "Instagram", handle: STORE.social.instagram.handle },
];

export default function ContactoPage() {
  const waContactLink = waLink("Hola, me gustaría más información sobre Ciclo Vida.");

  return (
    <div>
      {/* Header */}
      <div className="border-b border-white/5 bg-[#0d0d0d] py-16 text-center">
        <div className="container-page">
          <span className="text-sm font-semibold uppercase tracking-wide text-accent">Estamos para ayudarte</span>
          <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">Contáctanos</h1>
          <p className="mx-auto mt-3 max-w-xl text-gray-500">
            ¿Tienes una pregunta sobre nuestras bicicletas, el taller o tu pedido? Escríbenos o visítanos en Coyoacán.
          </p>
        </div>
      </div>

      <div className="container-page py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          <ContactForm />

          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              {info.map(({ icon: Icon, title, lines }) => (
                <div key={title} className="rounded-2xl border border-white/5 bg-[#111111] p-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-display font-semibold text-white">{title}</h3>
                  <div className="mt-1 space-y-0.5 text-sm text-gray-500">
                    {lines.map((l) => <p key={l}>{l}</p>)}
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a
              href={waContactLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 rounded-2xl border border-[#25D366]/20 bg-[#25D366]/5 p-5 transition-colors hover:bg-[#25D366]/10"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-white">Escríbenos por WhatsApp</p>
                  <p className="text-sm text-gray-500">{STORE.whatsapp.display}</p>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white">
                Abrir chat
              </span>
            </a>

            {/* Socials */}
            <div className="rounded-2xl border border-white/5 bg-[#111111] p-5">
              <h3 className="font-display font-semibold text-white">Síguenos</h3>
              <p className="mt-1 text-sm text-gray-500">Únete a nuestra comunidad en redes sociales.</p>
              <div className="mt-4 flex gap-3">
                {socials.map(({ icon: Icon, href, label, handle }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex items-center gap-2.5 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-gray-400 transition-colors hover:border-accent hover:text-accent"
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    {handle}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="mt-12">
          <h2 className="section-title mb-5">Encuéntranos</h2>
          <div className="relative h-[420px] overflow-hidden rounded-3xl border border-white/5 bg-[#1a1a1a]">
            <iframe
              title="Ubicación de Ciclo Vida — Av. Canal de Miramontes 2761-A, Jardines de Coyoacán"
              src={STORE.mapsEmbedUrl}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="pointer-events-none absolute bottom-4 left-4 rounded-xl border border-white/10 bg-[#111111]/95 px-4 py-3 shadow-xl backdrop-blur">
              <p className="flex items-center gap-2 font-semibold text-white">
                <MapPin className="h-4 w-4 text-accent" />
                Ciclo Vida
              </p>
              <p className="text-sm text-gray-400">{STORE.address.street}</p>
              <p className="text-sm text-gray-600">{STORE.address.neighborhood}, {STORE.address.city}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
