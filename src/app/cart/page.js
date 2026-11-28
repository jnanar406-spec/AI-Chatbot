"use client";

import Link from "next/link";
import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";

export default function CartPage() {
  const { cart, updateCartQuantity, removeFromCart, clearCart } = useContext(UserContext);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <main className="min-h-screen bg-slate-100 px-5 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-extrabold text-slate-900">Your Cart</h1>
          <Link href="/" className="font-semibold text-indigo-700 hover:text-indigo-900">
            Continue shopping
          </Link>
        </header>

        {orderPlaced ? (
          <section className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">Demo order complete</h2>
            <p className="mt-2 text-slate-600">No payment was processed.</p>
            <Link
              href="/"
              className="mt-6 inline-flex rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
            >
              Continue shopping
            </Link>
          </section>
        ) : cart.length === 0 ? (
          <section className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">Your cart is empty</h2>
            <p className="mt-2 text-slate-600">Add something you like and it will appear here.</p>
            <Link
              href="/"
              className="mt-6 inline-flex rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
            >
              Browse products
            </Link>
          </section>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
            <section aria-label="Cart items" className="space-y-4">
              {cart.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                >
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-28 w-full rounded-lg bg-slate-50 object-contain p-2 sm:w-32"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wide text-indigo-600">
                      {item.category}
                    </p>
                    <h2 className="mt-1 text-lg font-bold text-slate-900">{item.title}</h2>
                    <p className="mt-1 font-semibold text-slate-700">${item.price.toFixed(2)} each</p>
                  </div>
                  <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">
                    <div className="flex items-center rounded-lg border border-slate-300">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        aria-label={`Decrease ${item.title} quantity`}
                        className="px-3 py-2 text-lg hover:bg-slate-100"
                      >
                        -
                      </button>
                      <span className="min-w-10 text-center" aria-live="polite">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        aria-label={`Increase ${item.title} quantity`}
                        className="px-3 py-2 text-lg hover:bg-slate-100"
                      >
                        +
                      </button>
                    </div>
                    <p className="font-bold text-slate-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="text-sm font-medium text-red-700 hover:text-red-900"
                    >
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </section>

            <aside className="h-fit rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900">Order summary</h2>
              <div className="mt-5 flex justify-between border-b border-slate-200 pb-4 text-slate-600">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900">${subtotal.toFixed(2)}</span>
              </div>
              <p className="mt-4 text-sm text-slate-500">Shipping and taxes calculated at checkout.</p>
              <button
                type="button"
                onClick={() => {
                  clearCart();
                  setOrderPlaced(true);
                }}
                className="mt-6 w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white transition-colors hover:bg-indigo-700"
              >
                Complete demo order
              </button>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}