"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { submitInquiry, type InquiryState } from "@/app/actions/inquiry";
import { INQUIRY_GROUPS, REQUIRED_FIELDS, readInquiry, validateInquiry, type InquiryErrors, type InquiryField } from "@/lib/inquiry";
import { useFormAction } from "../useFormAction";
import Button from "@/components/ui/Button";

const initial: InquiryState = { status: "idle" };
const FIELDS: InquiryField[] = ["name", "phone", "projectType", "message"];

/**
 * The short form on the home page: name, phone, service and a line about the
 * job. Posts to the same server action as /contact, as a "quick" inquiry
 * (phone instead of email, no budget).
 */
export default function QuickEnquiry() {
  const [state, action, pending] = useActionState(submitInquiry, initial);
  const [local, setLocal] = useState<InquiryErrors | null>(null);
  const send = useFormAction(action);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLParagraphElement>(null);

  const v: Partial<Record<InquiryField, string>> = state.values ?? {};
  const err: InquiryErrors = local ?? state.errors ?? {};

  const focusFirst = (errors: InquiryErrors) => {
    const name = FIELDS.find((f) => errors[f]);
    if (name) form.current?.querySelector<HTMLElement>(`[name="${name}"]`)?.focus();
  };

  useEffect(() => {
    if (state.status === "success") done.current?.focus();
    else if (state.errors) focusFirst(state.errors);
  }, [state]);

  const check = (fd: FormData) => validateInquiry(readInquiry(fd));

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pending) return;
    const errors = check(new FormData(e.currentTarget));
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
    setLocal({ ...err, [name]: check(new FormData(e.currentTarget))[name] });
  };

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-md bg-surface p-6 md:p-8">
        <p ref={done} tabIndex={-1} className="t-h3 outline-none">
          Thank you.
        </p>
        <p className="mt-3 text-body text-secondary">{state.message}</p>
      </div>
    );
  }

  const field = (name: InquiryField) => ({
    id: `q-${name}`,
    name,
    required: REQUIRED_FIELDS.includes(name),
    "aria-invalid": err[name] ? true : undefined,
    "aria-describedby": err[name] ? `qe-${name}` : undefined,
  });
  const error = (name: InquiryField) =>
    err[name] ? (
      <p id={`qe-${name}`} role="alert" className="field-error">
        {err[name]}
      </p>
    ) : null;

  return (
    <form ref={form} onSubmit={onSubmit} onChange={onChange} noValidate data-hide-fab className="grid gap-5 rounded-lg bg-surface p-5 ring-1 ring-line sm:grid-cols-2 md:p-8">
      <div aria-hidden className="sr-only">
        <label htmlFor="q-extra">Leave this field empty</label>
        <input id="q-extra" name="contact_extra" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="q-name" className="field-label">Your name</label>
        <input {...field("name")} className="field-input" autoComplete="name" maxLength={100} defaultValue={v.name} />
        {error("name")}
      </div>
      <div>
        <label htmlFor="q-phone" className="field-label">Phone / WhatsApp</label>
        <input {...field("phone")} type="tel" inputMode="tel" className="field-input" autoComplete="tel" maxLength={20} placeholder="98200 12345" defaultValue={v.phone} />
        {error("phone")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="q-projectType" className="field-label">What do you need?</label>
        <select {...field("projectType")} className="field-input" defaultValue={v.projectType ?? ""}>
          <option value="" disabled>
            Choose a service
          </option>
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
        <label htmlFor="q-message" className="field-label">
          Message <span className="font-normal text-secondary">(optional)</span>
        </label>
        <textarea
          {...field("message")}
          rows={3}
          maxLength={4000}
          className="field-input resize-y"
          placeholder="e.g. I run a clinic in Aundh and need a website and Google ads."
          defaultValue={v.message}
        />
        {error("message")}
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
        <Button type="submit" variant="accent" size="lg" arrow loading={pending} loadingText="Sending…" className="w-full sm:w-auto">
          Send enquiry
        </Button>
        {!pending && state.status === "error" && state.message && !local && (
          <p role="alert" className="text-small text-danger">
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
