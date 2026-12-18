import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { contactSchema, looksAutomated, remoteSchema, type SubmitResult } from "./enquiries";

const failure: SubmitResult = {
  ok: false,
  message: "We couldn't send your enquiry just now. Please try again in a moment.",
};

const orDash = (v: string | null | undefined) => (v && v.length > 0 ? v : "-");

export const submitContactEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }): Promise<SubmitResult> => {
    const id = crypto.randomUUID();
    const spam = looksAutomated(data);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_enquiries").insert({
      id,
      full_name: data.fullName,
      business_email: data.businessEmail,
      company_name: data.companyName,
      country: data.country,
      website_url: data.websiteUrl || null,
      service_required: data.serviceRequired,
      estimated_budget: data.estimatedBudget || null,
      project_details: data.projectDetails,
      source_page: data.sourcePage || null,
      flagged_as_spam: spam,
    });
    if (error) {
      console.error("contact enquiry insert failed", error.message);
      return failure;
    }
    if (spam) return { ok: true }; // stored and flagged, not emailed

    const result = await notifyOwner(
      {
        subject: `New website enquiry: ${data.serviceRequired}`,
        text: [
          `Name: ${data.fullName}`,
          `Email: ${data.businessEmail}`,
          `Company: ${data.companyName}`,
          `Country: ${data.country}`,
          `Website: ${orDash(data.websiteUrl)}`,
          `Service required: ${data.serviceRequired}`,
          `Estimated budget: ${orDash(data.estimatedBudget)}`,
          `Sent from: ${orDash(data.sourcePage)}`,
          "",
          data.projectDetails,
        ].join("\n"),
        replyTo: data.businessEmail,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true };
  });

export const submitRemoteEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => remoteSchema.parse(d))
  .handler(async ({ data }): Promise<SubmitResult> => {
    const id = crypto.randomUUID();
    const spam = looksAutomated(data);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("remote_resource_enquiries").insert({
      id,
      full_name: data.fullName,
      business_email: data.businessEmail,
      company_name: data.companyName,
      country: data.country,
      website_url: data.websiteUrl || null,
      required_role: data.requiredRole,
      number_of_resources: data.numberOfResources,
      experience_level: data.experienceLevel,
      engagement_type: data.engagementType,
      expected_start_date: data.expectedStartDate || null,
      additional_requirements: data.additionalRequirements || null,
      source_page: data.sourcePage || null,
      flagged_as_spam: spam,
    });
    if (error) {
      console.error("remote enquiry insert failed", error.message);
      return failure;
    }
    if (spam) return { ok: true };

    const result = await notifyOwner(
      {
        subject: "New remote resource enquiry",
        text: [
          `Name: ${data.fullName}`,
          `Email: ${data.businessEmail}`,
          `Company: ${data.companyName}`,
          `Country: ${data.country}`,
          `Website: ${orDash(data.websiteUrl)}`,
          `Required role: ${data.requiredRole}`,
          `Number of resources: ${data.numberOfResources}`,
          `Experience level: ${data.experienceLevel}`,
          `Engagement: ${data.engagementType}`,
          `Expected start date: ${orDash(data.expectedStartDate)}`,
          `Sent from: ${orDash(data.sourcePage)}`,
          "",
          orDash(data.additionalRequirements),
        ].join("\n"),
        replyTo: data.businessEmail,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `remote-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true };
  });
