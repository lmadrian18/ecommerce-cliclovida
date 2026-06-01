import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ciclo Vida | Tu aventura comienza aquí",
  description:
    "Tienda de bicicletas Ciclo Vida. Bicicletas de montaña, ruta y urbanas, accesorios y servicio de taller en CDMX. Tu aventura comienza aquí.",
  keywords: ["bicicletas", "ciclismo", "montaña", "ruta", "urbana", "CDMX", "México"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${inter.variable} ${poppins.variable}`}>
      <body className="flex min-h-screen flex-col bg-ink font-sans text-white">
        <CartProvider>
          {/* TopBar scrolls away; Navbar is sticky */}
          <TopBar />
          <Navbar />
          <CartDrawer />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
