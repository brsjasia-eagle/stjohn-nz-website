import { describe, expect, it } from "vitest";
import { validateEnquiry } from "./validation";

function data(values: Record<string, string>) {
  const form = new FormData();
  for (const [key, value] of Object.entries(values)) form.set(key, value);
  return form;
}

const now = 2_000_000;

describe("validateEnquiry", () => {
  it("accepts exactly the general form model", () => {
    const result = validateEnquiry("general", data({
      name: "A Visitor",
      email: "VISITOR@example.nz",
      subject: "Retreat invitation",
      message: "Could a brother speak to our group?",
      startedAt: String(now - 2_000),
    }), now);
    expect(result.success).toBe(true);
    if (result.success) expect(result.data).toMatchObject({ kind: "general", email: "visitor@example.nz", subject: "Retreat invitation" });
  });

  it("accepts exactly the vocation form model", () => {
    const result = validateEnquiry("vocation", data({
      name: "A Discernment Visitor",
      email: "person@example.nz",
      location: "Wellington",
      message: "I would like to begin a conversation.",
      startedAt: String(now - 2_000),
    }), now);
    expect(result.success).toBe(true);
    if (result.success) expect(result.data).toMatchObject({ kind: "vocation", location: "Wellington" });
  });

  it("rejects missing or invalid approved fields", () => {
    const result = validateEnquiry("general", data({ name: "", email: "not-email", subject: "", message: "short", startedAt: String(now - 2_000) }), now);
    expect(result.success).toBe(false);
    if (!result.success) expect(Object.keys(result.errors).sort()).toEqual(["email", "message", "name", "subject"]);
  });

  it("fails closed for the honeypot", () => {
    const result = validateEnquiry("vocation", data({ name: "Person", email: "person@example.nz", location: "Auckland", message: "A sufficiently long message", website: "spam.example", startedAt: String(now - 2_000) }), now);
    expect(result.success).toBe(false);
    if (!result.success) expect(result.spam).toBe(true);
  });

  it("fails closed when submitted implausibly quickly", () => {
    const result = validateEnquiry("vocation", data({ name: "Person", email: "person@example.nz", location: "Auckland", message: "A sufficiently long message", startedAt: String(now - 100) }), now);
    expect(result.success).toBe(false);
    if (!result.success) expect(result.spam).toBe(true);
  });
});
