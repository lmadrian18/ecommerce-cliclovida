export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  time: string;
  /** Nombre del icono de lucide-react usado en la UI. */
  icon:
    | "Wrench"
    | "Settings"
    | "CircleDot"
    | "Disc3"
    | "Sparkles"
    | "ClipboardCheck"
    | "Cable"
    | "Package";
}

export const services: Service[] = [
  {
    id: "s1",
    name: "Afinación Básica",
    description: "Ajuste de frenos y cambios, lubricación de cadena.",
    price: 250,
    time: "1 hora",
    icon: "Settings",
  },
  {
    id: "s2",
    name: "Afinación Completa",
    description: "Revisión total de 21 puntos, limpieza profunda.",
    price: 550,
    time: "2-3 horas",
    icon: "Wrench",
  },
  {
    id: "s3",
    name: "Cambio de Cámara/Llanta",
    description: "Reparación o sustitución de neumáticos.",
    price: 150,
    time: "30 min",
    icon: "CircleDot",
  },
  {
    id: "s4",
    name: "Ajuste de Frenos",
    description: "Frenos de disco o V-brake.",
    price: 200,
    time: "45 min",
    icon: "Disc3",
  },
  {
    id: "s5",
    name: "Limpieza Profunda",
    description: "Desengrase y limpieza completa de la bicicleta.",
    price: 350,
    time: "1.5 horas",
    icon: "Sparkles",
  },
  {
    id: "s6",
    name: "Revisión Pre-ruta",
    description: "Checklist de 10 puntos antes de tu aventura.",
    price: 100,
    time: "20 min",
    icon: "ClipboardCheck",
  },
  {
    id: "s7",
    name: "Cambio de Cable y Funda",
    description: "Frenos o cambios.",
    price: 180,
    time: "1 hora",
    icon: "Cable",
  },
  {
    id: "s8",
    name: "Armado de Bicicleta Nueva",
    description: "Ensamblaje completo desde caja.",
    price: 400,
    time: "2 horas",
    icon: "Package",
  },
];

/** @deprecated Usa STORE.whatsapp de @/lib/constants en código nuevo. */
export const WHATSAPP_NUMBER = "5256264127900";
