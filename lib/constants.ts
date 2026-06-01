/** Fuente única de verdad para la información de negocio de Ciclo Vida. */

export const STORE = {
  name: "Ciclo Vida",
  slogan: "Tu aventura comienza aquí",
  address: {
    street: "Av. Canal de Miramontes 2761-A",
    neighborhood: "Jardines de Coyoacán",
    zip: "04890",
    city: "CDMX",
    full: "Av. Canal de Miramontes 2761-A, Jardines de Coyoacán, 04890 CDMX",
  },
  phone: "55 5677 9313",
  phoneTel: "+525556779313",
  whatsapp: {
    number: "5256264127900",
    link: "https://wa.me/5256264127900",
    display: "+52 56 2641 2790",
  },
  email: "contacto@ciclovida.com.mx",
  hours: {
    weekdays: "Lun – Vie: 9:00 – 19:00",
    saturday: "Sábado: 10:00 – 17:00",
    sunday: "Domingo: cerrado",
  },
  social: {
    facebook: {
      href: "https://www.facebook.com/ciclovidaciclismo",
      handle: "@ciclovidaciclismo",
    },
    instagram: {
      href: "https://www.instagram.com/ciclovidaciclismo",
      handle: "@ciclovidaciclismo",
    },
  },
  /** Google Maps embed URL para la dirección real. */
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Av.+Canal+de+Miramontes+2761-A,+Jardines+de+Coyoac%C3%A1n,+04890+Ciudad+de+M%C3%A9xico,+CDMX&t=&z=16&ie=UTF8&iwloc=&output=embed",
};

export function waLink(message: string) {
  return `${STORE.whatsapp.link}?text=${encodeURIComponent(message)}`;
}
