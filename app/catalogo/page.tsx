import { Suspense } from "react";
import CatalogClient from "@/components/catalog/CatalogClient";

export const metadata = {
  title: "Catálogo | Ciclo Vida",
  description: "Explora nuestro catálogo de bicicletas de montaña, ruta y urbanas.",
};

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="container-page py-20 text-center text-gray-500">
          Cargando catálogo...
        </div>
      }
    >
      <CatalogClient />
    </Suspense>
  );
}
