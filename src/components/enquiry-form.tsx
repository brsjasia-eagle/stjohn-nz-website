"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { submitGeneral, submitVocation, type FormState } from "@/app/actions";
import { vocationContact, type FormDeliveryMode } from "@/config/site";
import type { EnquiryKind } from "@/lib/forms/validation";

const initialFormState: FormState = { status: "idle", message: "", errors: {} };

function SubmitButton({ mode }: { mode: FormDeliveryMode }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending || mode === "disabled"}>
      {pending ? "Sending…" : mode === "test" ? "Test this form" : mode === "disabled" ? "Sending unavailable" : "Send message"}
    </button>
  );
}

export function EnquiryForm({ kind, mode }: { kind: EnquiryKind; mode: FormDeliveryMode }) {
  const action = kind === "general" ? submitGeneral : submitVocation;
  const [state, formAction] = useActionState(action, initialFormState);
  const [startedAt] = useState(() => Date.now().toString());
  const id = `${kind}-form`;
  const deliveryCopy = mode === "live"
    ? `Your message will be sent to ${vocationContact.name} through the Community’s email system only so the Community can respond to your enquiry.`
    : mode === "test"
      ? `In production, your message is intended to be sent to ${vocationContact.name} through the Community’s email system only so the Community can respond. In this Preview, the form validates entries but sends no email.`
      : "Email delivery is unavailable in this review build, so no message can be sent.";

  return (
    <div className="form-shell">
      {mode !== "live" ? (
        <div className="form-status" data-status="test">
          <strong>Review mode.</strong> {mode === "test" ? "Submissions are validated but no email is sent." : "Email delivery is not configured, so sending is disabled."}
        </div>
      ) : null}
      {state.status !== "idle" ? (
        <div className="form-status" data-status={state.status} role={state.status === "error" ? "alert" : "status"} tabIndex={-1}>
          {state.message}
        </div>
      ) : null}
      <form action={formAction} aria-describedby={`${id}-privacy`}>
        <input type="hidden" name="startedAt" value={startedAt} />
        <div className="honeypot" aria-hidden="true">
          <label htmlFor={`${id}-website`}>Website</label>
          <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="field-grid">
          <Field id={`${id}-name`} name="name" label="Name" autoComplete="name" error={state.errors.name} defaultValue={state.values?.name} />
          <Field id={`${id}-email`} name="email" label="Email" type="email" autoComplete="email" error={state.errors.email} defaultValue={state.values?.email} />
          {kind === "general" ? (
            <Field id={`${id}-subject`} name="subject" label="Subject" error={state.errors.subject} defaultValue={state.values?.subject} full />
          ) : (
            <Field id={`${id}-location`} name="location" label="Location" autoComplete="address-level2" error={state.errors.location} defaultValue={state.values?.location} full />
          )}
          <Field id={`${id}-message`} name="message" label="Short message" error={state.errors.message} defaultValue={state.values?.message} textarea full />
        </div>
        <div id={`${id}-privacy`} className="privacy-note">
          <p>{deliveryCopy} The website does not intentionally store form submissions in a database.</p>
          <p>Do not use this form to report abuse or a safeguarding concern. Use the <Link href="/safeguarding">Safeguarding and Reporting page</Link>.</p>
        </div>
        <SubmitButton mode={mode} />
      </form>
    </div>
  );
}

function Field({
  id,
  name,
  label,
  type = "text",
  autoComplete,
  error,
  defaultValue,
  textarea = false,
  full = false,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  error?: string;
  defaultValue?: string;
  textarea?: boolean;
  full?: boolean;
}) {
  const describedBy = error ? `${id}-error` : undefined;
  return (
    <div className={full ? "form-field full" : "form-field"}>
      <label htmlFor={id}>{label}</label>
      {textarea ? (
        <textarea id={id} name={name} required minLength={10} maxLength={1500} aria-invalid={Boolean(error)} aria-describedby={describedBy} defaultValue={defaultValue} />
      ) : (
        <input id={id} name={name} type={type} required maxLength={type === "email" ? 254 : 120} autoComplete={autoComplete} aria-invalid={Boolean(error)} aria-describedby={describedBy} defaultValue={defaultValue} />
      )}
      {error ? <p className="field-error" id={`${id}-error`}>{error}</p> : null}
    </div>
  );
}
