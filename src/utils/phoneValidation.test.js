import { describe, expect, it } from "vitest";
import { validatePhoneNumber } from "./phoneValidation";

describe("validatePhoneNumber", () => {
  it("requires a phone number", () => {
    expect(validatePhoneNumber("")).toBe("Phone number is required.");
  });

  it("requires a non-whitespace phone number", () => {
    expect(validatePhoneNumber("   ")).toBe("Phone number is required.");
  });

  it("rejects a local format without +254", () => {
    expect(validatePhoneNumber("0712345678")).toBe(
      "Enter a valid Kenyan phone number in the format +254XXXXXXXXX.",
    );
  });

  it("rejects a non-Kenyan country code", () => {
    expect(validatePhoneNumber("+15551234567")).toBe(
      "Enter a valid Kenyan phone number in the format +254XXXXXXXXX.",
    );
  });

  it("rejects a number with too few digits", () => {
    expect(validatePhoneNumber("+25471234567")).toBe(
      "Enter a valid Kenyan phone number in the format +254XXXXXXXXX.",
    );
  });

  it("rejects a number with too many digits", () => {
    expect(validatePhoneNumber("+2547123456789")).toBe(
      "Enter a valid Kenyan phone number in the format +254XXXXXXXXX.",
    );
  });

  it("rejects a correctly formatted but unrecognized number", () => {
    expect(validatePhoneNumber("+254700000000")).toBe(
      "The phone number is not recognized.",
    );
  });

  it("accepts the valid mock number", () => {
    expect(validatePhoneNumber("+254712345678")).toBe("");
  });
});
