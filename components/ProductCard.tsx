import Link from "next/link";
import type { Product } from "@/lib/products";
import ProductPlaceholder from "@/components/ProductPlaceholder";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/products/${product.slug}`}>
        <ProductPlaceholder
          hindiName={product.hindiName}
          name={product.name}
          colorFrom={product.colorFrom}
          colorTo={product.colorTo}
          className="aspect-4/3 w-full"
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
          <Link
            href={`/products/${product.slug}#buy`}
            className="rounded-full bg-emerald-700 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-800"
          >
            Buy Now
          </Link>
        </div>
      </div>
    </div>
  );
}
