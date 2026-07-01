import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductPlaceholder from "@/components/ProductPlaceholder";
import BuyForm from "@/components/BuyForm";
import { products, getProductBySlug } from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name} — Aryavrat Pure`,
    description: product.tagline,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <Link href="/#products" className="text-sm font-medium text-emerald-700 hover:underline">
        ← All products
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <ProductPlaceholder
          hindiName={product.hindiName}
          name={product.name}
          colorFrom={product.colorFrom}
          colorTo={product.colorTo}
          className="aspect-square w-full rounded-2xl"
        />

        <div>
          <h1 className="font-serif text-3xl font-bold text-stone-900">{product.name}</h1>
          <p className="text-lg text-stone-500">{product.hindiName}</p>
          <p className="mt-4 text-base font-medium text-emerald-700">{product.tagline}</p>
          <p className="mt-4 leading-relaxed text-stone-700">{product.description}</p>

          <a
            href="#buy"
            className="mt-6 inline-block rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
          >
            Buy Now
          </a>

          <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="font-semibold text-stone-900">Pack sizes</dt>
              <dd className="text-stone-600">{product.packSizes.join(" · ")}</dd>
            </div>
            <div>
              <dt className="font-semibold text-stone-900">Shelf life</dt>
              <dd className="text-stone-600">{product.shelfLife}</dd>
            </div>
            <div className="col-span-2">
              <dt className="font-semibold text-stone-900">Packaging</dt>
              <dd className="text-stone-600">{product.packaging.join(" · ")}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="mt-14 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-serif text-xl font-bold text-stone-900">Key features</h2>
          <ul className="mt-4 space-y-2 text-sm text-stone-700">
            {product.features.map((feature) => (
              <li key={feature} className="flex gap-2">
                <span className="text-emerald-700">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-serif text-xl font-bold text-stone-900">What makes it special</h2>
          <ul className="mt-4 space-y-2 text-sm text-stone-700">
            {product.special.map((point) => (
              <li key={point} className="flex gap-2">
                <span className="text-emerald-700">✓</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-14 max-w-xl">
        <BuyForm product={product} />
      </div>
    </div>
  );
}
