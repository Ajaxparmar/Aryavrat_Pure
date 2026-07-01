import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Aryavrat Pure",
  description:
    "Every Aryavrat Pure product is sourced directly from Rajasthani farmers, processed without chemicals or preservatives, and packaged to lock in freshness at origin.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-linear-to-b from-emerald-900 to-emerald-800 px-6 py-20 text-center text-white">
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-200">About Us</p>
        <h1 className="mx-auto mt-4 max-w-2xl font-serif text-4xl font-bold sm:text-5xl">
          आर्यावर्त · Aryavrat Pure
        </h1>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16">
        <blockquote className="rounded-2xl border border-amber-200 bg-amber-50 p-6 font-serif text-lg leading-relaxed text-stone-800">
          Every Aryavrat Pure product is sourced directly from Rajasthani farmers, processed
          without chemicals or preservatives, and packaged to lock in freshness at origin.
        </blockquote>

        <div className="mt-10 leading-relaxed text-stone-700">
          <p>
            In the heart of Rajasthan, where the sun is fierce and the soil is ancient, our
            farmers have been growing the same crops for generations. At Aryavrat Pure, we do not
            change what has always worked. We cold-press, stone-grind, slow-cook, and sun-dry —
            the same way it has been done for centuries. No shortcuts. No chemicals. Just the
            pure taste of a land that knows how to grow.
          </p>
        </div>
      </section>
    </>
  );
}
