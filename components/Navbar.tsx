"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Menu, X, Search, ChevronDown } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";
import { BIKE_CATEGORIES, ACCESSORY_CATEGORIES } from "@/data/categories";
import MegaMenuPanel from "./MegaMenuPanel";

const TOP_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/noticias", label: "Noticias" },
  { href: "/taller", label: "Taller" },
  { href: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount, openCart } = useCart();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);

  // Mega-menu hover state with close-delay so mouse can travel from trigger → panel
  const [megaOpen, setMegaOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [catalogMobileOpen, setCatalogMobileOpen] = useState(false);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const scheduleMegaClose = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 200);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close everything on route change
  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
    setMegaOpen(false);
    setCatalogMobileOpen(false);
  }, [pathname]);

  // Close mega menu on click outside
  useEffect(() => {
    if (!megaOpen) return;
    const handler = () => setMegaOpen(false);
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, [megaOpen]);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  // Timer cleanup
  useEffect(() => () => { if (closeTimer.current) clearTimeout(closeTimer.current); }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/catalogo?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setSearchOpen(false);
    }
  };

  const isCatalogoActive = pathname.startsWith("/catalogo");

  return (
    // `relative` lets the absolute mega-menu child position itself below the header
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b border-accent/30 transition-all duration-300",
        scrolled ? "bg-ink/95 shadow-lg shadow-black/40 backdrop-blur-md" : "bg-ink"
      )}
      style={{ position: "sticky" }}
    >
      <nav className="container-page flex h-16 items-center gap-6 md:h-20">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <Image
            src="/img/logo_ciclovida.png"
            alt="Ciclo Vida"
            width={36}
            height={36}
            className="h-9 w-9 object-contain"
            priority
          />
          <span className="font-display text-xl font-extrabold tracking-tight">
            <span className="text-white">Ciclo</span>
            <span className="text-primary">Vida</span>
          </span>
        </Link>

        {/* Desktop links — centered */}
        <ul className="hidden flex-1 items-center justify-center gap-7 md:flex">
          {/* Inicio */}
          <li>
            <Link
              href="/"
              className={cn(
                "relative text-sm font-medium transition-colors hover:text-accent",
                pathname === "/" ? "text-accent" : "text-gray-300"
              )}
            >
              Inicio
              {pathname === "/" && (
                <motion.span layoutId="nav-underline" className="absolute -bottom-1.5 left-0 h-0.5 w-full rounded-full bg-accent" />
              )}
            </Link>
          </li>

          {/* Catálogo — with mega menu */}
          <li
            className="relative"
            onMouseEnter={openMega}
            onMouseLeave={scheduleMegaClose}
            // Prevent click from immediately triggering the document "click outside" handler
            onClick={(e) => e.stopPropagation()}
          >
            <Link
              href="/catalogo"
              className={cn(
                "flex items-center gap-1 text-sm font-medium transition-colors hover:text-accent",
                isCatalogoActive ? "text-accent" : "text-gray-300"
              )}
            >
              Catálogo
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-200",
                  megaOpen ? "rotate-180" : ""
                )}
              />
            </Link>
            {isCatalogoActive && !megaOpen && (
              <motion.span layoutId="nav-underline" className="absolute -bottom-1.5 left-0 h-0.5 w-full rounded-full bg-accent" />
            )}
          </li>

          {/* Remaining links */}
          {TOP_LINKS.filter((l) => l.href !== "/").map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "relative text-sm font-medium transition-colors hover:text-accent",
                    active ? "text-accent" : "text-gray-300"
                  )}
                >
                  {link.label}
                  {active && (
                    <motion.span layoutId="nav-underline" className="absolute -bottom-1.5 left-0 h-0.5 w-full rounded-full bg-accent" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right actions */}
        <div className="ml-auto flex items-center gap-1">
          <AnimatePresence mode="wait">
            {searchOpen && (
              <motion.form
                key="search-form"
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 200, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleSearchSubmit}
                className="overflow-hidden"
              >
                <input
                  ref={searchRef}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar..."
                  className="h-9 w-full rounded-full border border-white/10 bg-white/5 px-4 text-sm text-white placeholder:text-gray-500 focus:border-accent focus:outline-none"
                />
              </motion.form>
            )}
          </AnimatePresence>

          <button
            onClick={() => setSearchOpen((v) => !v)}
            aria-label={searchOpen ? "Cerrar búsqueda" : "Buscar"}
            className="flex h-10 w-10 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-white/5 hover:text-accent"
          >
            {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </button>

          <button
            onClick={openCart}
            aria-label="Abrir carrito"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-white/5 hover:text-accent"
          >
            <ShoppingCart className="h-5 w-5" />
            <AnimatePresence>
              {itemCount > 0 && (
                <motion.span
                  key={itemCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -right-0.5 -top-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-accent px-1 text-xs font-bold text-ink"
                >
                  {itemCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menú"
            className="flex h-10 w-10 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-white/5 hover:text-accent md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* ─── Desktop Mega Menu ─── */}
      <AnimatePresence>
        {megaOpen && (
          <MegaMenuPanel
            onClose={() => setMegaOpen(false)}
            onMouseEnter={openMega}
            onMouseLeave={scheduleMegaClose}
          />
        )}
      </AnimatePresence>

      {/* ─── Mobile Menu ─── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/5 bg-ink md:hidden"
          >
            <ul className="container-page flex flex-col py-3">
              <li>
                <Link
                  href="/"
                  className={cn(
                    "flex items-center rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                    pathname === "/" ? "bg-accent/10 text-accent" : "text-gray-300 hover:bg-white/5 hover:text-white"
                  )}
                >
                  Inicio
                </Link>
              </li>

              {/* Catálogo accordion */}
              <li>
                <button
                  onClick={() => setCatalogMobileOpen((v) => !v)}
                  className={cn(
                    "flex w-full items-center rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                    isCatalogoActive ? "bg-accent/10 text-accent" : "text-gray-300 hover:bg-white/5 hover:text-white"
                  )}
                >
                  Catálogo
                  <ChevronDown
                    className={cn(
                      "ml-auto h-4 w-4 transition-transform duration-200",
                      catalogMobileOpen ? "rotate-180" : ""
                    )}
                  />
                </button>

                <AnimatePresence>
                  {catalogMobileOpen && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="ml-4 overflow-hidden border-l border-white/5 pl-2"
                    >
                      <li className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-widest text-gray-600">
                        Bicicletas
                      </li>
                      {BIKE_CATEGORIES.map((cat) => (
                        <li key={cat.name}>
                          <Link
                            href={`/catalogo?cat=${encodeURIComponent(cat.name)}`}
                            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-400 hover:text-accent"
                          >
                            <span>{cat.emoji}</span> {cat.name}
                          </Link>
                        </li>
                      ))}
                      <li className="px-3 pb-1 pt-3 text-[10px] font-bold uppercase tracking-widest text-gray-600">
                        Accesorios
                      </li>
                      {ACCESSORY_CATEGORIES.map((cat) => (
                        <li key={cat.name}>
                          <Link
                            href={`/catalogo?cat=${cat.slug}`}
                            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-400 hover:text-accent"
                          >
                            <span>{cat.emoji}</span> {cat.name}
                          </Link>
                        </li>
                      ))}
                      <li className="mt-1 border-t border-white/5 pt-2">
                        <Link
                          href="/catalogo"
                          className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-accent"
                        >
                          Ver todo el catálogo →
                        </Link>
                      </li>
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>

              {TOP_LINKS.filter((l) => l.href !== "/").map((link) => {
                const active = pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "flex items-center rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                        active ? "bg-accent/10 text-accent" : "text-gray-300 hover:bg-white/5 hover:text-white"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
