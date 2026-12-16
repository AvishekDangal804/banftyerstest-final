"use client";

import { useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

type ProductOption = { slug: string; name: string };

const inputClass =
  "w-full rounded-xl border border-stone-300 bg-white px-4 py-3.5 text-base text-ink outline-none transition-[border-color,box-shadow] placeholder:text-stone-400 hover:border-stone-400 focus:border-charcoal-900 focus:ring-4 focus:ring-stone-200 md:text-[15px]";

export default function ContactForm({ products = [] }: { products?: ProductOption[] }) {
  const searchParams = useSearchParams();
  const requested = searchParams.get("product") ?? "";
  const initialProduct = products.some((p) => p.slug === requested) ? requested : "";

  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("submitting");
    setError(null);

    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Request failed");
      }
      form.reset();
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error && err.message !== "Request failed" ? err.message : null);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col gap-3 rounded-2xl border border-banff-green/30 bg-banff-green/5 p-8">
        <span className="font-display text-2xl font-bold text-ink">Thank you — your enquiry has been sent.</span>
        <p className="text-sm text-stone-600">We&apos;ll be in touch shortly.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-2 w-fit text-sm font-semibold text-ink underline underline-offset-4 hover:text-banff-red"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" type="text" autoComplete="name" required />
        <Field label="Email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" optional />
        {products.length > 0 && (
          <div className="flex flex-col gap-2">
            <label htmlFor="product" className="text-sm font-semibold text-ink">
              Product of interest <span className="font-normal text-stone-500">(optional)</span>
            </label>
            <select id="product" name="product" defaultValue={initialProduct} className={inputClass} key={initialProduct}>
              <option value="">General enquiry</option>
              {products.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-semibold text-ink">
          Message
        </label>
        <textarea id="message" name="message" required rows={6} maxLength={5000} className={inputClass} />
      </div>

      {/* Honeypot: hidden from people, often filled by bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-xl bg-banff-red-50 px-4 py-3 text-sm text-banff-red-dark">
          {error ?? "Something went wrong sending your message. Please try again."}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-2 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-banff-red px-9 text-base font-semibold text-white shadow-[0_10px_24px_-12px_rgba(215,25,32,0.7)] transition-colors hover:bg-banff-red-dark disabled:opacity-60 sm:w-fit"
      >
        {status === "submitting" ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  required,
  optional,
  autoComplete,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
  optional?: boolean;
  autoComplete?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-semibold text-ink">
        {label} {optional && <span className="font-normal text-stone-500">(optional)</span>}
      </label>
      <input id={name} name={name} type={type} required={required} autoComplete={autoComplete} className={inputClass} />
    </div>
  );
}
