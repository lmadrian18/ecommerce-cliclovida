"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { posts, postCategories } from "@/data/posts";
import { formatDate, cn } from "@/lib/utils";
import { PostCategory } from "@/types";

const categoryColors: Record<PostCategory, string> = {
  Mantenimiento: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Rutas: "bg-primary/10 text-primary border-primary/20",
  Novedades: "bg-accent/10 text-accent border-accent/20",
  Consejos: "bg-purple-500/10 text-purple-400 border-purple-500/20",
};

export default function BlogClient() {
  const [active, setActive] = useState<PostCategory | "Todas">("Todas");
  const filtered = active === "Todas" ? posts : posts.filter((p) => p.category === active);
  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="container-page py-10 md:py-14">
      {/* Header */}
      <div className="text-center">
        <span className="text-sm font-semibold uppercase tracking-wide text-accent">Blog Ciclo Vida</span>
        <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">Noticias y consejos</h1>
        <p className="mx-auto mt-3 max-w-xl text-gray-500">
          Mantente al día con las últimas novedades, rutas, mantenimiento y consejos del mundo del ciclismo.
        </p>
      </div>

      {/* Category filter */}
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {(["Todas", ...postCategories] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              active === cat
                ? "border-accent bg-accent text-ink"
                : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20 hover:text-white"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Featured post */}
      {featured && (
        <motion.div key={featured.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-10">
          <Link
            href={`/noticias/${featured.slug}`}
            className="group grid overflow-hidden rounded-3xl border border-white/5 bg-[#111111] md:grid-cols-2"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#1a1a1a] md:aspect-auto">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center p-6 md:p-10">
              <span className={cn("w-fit rounded-full border px-3 py-1 text-xs font-semibold", categoryColors[featured.category])}>
                {featured.category}
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold leading-tight text-white transition-colors group-hover:text-accent md:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-3 text-gray-400">{featured.excerpt}</p>
              <div className="mt-5 flex items-center gap-4 text-sm text-gray-600">
                <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" />{formatDate(featured.date)}</span>
                <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" />{featured.readTime} min</span>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 font-semibold text-accent">
                Leer artículo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </motion.div>
      )}

      {/* Grid */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((post, i) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: (i % 3) * 0.1 }}
          >
            <Link
              href={`/noticias/${post.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/5 bg-[#111111] transition-colors hover:bg-[#1a1a1a]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#1a1a1a]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className={cn("absolute left-3 top-3 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur", categoryColors[post.category])}>
                  {post.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold leading-tight text-white transition-colors group-hover:text-accent">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-3 flex-1 text-sm text-gray-500">{post.excerpt}</p>
                <div className="mt-4 flex items-center gap-4 border-t border-white/5 pt-4 text-xs text-gray-600">
                  <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{formatDate(post.date)}</span>
                  <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{post.readTime} min</span>
                </div>
              </div>
            </Link>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
