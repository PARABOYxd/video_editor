"use client";

import { useActionState, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { submitInquiry, type InquiryState } from "@/app/actions/inquiry";
import { Plus } from "lucide-react";
import { BUDGETS, INQUIRY_FIELDS, INQUIRY_GROUPS, INQUIRY_TYPES, REQUIRED_FIELDS, readInquiry, todayInIndia, validateInquiry, type InquiryErrors, type InquiryField } from "@/lib/inquiry";
import { useFormAction } from "../useFormAction";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

const initial: InquiryState = { status: "idle" };
const noSubscribe = () => () => {};

/**
 * Three required fields (name, phone, service); email and message optional;
 * budget, deadline and a link behind "Add more details".
 * Checked in the browser with the same rules as the server action. Errors sit
 * next to their field, clear as you fix them, and what you typed is kept.
 */
export default function ContactForm({ defaultType = "" }: { defaultType?: string }) {
  const [state, action, pending] = useActionState(submitInquiry, initial);
  // null: show whatever the server said.
  const [local, setLocal] = useState<InquiryErrors | null>(null);
  const send = useFormAction(action);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLHeadingElement>(null);
  const more = useRef<HTMLDetailsElement>(null);
  // Only after hydration: a statically cached "today" would go stale.
  const today = useSyncExternalStore(noSubscribe, todayInIndia, () => "");

  const v: Partial<Record<InquiryField, string>> = state.values ?? {};
  const err: InquiryErrors = local ?? state.errors ?? {};
  const type = v.projectType || ((INQUIRY_TYPES as readonly string[]).includes(defaultType) ? defaultType : "");

  const focusFirst = (errors: InquiryErrors) => {
    const name = INQUIRY_FIELDS.find((field) => errors[field]);
    // An error in a hidden field: open "Add more details" first.
    if (name && more.current?.querySelector(`[name="${name}"]`)) more.current.open = true;
    if (name) form.current?.querySelector<HTMLElement>(`[name="${name}"]`)?.focus();
  };

  useEffect(() => {
    if (state.status === "success") done.current?.focus();
    else if (state.errors) focusFirst(state.errors);
  }, [state]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pending) return;
    const errors = validateInquiry(readInquiry(new FormData(e.currentTarget)));
    if (Object.keys(errors).length) {
      setLocal(errors);
      focusFirst(errors);
      return;
    }
    setLocal(null);
    send(e);
  };

  const onChange = (e: React.FormEvent<HTMLFormElement>) => {
    const name = (e.target as HTMLInputElement).name as InquiryField;
    if (!err[name]) return;
    const fresh = validateInquiry(readInquiry(new FormData(e.currentTarget)));
    setLocal({ ...err, [name]: fresh[name] });
  };

  if (state.status === "success") {
    return (
      <Card role="status" variant="strong" padding="lg">
        <p className="t-meta text-accent-hover">Enquiry sent</p>
        <h2 ref={done} tabIndex={-1} className="t-h2 mt-4 outline-none">
          Thank you.
        </h2>
        <p className="mt-4 max-w-md text-body text-secondary">{state.message}</p>
      </Card>
    );
  }

  const field = (name: InquiryField) => ({
    id: `f-${name}`,
    name,
    required: REQUIRED_FIELDS.includes(name),
    "aria-invalid": err[name] ? true : undefined,
    "aria-describedby": err[name] ? `e-${name}` : undefined,
  });
  const error = (name: InquiryField) =>
    err[name] ? (
      <p id={`e-${name}`} role="alert" className="field-error">
        {err[name]}
      </p>
    ) : null;
  const optional = <span className="font-normal text-secondary">(optional)</span>;

  return (
    <form ref={form} onSubmit={onSubmit} onChange={onChange} noValidate data-hide-fab className="grid gap-5 rounded-lg bg-surface p-5 ring-1 ring-line sm:grid-cols-2 sm:gap-6 md:p-8">
      {/* Honeypot: hidden from people, tempting to bots. Not named like anything autofill knows. */}
      <div aria-hidden className="sr-only">
        <label htmlFor="f-extra">Leave this field empty</label>
        <input id="f-extra" name="contact_extra" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="f-name" className="field-label">Your name</label>
        <input {...field("name")} className="field-input" autoComplete="name" maxLength={100} defaultValue={v.name} />
        {error("name")}
      </div>
      <div>
        <label htmlFor="f-phone" className="field-label">Phone / WhatsApp</label>
        <input {...field("phone")} type="tel" inputMode="tel" className="field-input" autoComplete="tel" maxLength={20} placeholder="98200 12345" defaultValue={v.phone} />
        {error("phone")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-projectType" className="field-label">Service you need</label>
        <select key={type} {...field("projectType")} className="field-input" defaultValue={type}>
          <option value="" disabled>Choose one</option>
          {INQUIRY_GROUPS.map((g) => (
            <optgroup key={g.label} label={g.label}>
              {g.options.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </optgroup>
          ))}
        </select>
        {error("projectType")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-email" className="field-label">Email {optional}</label>
        <input {...field("email")} type="email" inputMode="email" className="field-input" autoComplete="email" maxLength={200} defaultValue={v.email} />
        {error("email")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-message" className="field-label">Message {optional}</label>
        <textarea
          {...field("message")}
          rows={4}
          maxLength={4000}
          className="field-input resize-y"
          placeholder="What does your business do, and what do you need help with?"
          defaultValue={v.message}
        />
        {error("message")}
      </div>

      <details ref={more} className="group/more sm:col-span-2" open={Boolean(v.budget || v.deadline || v.reference) || undefined}>
        <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 text-body-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
          <Plus aria-hidden className="h-4 w-4 transition-transform duration-base group-open/more:rotate-45" />
          Add more details {optional}
        </summary>
        <div className="mt-3 grid gap-5 sm:grid-cols-2 sm:gap-6">
          <div>
            <label htmlFor="f-budget" className="field-label">Budget range {optional}</label>
            <select {...field("budget")} className="field-input" defaultValue={v.budget ?? ""}>
              <option value="">Not sure / skip</option>
              {BUDGETS.filter((b) => b !== "Not sure yet").map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
            {error("budget")}
          </div>
          <div className="min-w-0">
            <label htmlFor="f-deadline" className="field-label">Deadline {optional}</label>
            <input {...field("deadline")} type="date" min={today || undefined} className="field-input min-w-0 appearance-none" defaultValue={v.deadline} />
            {error("deadline")}
          </div>
          <div className="min-w-0 sm:col-span-2">
            <label htmlFor="f-reference" className="field-label">Your website or Instagram {optional}</label>
            <input
              {...field("reference")}
              type="text"
              inputMode="url"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={500}
              placeholder="instagram.com/yourbrand"
              className="field-input"
              defaultValue={v.reference}
            />
            {error("reference")}
          </div>
        </div>
      </details>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:col-span-2">
        <Button type="submit" variant="accent" size="lg" arrow loading={pending} loadingText="Sending…" className="w-full sm:w-auto">
          Send enquiry
        </Button>
        {!pending && state.status === "error" && state.message && !local && (
          <p role="alert" data-form-error className="text-small text-danger">
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
