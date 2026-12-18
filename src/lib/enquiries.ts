import { z } from "zod";
import { serviceOptions } from "./site";

export const budgetOptions = [
  "Under $5,000",
  "$5,000 to $15,000",
  "$15,000 to $50,000",
  "Over $50,000",
  "Not sure yet",
] as const;

export const experienceOptions = ["Junior", "Mid-level", "Senior", "Lead / Principal", "Mixed team"] as const;
export const engagementOptions = ["Full-Time", "Part-Time"] as const;

const text = (label: string, max: number) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `${label} must be ${max} characters or fewer.`);

const optionalText = (label: string, max: number) =>
  z.string().trim().max(max, `${label} must be ${max} characters or fewer.`);

const website = optionalText("Website URL", 200).refine(
  (v) => v === "" || /^(https?:\/\/)?[a-z0-9-]+(\.[a-z0-9-]+)+([/?#].*)?$/i.test(v),
  "Enter a valid website address, such as example.com.",
);

const shared = {
  fullName: text("Full name", 100),
  businessEmail: z
    .string()
    .trim()
    .min(1, "Business email is required.")
    .max(255, "Business email must be 255 characters or fewer.")
    .email("Enter a valid email address."),
  companyName: text("Company name", 150),
  country: text("Country", 80),
  websiteUrl: website,
  sourcePage: z.string().max(200).default(""),
  // Spam protection: a field people never see, and how long the form was open.
  trap: z.string().max(200).default(""),
  elapsedMs: z.number().int().nonnegative().default(0),
};

export const contactSchema = z.object({
  ...shared,
  serviceRequired: z.enum(serviceOptions, { message: "Select the service you need." }),
  estimatedBudget: z.union([z.enum(budgetOptions), z.literal("")]),
  projectDetails: text("Project details", 3000).min(20, "Tell us a little more (at least 20 characters)."),
});

export const remoteSchema = z.object({
  ...shared,
  requiredRole: text("Required professional role", 150),
  numberOfResources: z
    .number({ message: "Enter how many people you need." })
    .int("Enter a whole number.")
    .min(1, "Enter at least 1.")
    .max(500, "For more than 500, tell us in additional requirements."),
  experienceLevel: z.enum(experienceOptions, { message: "Select an experience level." }),
  engagementType: z.enum(engagementOptions, { message: "Select full-time or part-time." }),
  expectedStartDate: z.union([z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid date."), z.literal("")]),
  additionalRequirements: optionalText("Additional requirements", 3000),
});

export type ContactInput = z.input<typeof contactSchema>;
export type RemoteInput = z.input<typeof remoteSchema>;

/** A submission is treated as automated when the hidden field is filled or it arrives implausibly fast. */
export function looksAutomated(input: { trap: string; elapsedMs: number }) {
  return input.trap.length > 0 || input.elapsedMs < 2500;
}

export type SubmitResult = { ok: true } | { ok: false; message: string };
