import Link from "next/link";
import type { Product } from "@/lib/products";
import ProductImage from "@/components/ProductImage";
import BuyModal from "@/components/BuyModal";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/products/${product.slug}`}>
        <ProductImage
          product={product}
          className="aspect-4/3 w-full"
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-lg font-semibold text-stone-900 group-hover:underline">
            {product.name}
          </h3>
        </Link>
        <p className="line-clamp-2 text-sm text-stone-600">{product.tagline}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <Link
            href={`/products/${product.slug}`}
            className="text-sm font-medium text-emerald-700 hover:underline"
          >
            View details →
          </Link>
          <BuyModal product={product} trigger="compact" />
        </div>
      </div>
    </div>
  );
}
