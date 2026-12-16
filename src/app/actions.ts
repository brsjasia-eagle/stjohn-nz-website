"use server";

import { deliverEnquiry } from "@/lib/forms/transport";
import { validateEnquiry, type EnquiryKind, type EnquiryValues, type FieldErrors } from "@/lib/forms/validation";

export type FormState = {
  status: "idle" | "error" | "disabled" | "test" | "success";
  message: string;
  errors: FieldErrors;
  values?: Partial<EnquiryValues>;
};

async function handleEnquiry(kind: EnquiryKind, _previous: FormState, formData: FormData): Promise<FormState> {
  const result = validateEnquiry(kind, formData);
  if (!result.success) {
    if (result.spam) {
      return { status: "error", message: "This message could not be accepted. Please try again.", errors: {} };
    }
    const safeValues = {
      name: result.values.name,
      email: result.values.email,
      subject: result.values.subject,
      location: result.values.location,
      message: result.values.message,
    };
    return {
      status: "error",
      message: "Check the highlighted fields and try again.",
      errors: result.errors,
      values: safeValues,
    };
  }

  try {
    const delivery = await deliverEnquiry(result.data);
    if (!delivery.delivered) {
      if (delivery.reason === "disabled") {
        return { status: "disabled", message: "Sending is not configured in this review build. No message was sent.", errors: {} };
      }
      return { status: "test", message: "The form passed validation in test mode. No email was sent.", errors: {} };
    }
    return {
      status: "success",
      message: delivery.acknowledgementSent
        ? "Your message was delivered. An acknowledgement has been sent to your email."
        : "Your message was delivered. We could not send an acknowledgement, but your enquiry was received.",
      errors: {},
    };
  } catch {
    return {
      status: "error",
      message: "Your message could not be delivered. Nothing has been reported as sent. Please try again later.",
      errors: {},
    };
  }
}

export async function submitGeneral(previous: FormState, formData: FormData) {
  return handleEnquiry("general", previous, formData);
}

export async function submitVocation(previous: FormState, formData: FormData) {
  return handleEnquiry("vocation", previous, formData);
}
