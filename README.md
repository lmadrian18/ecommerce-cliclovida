# 🚲 Ciclo Vida — Ecommerce de bicicletas

> **Tu aventura comienza aquí.**

Sitio web de ecommerce moderno y responsivo para una tienda de bicicletas, construido con **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS** y **Framer Motion**.

## ✨ Características

- **Inicio** — Hero a pantalla completa, carrusel de productos destacados, categorías visuales, testimonios y banner de newsletter.
- **Catálogo** (`/catalogo`) — Filtros por categoría, rango de precio y marca; búsqueda; ordenamiento por precio/popularidad/novedad. 14 productos mock con datos realistas en MXN.
- **Detalle de producto** (`/catalogo/[slug]`) — Galería, selector de cantidad, características y productos relacionados.
- **Carrito** — Drawer lateral accesible desde la navbar + página de carrito completa con control de cantidades, resumen del pedido y barra de envío gratis. Persistencia en `localStorage`.
- **Checkout** — Página de confirmación de compra (`/checkout/confirmacion`).
- **Noticias / Blog** (`/noticias`) — Grid de 7 artículos con filtro por categoría y páginas de detalle (`/noticias/[slug]`).
- **Contacto** (`/contacto`) — Formulario, información de la tienda, mapa embebido y redes sociales.
- **Navbar sticky** con logo, navegación e ícono de carrito con badge de cantidad.
- **Footer** con enlaces, redes sociales y newsletter.
- Diseño **mobile-first** y animaciones suaves con Framer Motion.
- Paleta verde (`#16a34a`) y negro (`#0a0a0a`). Todo el texto en español (México).

## 🛠️ Stack

| Tecnología      | Uso                              |
| --------------- | -------------------------------- |
| Next.js 14      | Framework / App Router           |
| TypeScript      | Tipado estático                  |
| Tailwind CSS    | Estilos utilitarios              |
| Framer Motion   | Animaciones                      |
| lucide-react    | Iconografía                      |

## 🚀 Cómo ejecutar

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

Para una compilación de producción:

```bash
npm run build
npm start
```

## 📁 Estructura

```
app/                  Rutas (App Router)
  catalogo/           Catálogo + [slug]
  carrito/            Carrito
  checkout/           Confirmación
  noticias/           Blog + [slug]
  contacto/           Contacto
components/           Componentes reutilizables
  home/               Secciones de la home
  catalog/            Catálogo y detalle
  cart/               Carrito
  blog/               Blog
  contact/            Contacto
context/              CartContext (estado global del carrito)
data/                 Datos mock (products, posts, testimonials)
lib/                  Utilidades (formato MXN, fechas)
types/                Tipos TypeScript
```

## 🖼️ Imágenes

Las imágenes provienen de Unsplash y Pravatar (avatares) mediante URLs remotas configuradas en `next.config.mjs`. Se requiere conexión a internet para visualizarlas.

---

© 2026 Ciclo Vida. Proyecto de demostración.
