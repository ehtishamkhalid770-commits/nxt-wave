import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: pageMeta({
      title: "Terms & Conditions",
      description: "The terms that apply to use of the Nxt Wave Group website.",
    }),
  }),
  component: () => (
    <LegalPage
      title="Terms & Conditions"
      intro="These terms apply to your use of the Nxt Wave Group website."
      sections={[
        {
          heading: "About these terms",
          paragraphs: [
            "This website is operated by Nxt Wave Group. Registered company details: [legal entity name, registration number and registered address to be added]. By using the website you agree to these terms.",
          ],
        },
        {
          heading: "Website content",
          paragraphs: [
            "The content on this website is provided for general information about our services. It does not constitute an offer or a binding commitment. Articles in the Insights section marked as demonstration content are samples.",
          ],
        },
        {
          heading: "Services",
          paragraphs: [
            "Any services we provide are governed by a separate written agreement between Nxt Wave Group and the client. Nothing on this website guarantees a particular outcome.",
          ],
        },
        {
          heading: "Enquiries",
          paragraphs: [
            "Submitting an enquiry form does not create a contract. Information you submit is handled as described in our Privacy Policy.",
          ],
        },
        {
          heading: "Intellectual property",
          paragraphs: [
            "The Nxt Wave Group name, logo, text and visual design on this website belong to Nxt Wave Group unless stated otherwise and may not be reused without permission.",
          ],
        },
        {
          heading: "Liability",
          paragraphs: ["[Limitation of liability wording to be provided by a legal adviser.]"],
        },
        {
          heading: "Governing law",
          paragraphs: ["[Governing law and jurisdiction to be confirmed.]"],
        },
        {
          heading: "Changes to these terms",
          paragraphs: ["We may update these terms from time to time. [Effective date to be added.]"],
        },
      ]}
    />
  ),
});
