/*
 * Contact form rules, shared by the browser and the server action. No zod
 * here on purpose: importing it would add ~30 KB of JS to /contact.
 */

import { INQUIRY_GROUPS } from "@/config/services";

export { INQUIRY_GROUPS };

/** Every service, plus a package and "Something else". Grouped on the form by INQUIRY_GROUPS. */
export const INQUIRY_TYPES: readonly string[] = INQUIRY_GROUPS.flatMap((g) => g.options);

export const BUDGETS = ["Under ₹10,000", "₹10,000 – ₹25,000", "₹25,000 – ₹50,000", "₹50,000 – ₹1,00,000", "Above ₹1,00,000", "Not sure yet"] as const;

export const INQUIRY_FIELDS = ["name", "email", "phone", "projectType", "budget", "deadline", "message", "reference"] as const;
export type InquiryField = (typeof INQUIRY_FIELDS)[number];
export type InquiryValues = Record<InquiryField, string>;
export type InquiryErrors = Partial<Record<InquiryField, string>>;

/** Needed to reply: everything else on the form is optional. */
export const REQUIRED_FIELDS: readonly InquiryField[] = ["name", "phone", "projectType"];

/** Today in India, as YYYY-MM-DD (what a date input uses). */
export const todayInIndia = () => new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);

export function readInquiry(form: FormData): InquiryValues {
  const v = Object.fromEntries(INQUIRY_FIELDS.map((k) => [k, String(form.get(k) ?? "").trim()])) as InquiryValues;
  // "instagram.com/yourbrand" is what people type: add the https:// for them.
  if (v.reference && !/^[a-z][a-z0-9+.-]*:/i.test(v.reference)) v.reference = `https://${v.reference.replace(/^\/+/, "")}`;
  return v;
}

/** An Indian mobile (10 digits starting 6–9, optional +91 / 0), or any international number with a + and 8–15 digits. */
export function isPhone(value: string) {
  const digits = value.replace(/[\s().-]/g, "");
  return /^(?:\+?91|0)?[6-9]\d{9}$/.test(digits) || /^\+\d{8,15}$/.test(digits);
}

function isWebLink(value: string) {
  try {
    const url = new URL(value);
    return (url.protocol === "https:" || url.protocol === "http:") && url.hostname.includes(".");
  } catch {
    return false;
  }
}

function isRealDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

/**
 * Required: name, phone (or WhatsApp) and service. Email, message, budget,
 * deadline and reference link are optional, and only checked when filled in.
 */
export function validateInquiry(v: InquiryValues): InquiryErrors {
  const e: InquiryErrors = {};

  if (v.name.length < 2) e.name = "Please enter your name.";
  else if (v.name.length > 100) e.name = "Please keep your name under 100 characters.";

  if (!v.phone) e.phone = "Please enter your phone or WhatsApp number.";
  else if (v.phone.length > 20 || !isPhone(v.phone)) e.phone = "Enter a 10-digit mobile number (e.g. 98200 12345), or add your country code (e.g. +44…).";

  if (!(INQUIRY_TYPES as readonly string[]).includes(v.projectType)) e.projectType = "Please choose a service.";

  if (v.email && (v.email.length > 200 || !/^[A-Za-z0-9._%+'-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(v.email))) {
    e.email = "Please enter a valid email address, or leave it empty.";
  }
  if (v.message.length > 4000) e.message = "Please keep the message under 4,000 characters.";
  if (v.budget && !(BUDGETS as readonly string[]).includes(v.budget)) e.budget = "Please choose a budget range.";

  if (v.deadline) {
    if (!isRealDate(v.deadline)) e.deadline = "Please enter a valid date.";
    else if (v.deadline < todayInIndia()) e.deadline = "Please choose today or a later date.";
  }

  if (v.reference && (v.reference.length > 500 || !isWebLink(v.reference))) e.reference = "Please enter a website or Instagram link, e.g. instagram.com/yourbrand";

  return e;
}
