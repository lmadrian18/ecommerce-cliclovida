import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, User, ArrowLeft, ChevronRight } from "lucide-react";
import { posts, getPostBySlug } from "@/data/posts";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: "Artículo no encontrado | Ciclo Vida" };
  return { title: `${post.title} | Ciclo Vida`, description: post.excerpt };
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const related = posts.filter((p) => p.category === post.category && p.id !== post.id).slice(0, 3);

  return (
    <article className="py-10 md:py-14">
      <div className="container-page max-w-3xl">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-1 text-sm text-gray-600">
          <Link href="/" className="hover:text-accent">Inicio</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/noticias" className="hover:text-accent">Noticias</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="truncate text-gray-400">{post.title}</span>
        </nav>

        <span className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
          {post.category}
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
          {post.title}
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-gray-600">
          <span className="flex items-center gap-1.5"><User className="h-4 w-4" />{post.author}</span>
          <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" />{formatDate(post.date)}</span>
          <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" />{post.readTime} min de lectura</span>
        </div>
      </div>

      {/* Hero image */}
      <div className="container-page mt-8 max-w-4xl">
        <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-[#1a1a1a]">
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(max-width: 1024px) 100vw, 56rem"
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* Content */}
      <div className="container-page mt-10 max-w-3xl">
        <div className="space-y-5 text-lg leading-relaxed text-gray-400">
          {post.content.map((para, i) => <p key={i}>{para}</p>)}
        </div>

        <Link href="/noticias" className="mt-12 inline-flex items-center gap-2 font-medium text-accent hover:underline">
          <ArrowLeft className="h-4 w-4" />
          Volver a noticias
        </Link>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="container-page mt-16 max-w-5xl">
          <h2 className="section-title mb-6">Artículos relacionados</h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.id}
                href={`/noticias/${p.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-[#111111] transition-colors hover:bg-[#1a1a1a]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#1a1a1a]">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display font-semibold leading-tight text-white transition-colors group-hover:text-accent">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-xs text-gray-600">{formatDate(p.date)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
