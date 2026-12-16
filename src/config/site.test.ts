import { describe, expect, it } from "vitest";
import { brotherProfiles, vocationContact } from "./site";

describe("confirmed vocation contact", () => {
  it("centralises the approved public identity without private screening data", () => {
    expect(vocationContact).toMatchObject({
      name: "Fr John de Pontac",
      role: "Vocation Director",
      vocationEmail: "fr.john@holyfamily.nz",
      status: "confirmed-editable",
    });

    const shippedRecord = JSON.stringify({ vocationContact, brotherProfiles });
    expect(shippedRecord).not.toContain("021 222 9544");
    expect(shippedRecord).not.toContain("18–35");
    expect(shippedRecord).not.toContain("18-35");
  });

  it("keeps Fr John’s edited profile proof-gated and other profiles disabled", () => {
    expect(brotherProfiles[0]).toMatchObject({
      displayName: "Fr John",
      roles: ["Prior", "Assistant Parish Priest"],
      enabled: true,
      status: "review-required",
      proofRequired: true,
    });
    expect(brotherProfiles[0].profile).toHaveLength(6);
    expect(brotherProfiles[0].favouriteScripture).toEqual({
      quote: "If you knew the gift of God...",
      citation: "John 4:10",
    });
    expect(brotherProfiles.slice(1).every((profile) => !profile.enabled)).toBe(true);
  });
});
