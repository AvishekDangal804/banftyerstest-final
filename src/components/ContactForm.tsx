"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, ReactNode, useRef, useState } from "react";
import {
  EMAIL_RE,
  PHONE_RE,
  enquiryGroups,
  PRIVACY_PATH,
  enquiryTypes,
  limits,
  states,
  type EnquiryType,
} from "@/data/enquiry";

type Status = "idle" | "submitting" | "success" | "error";
type ProductOption = { slug: string; name: string; range: string; sizes: string[] };
type Option = { value: string; label: string };
type Errors = Record<string, string>;

const inputBase =
  "w-full rounded-xl border bg-white px-4 py-3.5 text-base text-ink outline-none transition-[border-color,box-shadow] placeholder:text-stone-400 hover:border-stone-400 focus:border-banff-red focus:ring-4 focus:ring-banff-red/15 md:text-[15px]";

function inputClass(error?: string) {
  return `${inputBase} ${error ? "border-banff-red" : "border-stone-300"}`;
}

/**
 * Contact enquiry form. Reads `?product=<slug>` (from product pages) and
 * `?type=<enquiry type>` (from the partner call to action) to pre-fill
 * itself. Remounts whenever those change so the pre-fill always applies.
 */
export default function ContactForm(props: {
  products: ProductOption[];
  categories: Option[];
  contactEmail?: string | null;
}) {
  const params = useSearchParams();
  return (
    <EnquiryForm
      key={params.toString()}
      {...props}
      productParam={params.get("product")}
      typeParam={params.get("type")}
      stateParam={params.get("state")}
      sizeParam={params.get("size")}
    />
  );
}

