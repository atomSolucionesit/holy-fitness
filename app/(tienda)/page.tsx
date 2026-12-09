import Link from "next/link";
import { catalog } from "@/lib/providers";
import { Hero } from "@/components/home/Hero";
import { Carousel } from "@/components/home/Carousel";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionTitle, Button } from "@/components/ui";
import { NewsletterForm } from "@/components/home/NewsletterForm";
import { NEWSLETTER_ENABLED } from "@/lib/domain/rules";

export const revalidate = 300;

export default async function Home() {
  const [novedades, popular] = await Promise.all([
    catalog.listProducts({ featured: true, sort: "novedades", limit: 12 }),
    catalog.listProducts({ sort: "mas-vendidos", limit: 8 }),
  ]);

  // "Lo más buscado": no hay tracking de búsquedas, usamos los más vendidos como referencia.
  const masBuscados = popular.items.slice(0, 3);

  return (
    <>
      <Hero
        priority
        title="Estilo y comodidad"
        sub="Diseñada en Argentina para acompañarte en cada entrenamiento."
        image="/img/hero-mujer.jpg"
        position="68% 50%"
        cta1={["Ver todos los productos", "/explorar"]}
      />

      {novedades.items.length > 0 && (
        <section className="mx-auto mt-12 max-w-[1600px] px-4 lg:px-8">
          <SectionTitle href="/explorar?orden=novedades">Novedades</SectionTitle>
          <Carousel>
            {novedades.items.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </Carousel>
        </section>
      )}

      <section className="mx-auto mt-12 max-w-[1600px] px-4 lg:px-8">
        <Link
          href="/explorar"
          className="group flex flex-col items-start justify-between gap-4 bg-ink px-6 py-8 text-white sm:flex-row sm:items-center lg:px-10"
        >
          <div>
            <p className="display text-3xl lg:text-4xl">Toda la tienda</p>
            <p className="mt-1 text-sm text-white/70">
              Filtrá por talle, color y categoría
            </p>
          </div>
          <span className="label inline-flex h-12 items-center gap-2 border border-white px-6 transition-colors group-hover:bg-white group-hover:text-ink">
            Ver todos los productos →
          </span>
        </Link>
      </section>

      {masBuscados.length > 0 && (
        <section className="mx-auto mt-20 max-w-[1600px] px-4 lg:px-8">
          <SectionTitle href="/explorar?orden=mas-vendidos">Lo más buscado</SectionTitle>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {masBuscados.map((p, i) => (
              <div key={p.id} className={i === 2 ? "hidden md:block" : undefined}>
                <ProductCard p={p} />
              </div>
            ))}
          </div>
        </section>
      )}

      {NEWSLETTER_ENABLED && (
        <section className="mt-20 bg-accent py-16 text-accent-ink">
          <div className="mx-auto max-w-2xl px-4 text-center">
            <h2 className="display h-section">10% OFF en tu primera compra</h2>
            <p className="mt-3">Sumate al newsletter y recibí tu código de bienvenida.</p>
            <div className="mx-auto max-w-md">
              <NewsletterForm />
            </div>
          </div>
        </section>
      )}

      {popular.items.length > 0 && (
        <section className="mx-auto mt-20 max-w-[1600px] px-4 lg:px-8">
          <SectionTitle href="/explorar?orden=mas-vendidos">Popular ahora</SectionTitle>
          <Carousel>
            {popular.items.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </Carousel>
        </section>
      )}

      <section className="mx-auto mt-20 max-w-[1600px] px-4 lg:px-8">
        <SectionTitle>Hay más…</SectionTitle>
        <div className="grid gap-3 md:grid-cols-2">
          {[
            ["Cuidado de tus prendas", "Que duren más y mejor.", "/blog/cuidado-de-tus-prendas"],
            ["Nuestro local", "Visitanos y probate todo.", "/paginas/local"],
          ].map(([t, d, h]) => (
            <Link key={t} href={h!} className="block border border-line p-6 hover:bg-surface">
              <p className="display text-2xl">{t}</p>
              <p className="mt-2 text-sm text-muted">{d}</p>
              <p className="label mt-6 underline">Leer más</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-3xl px-4 text-sm text-muted">
        <h2 className="display mb-3 text-xl text-ink">Holy Fitness, ropa deportiva para mujer</h2>
        <p>
          Diseñamos ropa deportiva y zapatillas para mujer pensadas para el entrenamiento real. Tenemos local físico y tienda online con envíos a todo el país.
        </p>
        <div className="mt-6">
          <Button href="/explorar" variant="outline">
            Ver todos los productos
          </Button>
        </div>
      </section>
    </>
  );
}
