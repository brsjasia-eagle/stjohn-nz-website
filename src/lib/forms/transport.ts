import "server-only";
import nodemailer from "nodemailer";
import { getFormDeliveryMode } from "@/config/site";
import type { ValidEnquiry } from "./validation";

export type DeliveryResult = { delivered: true; acknowledgementSent: boolean } | { delivered: false; reason: "disabled" | "test" };

function required(name: string) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Missing required live form configuration: ${name}`);
  return value;
}

export async function deliverEnquiry(enquiry: ValidEnquiry): Promise<DeliveryResult> {
  const mode = getFormDeliveryMode();
  if (mode === "disabled") return { delivered: false, reason: "disabled" };
  if (mode === "test") return { delivered: false, reason: "test" };

  const destination = required(enquiry.kind === "general" ? "GENERAL_FORM_TO_EMAIL" : "VOCATION_FORM_TO_EMAIL");
  const from = required("FORM_FROM_EMAIL");
  const host = required("SMTP_HOST");
  const port = Number(required("SMTP_PORT"));
  if (!Number.isInteger(port) || port < 1) throw new Error("SMTP_PORT must be a valid port number");

  const transport = nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === "true",
    auth: process.env.SMTP_USER
      ? { user: required("SMTP_USER"), pass: required("SMTP_PASSWORD") }
      : undefined,
    disableFileAccess: true,
    disableUrlAccess: true,
  });

  const context = enquiry.kind === "general" ? `Subject: ${enquiry.subject}` : `Location: ${enquiry.location}`;
  await transport.sendMail({
    from,
    to: destination,
    replyTo: enquiry.email,
    subject: enquiry.kind === "general" ? `Website enquiry: ${enquiry.subject}` : "Website vocation enquiry",
    text: `Name: ${enquiry.name}\nEmail: ${enquiry.email}\n${context}\n\nMessage:\n${enquiry.message}`,
  });

  let acknowledgementSent = false;
  try {
    await transport.sendMail({
      from,
      to: enquiry.email,
      replyTo: process.env.FORM_REPLY_TO_EMAIL?.trim() || from,
      subject: "We received your message",
      text: "Thank you for contacting the Community of St. John New Zealand. Your message has been delivered. Someone from the Community will reply when they are able. This acknowledgement does not contain a copy of your message.",
    });
    acknowledgementSent = true;
  } catch {
    // The original enquiry was delivered. Never include message data in error logs.
  }

  return { delivered: true, acknowledgementSent };
}
