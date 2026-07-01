"use client";

import { useState, type FormEvent } from "react";
import type { Product } from "@/lib/products";

export default function BuyForm({ product }: { product: Product }) {
  const [packSize, setPackSize] = useState(product.packSizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productSlug: product.slug,
          packSize,
          quantity,
          name,
          email,
          phone,
          address,
        }),
      });

      if (!res.ok) throw new Error("Order failed");

      setStatus("success");
      setName("");
      setEmail("");
      setPhone("");
      setAddress("");
      setQuantity(1);
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div id="buy" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-800">
        <p className="font-semibold">Order received!</p>
        <p className="mt-1 text-sm">We&apos;ll reach out to confirm your order for {product.name}.</p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-4 text-sm font-medium text-emerald-700 hover:underline"
        >
          Place another order
        </button>
      </div>
    );
  }

  return (
    <form
      id="buy"
      onSubmit={handleSubmit}
      className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm"
    >
      <h2 className="font-serif text-xl font-bold text-stone-900">Buy {product.name}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm text-stone-700">
          Pack size
          <select
            value={packSize}
            onChange={(e) => setPackSize(e.target.value)}
            className="rounded-lg border border-stone-300 px-3 py-2"
          >
            {product.packSizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm text-stone-700">
          Quantity
          <input
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="rounded-lg border border-stone-300 px-3 py-2"
            required
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-stone-700 sm:col-span-2">
          Full name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-lg border border-stone-300 px-3 py-2"
            required
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-stone-700">
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-lg border border-stone-300 px-3 py-2"
            required
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-stone-700">
          Phone
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="rounded-lg border border-stone-300 px-3 py-2"
            required
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-stone-700 sm:col-span-2">
          Delivery address
          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            rows={3}
            className="rounded-lg border border-stone-300 px-3 py-2"
            required
          />
        </label>
      </div>

      {status === "error" && (
        <p className="mt-3 text-sm text-red-600">Something went wrong. Please try again.</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-5 w-full rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:opacity-60"
      >
        {status === "submitting" ? "Placing order..." : "Place order"}
      </button>
    </form>
  );
}
