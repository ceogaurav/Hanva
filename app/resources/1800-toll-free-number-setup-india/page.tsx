import Link from "next/link";
import { ArticleLayout } from "@/components/shared/article-layout";
import { buildServiceWhatsAppUrl } from "@/lib/config";

export const metadata = {
  title: "1800 Toll-Free Number Setup & Cost Guide in India | Hanva",
  description:
    "How 1800 toll-free numbers work in India: DoT KYC documentation, multi-level IVR routing, concurrent call channels, and transparent commercial scoping.",
  alternates: {
    canonical: "https://www.hanva.in/resources/1800-toll-free-number-setup-india/",
  },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.hanva.in/resources/1800-toll-free-number-setup-india/",
    siteName: "Hanva Technologies Pvt. Ltd.",
    title: "1800 Toll-Free Number Setup & Cost Guide in India | Hanva",
    description:
      "Provision a national 1800 toll-free number with multi-level IVR, call recording, and CRM logging in India.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "1800 Toll-Free Number Setup India" }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "1800 Toll-Free Number Setup & Cost Guide in India",
  description:
    "Practical guide to 1800 toll-free number provisioning, DoT KYC compliance, IVR call routing, and CRM integration for Indian businesses.",
  author: {
    "@type": "Organization",
    name: "Hanva Engineering & Editorial Board",
    url: "https://www.hanva.in/company/about/",
  },
  publisher: {
    "@type": "Organization",
    name: "Hanva Technologies Pvt. Ltd.",
    logo: { "@type": "ImageObject", url: "https://www.hanva.in/icon.png" },
  },
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  mainEntityOfPage: "https://www.hanva.in/resources/1800-toll-free-number-setup-india/",
};

const faqs = [
  {
    question: "Who pays for calls made to an 1800 toll-free number in India?",
    answer:
      "The business receiving the call pays the telecom charges so customers and prospects anywhere in India can dial your 1800 number at zero cost to them.",
  },
  {
    question: "What documents are required to activate an 1800 toll-free number?",
    answer:
      "Indian telecom regulations require standard DoT KYC verification including Certificate of Incorporation or business registration, GST certificate, authorized signatory ID, and address proof.",
  },
  {
    question: "How is Hanva 1800 toll-free service priced?",
    answer:
      "Contact us for pricing via WhatsApp (+91 8423711043) so we can scope your concurrent channels, IVR routing, and expected inbound call volume.",
  },
];

export default function TollFreeNumberSetupIndiaPage() {
  return (
    <ArticleLayout
      pillarBadge="Cloud Telephony & Toll-Free"
      pillarHref="/products/toll-free-numbers/"
      title="1800 Toll-Free Number Setup &amp; Cost Guide in India"
      subtitle="Give customers across India a single national helpline backed by multi-level IVR, call recording, and CRM lead capture."
      readTime="7 min read"
      publishDate="December 2026"
      whatsappRef="/resources/1800-toll-free-number-setup-india/"
      customWhatsappUrl={buildServiceWhatsAppUrl("I'm interested in setting up an 1800 toll-free number for my business.", "/resources/1800-toll-free-number-setup-india/")}
      ctaButtonLabel="Request 1800 Toll-Free Setup"
      ctaBannerTitle="Launch Your National 1800 Toll-Free Helpline"
      ctaBannerDescription="Pair an 1800 toll-free number with multi-level IVR, call recording, and Hanva CRM logging. Contact us for pricing."
      relatedHeading="Explore Cloud Telephony & Virtual Numbers"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Resources", href: "/resources/" },
        { label: "1800 Toll-Free Number Setup India" },
      ]}
      executiveSummary="An 1800 toll-free number removes hesitation when customers, dealers, or patients want to reach your support or sales desk from anywhere in India. Paired with cloud IVR and CRM call logging, every toll-free call routes to the right team without on-premise EPABX hardware."
      tableOfContents={[
        { id: "how-1800-works", title: "1. How 1800 Toll-Free Numbers Work" },
        { id: "kyc-activation", title: "2. DoT KYC & Activation Requirements" },
        { id: "ivr-crm", title: "3. Pairing 1800 Numbers with IVR & CRM" },
        { id: "hanva-fit", title: "4. Hanva Toll-Free Capabilities" },
      ]}
      schemaData={articleSchema}
      relatedProducts={[
        {
          title: "1800 Toll-Free Numbers",
          description: "National toll-free helplines with cloud IVR routing.",
          href: "/products/toll-free-numbers/",
        },
        {
          title: "Virtual Numbers (DID)",
          description: "10-digit virtual mobile and landline DIDs.",
          href: "/products/virtual-numbers/",
        },
      ]}
      relatedIndustries={[
        {
          title: "Healthcare & Clinics",
          description: "Patient helplines and appointment routing.",
          href: "/industry/healthcare/",
        },
        {
          title: "Customer Support",
          description: "Structured inbound support queues.",
          href: "/solutions/customer-support/",
        },
      ]}
      faqs={faqs}
    >
      <section id="how-1800-works" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">1. How 1800 Toll-Free Numbers Work</h2>
        <p>
          When a caller dials your 1800 number, the call travels over licensed carrier trunks to your cloud IVR without charging the caller. Your cloud PBX then plays a branded greeting and routes the call to browser softphones, office desks, or agent mobile numbers simultaneously.
        </p>
      </section>

      <section id="kyc-activation" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">2. DoT KYC &amp; Activation Requirements</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
          <li><strong>Entity Documents:</strong> Company registration/incorporation proof and GST registration.</li>
          <li><strong>Authorized Signatory Verification:</strong> Identity and address proof for the business representative.</li>
          <li><strong>Carrier Trunk Provisioning:</strong> Allocated through licensed Indian telecom partners such as Vodafone Idea and Tata Teleservices.</li>
        </ul>
      </section>

      <section id="ivr-crm" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">3. Pairing 1800 Numbers with IVR &amp; CRM</h2>
        <p>
          Connecting your 1800 helpline to Hanva CRM ensures every inbound enquiry automatically logs caller details, call duration, agent ownership, and call recording URLs for quality audits.
        </p>
      </section>

      <section id="hanva-fit" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">4. Verified Hanva Toll-Free Scope</h2>
        <p>
          Explore{" "}
          <Link href="/products/toll-free-numbers/" className="text-blue-600 font-semibold hover:underline">
            Hanva 1800 Toll-Free Numbers
          </Link>{" "}
          and{" "}
          <Link href="/products/cloud-telephony/" className="text-blue-600 font-semibold hover:underline">
            Cloud Telephony
          </Link>{" "}
          for national inbound helplines. Contact us for pricing.
        </p>
      </section>
    </ArticleLayout>
  );
}
