import { Category } from "@/types";

export interface CategoryMeta {
  name: Category;
  slug: string;
  emoji: string;
}

export const BIKE_CATEGORIES: CategoryMeta[] = [
  { name: "Montaña", slug: "montana", emoji: "🚵" },
  { name: "Ruta", slug: "ruta", emoji: "🚴" },
  { name: "Urbana", slug: "urbana", emoji: "🏙️" },
];

export const ACCESSORY_CATEGORIES: CategoryMeta[] = [
  { name: "Cascos y Seguridad", slug: "cascos", emoji: "🪖" },
  { name: "Ropa Técnica", slug: "ropa", emoji: "👕" },
  { name: "Componentes", slug: "componentes", emoji: "🔧" },
  { name: "Iluminación", slug: "iluminacion", emoji: "💡" },
  { name: "Tecnología y GPS", slug: "tecnologia", emoji: "📱" },
  { name: "Mantenimiento", slug: "mantenimiento", emoji: "🧴" },
];

export const ALL_CATEGORIES: CategoryMeta[] = [
  ...BIKE_CATEGORIES,
  ...ACCESSORY_CATEGORIES,
];

/** Slug → Category name (supports both "montana" and "Montaña") */
export const SLUG_TO_CATEGORY: Record<string, Category> = ALL_CATEGORIES.reduce(
  (acc, c) => ({ ...acc, [c.slug]: c.name }),
  {} as Record<string, Category>
);

/** Resolve a URL ?cat param (full name OR slug) to a Category, or undefined */
export function resolveCategory(param: string): Category | undefined {
  // Direct match (e.g. "Montaña")
  const direct = ALL_CATEGORIES.find((c) => c.name === param);
  if (direct) return direct.name;
  // Slug match (e.g. "montana")
  return SLUG_TO_CATEGORY[param.toLowerCase()];
}

/** Get slug for a category name */
export function categorySlug(name: Category): string {
  return ALL_CATEGORIES.find((c) => c.name === name)?.slug ?? name.toLowerCase();
}
