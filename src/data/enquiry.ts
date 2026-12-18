/**
 * Options for the Contact page enquiry form. Shared by the form and the
 * /api/contact route so both always accept exactly the same values.
 */

export const enquiryTypes = [
  { value: "general", label: "General enquiry", hint: "Anything else about BANFF Tyres." },
  { value: "product", label: "Product enquiry", hint: "A BANFF model, its sizes or specifications." },
  { value: "wholesale", label: "Wholesale partnership", hint: "Stocking BANFF tyres in your store or workshop." },
  { value: "distribution", label: "Distribution enquiry", hint: "Distributing the BANFF range in your region." },
  { value: "fleet", label: "Fleet enquiry", hint: "BANFF tyres for a vehicle fleet." },
] as const;

export type EnquiryType = (typeof enquiryTypes)[number]["value"];

export const states = [
  { value: "ACT", label: "Australian Capital Territory" },
  { value: "NSW", label: "New South Wales" },
  { value: "NT", label: "Northern Territory" },
  { value: "QLD", label: "Queensland" },
  { value: "SA", label: "South Australia" },
  { value: "TAS", label: "Tasmania" },
  { value: "VIC", label: "Victoria" },
  { value: "WA", label: "Western Australia" },
  { value: "outside-au", label: "Outside Australia" },
] as const;

/** Extra tyre-category choices beside the tyre ranges themselves. */
export const extraTyreCategories = [
  { value: "multiple", label: "More than one range" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const PRIVACY_PATH = "/privacy";

export const limits = {
  name: 120,
  business: 160,
  email: 254,
  phone: 30,
  vehicle: 200,
  message: 5000,
  messageMin: 10,
} as const;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Digits, spaces, +, brackets and dashes; at least 8 digits when given. */
export const PHONE_RE = /^\+?[\d\s()-]{8,30}$/;
