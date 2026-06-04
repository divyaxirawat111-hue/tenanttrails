import { describe, it, expect } from "vitest";
import { validate } from "../pages/Login";

describe("validate", () => {
  it("returns error for empty email", () => {
    const errors = validate("", "password123");
    expect(errors.email).toBeDefined();
  });

  it("returns error for email without @ symbol", () => {
    const errors = validate("notanemail", "password123");
    expect(errors.email).toBeDefined();
  });

  it("returns error for short password", () => {
    const errors = validate("test@dal.ca", "abc");
    expect(errors.password).toBeDefined();
  });

  it("returns no errors for valid input", () => {
    const errors = validate("test@dal.ca", "password123");
    expect(Object.keys(errors).length).toBe(0);
  });

  it("returns errors for both empty fields", () => {
    const errors = validate("", "");
    expect(errors.email).toBeDefined();
    expect(errors.password).toBeDefined();
  });
});