function EnquiryForm({
  products,
  categories,
  contactEmail,
  productParam,
  typeParam,
  stateParam,
  sizeParam,
}: {
  products: ProductOption[];
  categories: Option[];
  contactEmail?: string | null;
  productParam: string | null;
  typeParam: string | null;
  stateParam: string | null;
  sizeParam: string | null;
}) {
  const initialProduct = products.find((p) => p.slug === productParam) ?? null;
  // Only a size this model is listed in can be filled in from the link.
  const initialSize = sizeParam && initialProduct?.sizes.includes(sizeParam) ? `Tyre size ${sizeParam}` : "";
  const initialType: EnquiryType = enquiryTypes.some((t) => t.value === typeParam)
    ? (typeParam as EnquiryType)
    : initialProduct
      ? "product"
      : "general";

  const [product, setProduct] = useState(initialProduct);
  const [type, setType] = useState<EnquiryType>(initialType);
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [sentName, setSentName] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  function validate(data: Record<string, string>): Errors {
    const e: Errors = {};
    if (!data.name?.trim()) e.name = "Please enter your full name.";
    if (!data.email?.trim()) e.email = "Please enter your email address.";
    else if (!EMAIL_RE.test(data.email.trim())) e.email = "Please enter a valid email address.";
    if (data.phone?.trim() && !PHONE_RE.test(data.phone.trim())) e.phone = "Please enter a valid phone number.";
    if ((data.message?.trim().length ?? 0) < limits.messageMin)
      e.message = "Please tell us a little more about your enquiry.";
    if (data.privacy !== "on") e.privacy = "Please agree to the privacy policy so we can reply.";
    return e;
  }

  function focusFirstError(e: Errors) {
    const first = Object.keys(e)[0];
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    const clientErrors = validate(data);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) {
      setFormError("Please check the highlighted fields.");
      setStatus("error");
      focusFirstError(clientErrors);
      return;
    }

    setStatus("submitting");
    setFormError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fields?: Errors;
      } | null;
      if (!response.ok || !result?.ok) {
        setErrors(result?.fields ?? {});
        setFormError(
          result?.error ??
            `Sorry, we couldn't send your enquiry. Please try again.${contactEmail ? ` You can also email us at ${contactEmail}.` : ""}`,
        );
        setStatus("error");
        if (result?.fields) focusFirstError(result.fields);
        return;
      }
      setSentName(data.name.trim().split(/\s+/)[0] ?? "");
      form.reset();
      setProduct(null);
      setStatus("success");
    } catch {
      setFormError(
        `We couldn't reach our server, so your enquiry was not sent. Please check your connection and try again.${
          contactEmail ? ` You can also email us at ${contactEmail}.` : ""
        }`,
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-2xl bg-stone-50 p-8 md:p-10">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-banff-red text-white">
          <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 className="font-display text-3xl font-extrabold uppercase leading-none text-ink">
          Thank you{sentName ? `, ${sentName}` : ""}
          <span className="text-banff-red">.</span>
        </h3>
        <p className="max-w-lg text-base leading-relaxed text-stone-600">
          Your enquiry has been sent to the BANFF team. We&apos;ll reply to the email address you gave us.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setType("general");
          }}
          className="text-[15px] font-semibold text-ink underline underline-offset-4 hover:text-banff-red"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const err = (name: string) => errors[name];

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-8">
      {/* Enquiry type */}
      <fieldset>
        <legend className="font-body text-[12px] font-medium uppercase tracking-[0.14em] text-stone-600">
          Enquiry type
        </legend>
        <div className="mt-3 flex flex-col gap-4 md:flex-row md:gap-6">
          {enquiryGroups.map((g) => (
            <div
              key={g.key}
              className={`flex flex-col gap-2 ${g.key === "trade" ? "md:border-l md:border-stone-200 md:pl-6" : "md:shrink-0"}`}
            >
              <span className={`text-[13px] font-semibold ${g.key === "trade" ? "text-banff-red" : "text-stone-600"}`}>
                {g.label}
              </span>
              <div className={`grid grid-cols-2 gap-2 sm:flex ${g.key === "trade" ? "sm:flex-wrap" : ""}`}>
                {enquiryTypes
                  .filter((t) => t.group === g.key)
                  .map((t) => (
                    <label
                      key={t.value}
                      className="cursor-pointer rounded-btn border text-center border-stone-300 bg-white px-4 py-2.5 text-[15px] font-semibold text-ink transition-colors hover:border-charcoal-900 has-[:checked]:border-charcoal-900 has-[:checked]:bg-charcoal-900 has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-banff-red has-[:focus-visible]:ring-offset-2"
                    >
                      <input
                        type="radio"
                        name="enquiryType"
                        value={t.value}
                        checked={type === t.value}
                        onChange={() => setType(t.value)}
                        className="sr-only"
                      />
                      {t.label}
                    </label>
                  ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-2.5 text-sm text-stone-600">{enquiryTypes.find((t) => t.value === type)?.hint}</p>
      </fieldset>

      {product && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-stone-200 bg-stone-50 px-4 py-3">
          <span className="text-sm text-stone-600">Enquiring about</span>
          <span className="font-display text-base font-bold text-ink">{product.name}</span>
          <input type="hidden" name="product" value={product.slug} />
          <button
            type="button"
            onClick={() => setProduct(null)}
            className="ml-auto text-sm font-semibold text-stone-600 underline underline-offset-4 hover:text-banff-red"
          >
            Remove
          </button>
        </div>
      )}

      <Group title="Your details">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full name" name="name" error={err("name")} required>
            <input
              id="name"
              name="name"
              required
              type="text"
              autoComplete="name"
              maxLength={limits.name}
              {...a11y("name", err)}
              className={inputClass(err("name"))}
            />
          </Field>
          <Field label="Business name" name="business" optional error={err("business")}>
            <input
              id="business"
              name="business"
              type="text"
              autoComplete="organization"
              maxLength={limits.business}
              {...a11y("business", err)}
              className={inputClass(err("business"))}
            />
          </Field>
          <Field label="Business email" name="email" error={err("email")} required>
            <input
              id="email"
              name="email"
              required
              type="email"
              autoComplete="email"
              maxLength={limits.email}
              {...a11y("email", err)}
              className={inputClass(err("email"))}
            />
          </Field>
          <Field label="Phone number" name="phone" optional error={err("phone")}>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={limits.phone}
              {...a11y("phone", err)}
              className={inputClass(err("phone"))}
            />
          </Field>
          <Field label="State / territory" name="state" optional error={err("state")}>
            <select
              id="state"
              name="state"
              defaultValue={states.some((s) => s.value === stateParam) ? (stateParam ?? "") : ""}
              {...a11y("state", err)}
              className={inputClass(err("state"))}
            >
              <option value="">Select</option>
              {states.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Tyre category" name="tyreCategory" optional error={err("tyreCategory")}>
            <select
              id="tyreCategory"
              name="tyreCategory"
              defaultValue={initialProduct?.range ?? ""}
              {...a11y("tyreCategory", err)}
              className={inputClass(err("tyreCategory"))}
            >
              <option value="">Select</option>
              {categories.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </Group>

      <Group title="Your enquiry">
        <div className="flex flex-col gap-5">
          <Field label="Vehicle make / model and tyre size" name="vehicle" optional error={err("vehicle")}>
            <input
              id="vehicle"
              name="vehicle"
              defaultValue={initialSize}
              type="text"
              maxLength={limits.vehicle}
              placeholder="e.g. Toyota HiLux, 265/70R16"
              {...a11y("vehicle", err)}
              className={inputClass(err("vehicle"))}
            />
          </Field>
          <Field label="Message" name="message" error={err("message")} required>
            <textarea
              id="message"
              name="message"
              required
              rows={6}
              maxLength={limits.message}
              placeholder={
                type === "product"
                  ? "Which model or size are you interested in?"
                  : type === "general"
                    ? "How can we help?"
                    : "Tell us about your business and what you're looking for."
              }
              {...a11y("message", err)}
              className={inputClass(err("message"))}
            />
          </Field>
        </div>
      </Group>

      {/* Honeypot: hidden from people, often filled by bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-2">
        <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-relaxed text-stone-600">
          <input
            type="checkbox"
            name="privacy"
            {...a11y("privacy", err)}
            className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-banff-red"
          />
          <span>
            I agree to BANFF Tyres using my details to respond to this enquiry, as set out in the{" "}
            <Link
              href={PRIVACY_PATH}
              className="font-semibold text-ink underline underline-offset-4 hover:text-banff-red"
            >
              privacy policy
            </Link>
            .
          </span>
        </label>
        {err("privacy") && (
          <p id="privacy-error" className="pl-8 text-sm font-medium text-banff-red-dark">
            {err("privacy")}
          </p>
        )}
      </div>

      {status === "error" && formError && (
        <p
          role="alert"
          className="rounded-xl border border-banff-red/25 bg-banff-red-50 px-4 py-3 text-[15px] text-banff-red-dark"
        >
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-btn bg-banff-red px-9 font-body text-base font-semibold text-white transition-colors hover:bg-banff-red-dark disabled:cursor-wait disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}

function a11y(name: string, err: (n: string) => string | undefined) {
  const e = err(name);
  return {
    "aria-invalid": e ? true : undefined,
    "aria-describedby": e ? `${name}-error` : undefined,
  };
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-5">
      <h3 className="flex items-center gap-3 font-body text-[12px] font-medium uppercase tracking-[0.14em] text-stone-600">
        {title}
        <span aria-hidden className="h-px flex-1 bg-stone-200" />
      </h3>
      {children}
    </div>
  );
}

function Field({
  label,
  name,
  required,
  optional,
  error,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-semibold text-ink">
        {label}
        {required && (
          <span aria-hidden className="text-banff-red">
            {" "}
            *
          </span>
        )}
        {optional && <span className="font-normal text-stone-600"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="text-sm font-medium text-banff-red-dark">
          {error}
        </p>
      )}
    </div>
  );
}
