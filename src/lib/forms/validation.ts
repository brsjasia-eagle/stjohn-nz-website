export type EnquiryKind = "general" | "vocation";

export type EnquiryValues = {
  name: string;
  email: string;
  subject: string;
  location: string;
  message: string;
  website: string;
  startedAt: string;
};

export type FieldErrors = Partial<Record<keyof EnquiryValues, string>>;

export type ValidEnquiry = {
  kind: EnquiryKind;
  name: string;
  email: string;
  subject?: string;
  location?: string;
  message: string;
};

export type ValidationResult =
  | { success: true; data: ValidEnquiry }
  | { success: false; errors: FieldErrors; values: EnquiryValues; spam: boolean };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function hasControlCharacters(value: string) {
  return /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(value);
}

export function validateEnquiry(kind: EnquiryKind, formData: FormData, now = Date.now()): ValidationResult {
  const values: EnquiryValues = {
    name: text(formData, "name"),
    email: text(formData, "email").toLowerCase(),
    subject: text(formData, "subject"),
    location: text(formData, "location"),
    message: text(formData, "message"),
    website: text(formData, "website"),
    startedAt: text(formData, "startedAt"),
  };
  const errors: FieldErrors = {};

  const startedAt = Number(values.startedAt);
  const submittedTooQuickly = Number.isFinite(startedAt) && now - startedAt < 1_500;
  const spam = Boolean(values.website) || submittedTooQuickly;
  if (spam) {
    return { success: false, errors: {}, values, spam: true };
  }

  if (values.name.length < 2) errors.name = "Enter your name.";
  else if (values.name.length > 100) errors.name = "Keep your name under 100 characters.";

  if (!emailPattern.test(values.email)) errors.email = "Enter a valid email address.";
  else if (values.email.length > 254) errors.email = "Keep your email under 254 characters.";

  if (kind === "general") {
    if (values.subject.length < 2) errors.subject = "Enter a short subject.";
    else if (values.subject.length > 120) errors.subject = "Keep the subject under 120 characters.";
  }

  if (kind === "vocation") {
    if (values.location.length < 2) errors.location = "Tell us your city, region or country.";
    else if (values.location.length > 120) errors.location = "Keep the location under 120 characters.";
  }

  if (values.message.length < 10) errors.message = "Write at least 10 characters.";
  else if (values.message.length > 1_500) errors.message = "Keep your message under 1,500 characters.";

  for (const [key, value] of Object.entries(values)) {
    if (hasControlCharacters(value)) errors[key as keyof EnquiryValues] = "Remove unsupported characters.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors, values, spam: false };
  }

  return {
    success: true,
    data: {
      kind,
      name: values.name,
      email: values.email,
      message: values.message,
      ...(kind === "general" ? { subject: values.subject } : { location: values.location }),
    },
  };
}
