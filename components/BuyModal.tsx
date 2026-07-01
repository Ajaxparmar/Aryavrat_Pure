"use client";

import { useState, type SubmitEvent } from "react";
import { createPortal } from "react-dom";
import type { Product } from "@/lib/products";

export default function BuyModal({
  product,
  trigger = "default",
}: {
  product: Product;
  trigger?: "default" | "compact";
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [showCongrats, setShowCongrats] = useState(false);
  const [packSize, setPackSize] = useState(product.packSizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");

  function resetForm() {
    setPackSize(product.packSizes[0]);
    setQuantity(1);
    setName("");
    setEmail("");
    setPhone("");
    setAddress("");
    setStatus("idle");
  }

  function openModal() {
    resetForm();
    setIsOpen(true);
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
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

      setIsOpen(false);
      setShowCongrats(true);
    } catch {
      setStatus("error");
    }
  }

  const triggerClass =
    trigger === "compact"
      ? "rounded-full bg-emerald-700 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-800"
      : "inline-block rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800";

  return (
    <>
      <button type="button" onClick={openModal} className={triggerClass}>
        Buy Now
      </button>

      {isOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={() => setIsOpen(false)}
          >
            <div
              className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-bold text-stone-900">
                  Buy {product.name}
                </h2>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close"
                  className="text-xl leading-none text-stone-400 hover:text-stone-700"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-4 grid gap-4 sm:grid-cols-2">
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

                {status === "error" && (
                  <p className="text-sm text-red-600 sm:col-span-2">
                    Something went wrong. Please try again.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="mt-1 w-full rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:opacity-60 sm:col-span-2"
                >
                  {status === "submitting" ? "Placing order..." : "Place order"}
                </button>
              </form>
            </div>
          </div>,
          document.body,
        )}

      {showCongrats &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={() => setShowCongrats(false)}
          >
            <div
              className="w-full max-w-sm rounded-2xl bg-white p-8 text-center shadow-xl"
              onClick={(event) => event.stopPropagation()}
            >
              <p className="text-5xl" aria-hidden>
                🎉
              </p>
              <h2 className="mt-4 font-serif text-2xl font-bold text-stone-900">
                Congratulations!
              </h2>
              <p className="mt-2 text-stone-600">
                {`Your order for ${product.name} has been placed. We'll reach out shortly to confirm delivery.`}
              </p>
              <button
                type="button"
                onClick={() => setShowCongrats(false)}
                className="mt-6 w-full rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                Done
              </button>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
