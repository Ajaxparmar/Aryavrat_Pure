import Image from "next/image";
import type { Product } from "@/lib/products";
import ProductPlaceholder from "@/components/ProductPlaceholder";

export default function ProductImage({
  product,
  className = "",
  sizes,
}: {
  product: Product;
  className?: string;
  sizes?: string;
}) {
  if (!product.image) {
    return (
      <ProductPlaceholder
        hindiName={product.hindiName}
        name={product.name}
        colorFrom={product.colorFrom}
        colorTo={product.colorTo}
        className={className}
      />
    );
  }

  return (
    <div className={`relative overflow-hidden bg-white ${className}`}>
      <Image
        src={product.image}
        alt={product.name}
        fill
        sizes={sizes}
        className="object-contain p-4"
      />
    </div>
  );
}
