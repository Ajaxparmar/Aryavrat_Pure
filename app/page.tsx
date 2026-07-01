import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <>
      <section className="bg-linear-to-b from-emerald-900 to-emerald-800 px-6 py-20 text-center text-white">
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-200">
          The Legacy of Rajasthan
        </p>
        <h1 className="mx-auto mt-4 max-w-2xl font-serif text-4xl font-bold sm:text-5xl">
          आर्यावर्त · Aryavrat Pure
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-emerald-100">
          Traditionally made mustard oil, ghee, flour, honey, jaggery, and spices — sourced
          directly from the fields, forests, and farms of Rajasthan.
        </p>
      </section>

      <section id="products" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-center font-serif text-3xl font-bold text-stone-900">
          Our Products
        </h2>
        <p className="mx-auto mt-2 max-w-md text-center text-stone-600">
          Eight traditional staples, made the way they always have been.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
