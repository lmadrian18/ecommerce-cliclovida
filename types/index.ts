export type BikeCategory = "Montaña" | "Ruta" | "Urbana";
export type AccessoryCategory =
  | "Cascos y Seguridad"
  | "Ropa Técnica"
  | "Componentes"
  | "Iluminación"
  | "Tecnología y GPS"
  | "Mantenimiento";
export type Category = BikeCategory | AccessoryCategory;

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: Category;
  brand: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  features: string[];
  bestSeller: boolean;
  popularity: number;
  createdAt: string;
}

export type PostCategory = "Mantenimiento" | "Rutas" | "Novedades" | "Consejos";

export interface Post {
  id: string;
  slug: string;
  title: string;
  date: string;
  author: string;
  category: PostCategory;
  excerpt: string;
  image: string;
  readTime: number;
  content: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  avatar: string;
  rating: number;
  text: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
