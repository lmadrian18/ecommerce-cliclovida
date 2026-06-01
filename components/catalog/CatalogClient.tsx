"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X, Search, ChevronDown } from "lucide-react";
import { products, brands } from "@/data/products";
import {
  BIKE_CATEGORIES,
  ACCESSORY_CATEGORIES,
  ALL_CATEGORIES,
  resolveCategory,
} from "@/data/categories";
import { Category } from "@/types";
import ProductCard from "@/components/ProductCard";
import { formatMXN, cn } from "@/lib/utils";

const MAX_PRICE = 65000;

type SortKey = "popularity" | "price-asc" | "price-desc" | "newest";

const sortOptions: { key: SortKey; label: string }[] = [
  { key: "popularity", label: "Popularidad" },
  { key: "price-asc", label: "Precio: menor a mayor" },
  { key: "price-desc", label: "Precio: mayor a menor" },
  { key: "newest", label: "Más recientes" },
];

const BIKE_NAMES = BIKE_CATEGORIES.map((c) => c.name) as Category[];
const ACC_NAMES = ACCESSORY_CATEGORIES.map((c) => c.name) as Category[];
const ALL_NAMES = ALL_CATEGORIES.map((c) => c.name) as Category[];

export default function CatalogClient() {
  const searchParams = useSearchParams();
  const [selectedCats, setSelectedCats] = useState<Category[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [sort, setSort] = useState<SortKey>("popularity");
  const [query, setQuery] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [bikesExpanded, setBikesExpanded] = useState(true);
  const [accExpanded, setAccExpanded] = useState(true);

  useEffect(() => {
    const cat = searchParams.get("cat");
    const section = searchParams.get("section");
    const q = searchParams.get("q");

    if (q) setQuery(q);

    if (section === "accesorios") {
      setSelectedCats(ACC_NAMES);
      return;
    }
    if (section === "bicis") {
      setSelectedCats(BIKE_NAMES);
      return;
    }
    if (cat) {
      const resolved = resolveCategory(cat);
      if (resolved) setSelectedCats([resolved]);
    }
  }, [searchParams]);

  const toggleCat = useCallback(
    (c: Category) =>
      setSelectedCats((prev) =>
        prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
      ),
    []
  );

  const toggleBrand = useCallback(
    (b: string) =>
      setSelectedBrands((prev) =>
        prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]
      ),
    []
  );

  const toggleGroup = (names: Category[]) => {
    const allSelected = names.every((n) => selectedCats.includes(n));
    setSelectedCats((prev) =>
      allSelected ? prev.filter((c) => !names.includes(c)) : prev.concat(names.filter((n) => !prev.includes(n)))
    );
  };

  const clearFilters = () => {
    setSelectedCats([]);
    setSelectedBrands([]);
    setMaxPrice(MAX_PRICE);
    setQuery("");
  };

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (selectedCats.length && !selectedCats.includes(p.category)) return false;
      if (selectedBrands.length && !selectedBrands.includes(p.brand)) return false;
      if (p.price > maxPrice) return false;
      if (query && !p.name.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
    switch (sort) {
      case "price-asc": list = [...list].sort((a, b) => a.price - b.price); break;
      case "price-desc": list = [...list].sort((a, b) => b.price - a.price); break;
      case "newest": list = [...list].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)); break;
      default: list = [...list].sort((a, b) => b.popularity - a.popularity);
    }
    return list;
  }, [selectedCats, selectedBrands, maxPrice, sort, query]);

  const activeFilterCount = selectedCats.length + selectedBrands.length + (maxPrice < MAX_PRICE ? 1 : 0);

  // ── Filter Panel ────────────────────────────────────────────
  const FilterPanel = () => (
    <div className="space-y-6">

      {/* BICICLETAS group */}
      <div>
        <button
          onClick={() => setBikesExpanded((v) => !v)}
          className="flex w-full items-center justify-between text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-gray-300"
        >
          Bicicletas
          <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", bikesExpanded ? "rotate-180" : "")} />
        </button>
        <AnimatePresence initial={false}>
          {bikesExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="mt-2.5 space-y-2">
                <label className="flex cursor-pointer items-center gap-3 text-xs text-gray-600 hover:text-gray-300">
                  <input
                    type="checkbox"
                    checked={BIKE_NAMES.every((n) => selectedCats.includes(n))}
                    onChange={() => toggleGroup(BIKE_NAMES)}
                    className="h-3.5 w-3.5 rounded accent-accent"
                  />
                  Todas las bicicletas
                </label>
                {BIKE_CATEGORIES.map((c) => (
                  <label key={c.name} className="flex cursor-pointer items-center gap-3 text-sm text-gray-400 hover:text-white">
                    <input
                      type="checkbox"
                      checked={selectedCats.includes(c.name)}
                      onChange={() => toggleCat(c.name)}
                      className="h-4 w-4 rounded accent-accent"
                    />
                    <span className="mr-1">{c.emoji}</span> {c.name}
                  </label>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ACCESORIOS group */}
      <div>
        <button
          onClick={() => setAccExpanded((v) => !v)}
          className="flex w-full items-center justify-between text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-gray-300"
        >
          Accesorios
          <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", accExpanded ? "rotate-180" : "")} />
        </button>
        <AnimatePresence initial={false}>
          {accExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="mt-2.5 space-y-2">
                <label className="flex cursor-pointer items-center gap-3 text-xs text-gray-600 hover:text-gray-300">
                  <input
                    type="checkbox"
                    checked={ACC_NAMES.every((n) => selectedCats.includes(n))}
                    onChange={() => toggleGroup(ACC_NAMES)}
                    className="h-3.5 w-3.5 rounded accent-accent"
                  />
                  Todos los accesorios
                </label>
                {ACCESSORY_CATEGORIES.map((c) => (
                  <label key={c.name} className="flex cursor-pointer items-center gap-3 text-sm text-gray-400 hover:text-white">
                    <input
                      type="checkbox"
                      checked={selectedCats.includes(c.name)}
                      onChange={() => toggleCat(c.name)}
                      className="h-4 w-4 rounded accent-accent"
                    />
                    <span className="mr-1">{c.emoji}</span> {c.name}
                  </label>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Precio */}
      <div className="border-t border-white/5 pt-5">
        <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-500">
          Precio máximo
        </h3>
        <input
          type="range"
          min={100}
          max={MAX_PRICE}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-accent"
        />
        <div className="mt-1.5 flex justify-between text-sm">
          <span className="text-gray-600">$100</span>
          <span className="font-semibold text-accent">{formatMXN(maxPrice)}</span>
        </div>
      </div>

      {/* Marcas */}
      <div className="border-t border-white/5 pt-5">
        <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-500">Marca</h3>
        <div className="space-y-2">
          {brands.map((b) => (
            <label key={b} className="flex cursor-pointer items-center gap-3 text-sm text-gray-400 hover:text-white">
              <input
                type="checkbox"
                checked={selectedBrands.includes(b)}
                onChange={() => toggleBrand(b)}
                className="h-4 w-4 rounded accent-accent"
              />
              {b}
            </label>
          ))}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button onClick={clearFilters} className="text-sm font-semibold text-accent hover:underline">
          Limpiar filtros ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="container-page py-10 md:py-14">
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
          Catálogo
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          {filtered.length} {filtered.length === 1 ? "producto encontrado" : "productos encontrados"}
        </p>
      </div>

      {/* ── Category Pills ───────────────────────────────────── */}
      <div className="hide-scrollbar mb-7 flex gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setSelectedCats([])}
          className={cn(
            "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
            selectedCats.length === 0
              ? "border-accent bg-accent text-ink"
              : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20 hover:text-white"
          )}
        >
          Todos
        </button>

        {/* Bike pills */}
        {BIKE_CATEGORIES.map((cat) => (
          <button
            key={cat.name}
            onClick={() => toggleCat(cat.name)}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              selectedCats.includes(cat.name)
                ? "border-accent bg-accent text-ink"
                : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20 hover:text-white"
            )}
          >
            {cat.emoji} {cat.name}
          </button>
        ))}

        {/* Divider pill */}
        <span className="mx-1 flex shrink-0 items-center text-white/20">│</span>

        {/* Accessory pills */}
        {ACCESSORY_CATEGORIES.map((cat) => (
          <button
            key={cat.name}
            onClick={() => toggleCat(cat.name)}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              selectedCats.includes(cat.name)
                ? "border-primary bg-primary text-white"
                : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20 hover:text-white"
            )}
          >
            {cat.emoji} {cat.name}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Sidebar (desktop) */}
        <aside className="hidden w-56 shrink-0 lg:block">
          <div className="sticky top-28 rounded-2xl border border-white/5 bg-[#111111] p-5">
            <FilterPanel />
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1">
          {/* Toolbar */}
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative max-w-xs flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-600" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar producto..."
                className="w-full rounded-full border border-white/10 bg-white/5 py-2.5 pl-9 pr-4 text-sm text-white placeholder:text-gray-600 focus:border-accent focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-gray-300 transition-colors hover:border-accent hover:text-accent lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filtros
                {activeFilterCount > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-bold text-ink">
                    {activeFilterCount}
                  </span>
                )}
              </button>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="rounded-full border border-white/10 bg-[#111111] py-2.5 pl-4 pr-8 text-sm text-gray-300 focus:border-accent focus:outline-none"
              >
                {sortOptions.map((o) => (
                  <option key={o.key} value={o.key} className="bg-[#111111]">{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/10 py-20 text-center">
              <p className="text-lg font-semibold text-white">No encontramos productos</p>
              <p className="mt-1 text-gray-500">Prueba ajustando los filtros o la búsqueda.</p>
              <button onClick={clearFilters} className="btn-primary mt-4">Limpiar filtros</button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile filters drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 z-50 bg-ink/70 lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed left-0 top-0 z-50 h-full w-80 max-w-[85%] overflow-y-auto border-r border-white/5 bg-[#111111] p-5 lg:hidden"
            >
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-white">Filtros</h2>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Cerrar"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 hover:bg-white/5 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <FilterPanel />
              <button onClick={() => setMobileFiltersOpen(false)} className="btn-primary mt-8 w-full">
                Ver {filtered.length} resultados
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
