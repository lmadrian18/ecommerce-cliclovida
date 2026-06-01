import { MapPin, Phone, Mail } from "lucide-react";
import { STORE } from "@/lib/constants";

export default function TopBar() {
  return (
    <div className="hidden border-b border-white/5 bg-[#111111] md:block">
      <div className="container-page flex items-center justify-between py-2 text-xs text-gray-500">
        <a
          href={`https://maps.google.com/?q=${encodeURIComponent(STORE.address.full)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 transition-colors hover:text-gray-300"
        >
          <MapPin className="h-3 w-3 shrink-0 text-accent" />
          {STORE.address.street}, {STORE.address.neighborhood} · {STORE.address.city}
        </a>
        <div className="flex items-center gap-5">
          <a
            href={`tel:${STORE.phoneTel}`}
            className="flex items-center gap-1.5 transition-colors hover:text-gray-300"
          >
            <Phone className="h-3 w-3" />
            {STORE.phone}
          </a>
          <a
            href={`mailto:${STORE.email}`}
            className="flex items-center gap-1.5 transition-colors hover:text-gray-300"
          >
            <Mail className="h-3 w-3" />
            {STORE.email}
          </a>
        </div>
      </div>
    </div>
  );
}
