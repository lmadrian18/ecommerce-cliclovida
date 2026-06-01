import Link from "next/link";
import { Bike } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <span className="flex h-20 w-20 items-center justify-center rounded-full border border-accent/20 bg-accent/10 text-accent">
        <Bike className="h-10 w-10" />
      </span>
      <h1 className="mt-6 font-display text-6xl font-extrabold text-white">404</h1>
      <p className="mt-3 max-w-sm text-lg text-gray-500">
        Parece que esta ruta no existe. ¡Pero hay muchos senderos por explorar!
      </p>
      <Link href="/" className="btn-primary mt-6">Volver al inicio</Link>
    </div>
  );
}
