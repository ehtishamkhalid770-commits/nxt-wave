import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: pageMeta({
      title: "Privacy Policy",
      description: "How NXT Wave Group collects, uses and protects information submitted through this website.",
    }),
  }),
  component: () => (
    <LegalPage
      title="Privacy Policy"
      intro="This policy explains what information NXT Wave Group collects through this website and how it is used."
      sections={[
        {
          heading: "Who we are",
          paragraphs: [
            "This website is operated by NXT Wave Group. Registered company details: [legal entity name, registration number and registered address to be added].",
          ],
        },
        {
          heading: "Information we collect",
          paragraphs: ["When you submit an enquiry form, we collect the information you provide:"],
          list: [
            "Full name, business email, company name and country.",
            "Website URL, the service you are interested in and your estimated budget, where provided.",
            "Project details or remote resource requirements, including role, number of resources, experience level, engagement type and expected start date.",
            "The page of this website from which the enquiry was sent.",
          ],
        },
        {
          heading: "How we use your information",
          paragraphs: [
            "We use the information you submit to review and respond to your enquiry and to discuss the services you have asked about. We do not sell your personal information.",
          ],
        },
        {
          heading: "Storage and service providers",
          paragraphs: [
            "Enquiries are stored in the website's database and a notification is sent to the website owner by email. The providers that host this website and deliver those notifications process the data on our behalf. [Details of providers and data locations to be confirmed.]",
          ],
        },
        {
          heading: "How long we keep information",
          paragraphs: ["[Retention period to be confirmed.]"],
        },
        {
          heading: "Your rights",
          paragraphs: [
            "Depending on where you live, you may have rights to access, correct or delete your personal information, or to object to how it is used. To make a request, contact us through the contact page. [Data protection contact details to be added.]",
          ],
        },
        {
          heading: "Changes to this policy",
          paragraphs: ["We may update this policy from time to time. [Effective date to be added.]"],
        },
      ]}
    />
  ),
});
