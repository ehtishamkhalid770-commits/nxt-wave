import { describe, expect, it } from "vitest";
import { contactSchema, looksAutomated, remoteSchema } from "@/lib/enquiries";

const person = {
  fullName: "Test Person",
  businessEmail: "person@example.com",
  companyName: "Example Co",
  country: "Canada",
  websiteUrl: "",
};

describe("contact enquiry rules", () => {
  const valid = {
    ...person,
    serviceRequired: "AI Automation",
    estimatedBudget: "",
    projectDetails: "We would like to automate our lead follow-up process.",
  };

  it("accepts a complete enquiry", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an invalid email and a service outside the listed options", () => {
    expect(contactSchema.safeParse({ ...valid, businessEmail: "not-an-email" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, serviceRequired: "Plumbing" }).success).toBe(false);
  });

  it("requires name, company, country and project details", () => {
    for (const key of ["fullName", "companyName", "country", "projectDetails"] as const) {
      expect(contactSchema.safeParse({ ...valid, [key]: "  " }).success).toBe(false);
    }
  });
});

describe("remote resource enquiry rules", () => {
  const valid = {
    ...person,
    requiredRole: "Full-Stack Developer",
    numberOfResources: 2,
    experienceLevel: "Senior",
    engagementType: "Full-Time",
    expectedStartDate: "",
    additionalRequirements: "",
  };

  it("accepts a complete enquiry", () => {
    expect(remoteSchema.safeParse(valid).success).toBe(true);
  });

  it("requires a role, at least one resource and a full-time or part-time choice", () => {
    expect(remoteSchema.safeParse({ ...valid, requiredRole: "" }).success).toBe(false);
    expect(remoteSchema.safeParse({ ...valid, numberOfResources: 0 }).success).toBe(false);
    expect(remoteSchema.safeParse({ ...valid, engagementType: "Contract" }).success).toBe(false);
  });
});

describe("spam protection", () => {
  it("flags a filled hidden field or an instant submission, and passes a normal one", () => {
    expect(looksAutomated({ trap: "x", elapsedMs: 60000 })).toBe(true);
    expect(looksAutomated({ trap: "", elapsedMs: 300 })).toBe(true);
    expect(looksAutomated({ trap: "", elapsedMs: 20000 })).toBe(false);
  });
});
