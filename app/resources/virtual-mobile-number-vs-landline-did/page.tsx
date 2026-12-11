import Link from "next/link";
import { ArticleLayout } from "@/components/shared/article-layout";
import { buildServiceWhatsAppUrl } from "@/lib/config";

export const metadata = {
  title: "Virtual Mobile Number vs Landline DID in India: Business Guide",
  description:
    "Compare 10-digit virtual mobile numbers vs city STD landline DIDs (080, 022, 011, 040) for Indian sales teams, WhatsApp visibility, and cloud IVR.",
  alternates: {
    canonical: "https://www.hanva.in/resources/virtual-mobile-number-vs-landline-did/",
  },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.hanva.in/resources/virtual-mobile-number-vs-landline-did/",
    siteName: "Hanva Technologies Pvt. Ltd.",
    title: "Virtual Mobile Number vs Landline DID in India | Hanva",
    description:
      "Choose between 10-digit virtual mobile numbers and city landline DIDs for higher pickup rates and cloud IVR routing.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "Virtual Mobile Number vs Landline DID India" }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Virtual Mobile Number vs Landline DID in India: Business Guide",
  description:
    "Comparison of 10-digit virtual mobile numbers and city landline DID numbers for Indian sales, support, and cloud telephony.",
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
  mainEntityOfPage: "https://www.hanva.in/resources/virtual-mobile-number-vs-landline-did/",
};

const faqs = [
  {
    question: "What is a virtual phone number in India?",
    answer:
      "A virtual phone number (DID) is a cloud-hosted 10-digit mobile or city landline number that is not tied to a single physical SIM card or desk phone, allowing multiple agents to answer calls via IVR.",
  },
  {
    question: "Should we choose a virtual mobile number or a city landline DID?",
    answer:
      "Outbound sales teams often prefer 10-digit virtual mobile series for strong local pickup familiarity, while corporate support desks and regional offices frequently choose city STD landline DIDs (such as 080, 022, 011, 040, 020, or 044).",
  },
  {
    question: "How is Hanva virtual number service priced?",
    answer:
      "Contact us for pricing via WhatsApp (+91 8423711043) based on your number type, concurrent channels, and CRM requirements.",
  },
];

export default function VirtualMobileVsLandlineDidPage() {
  return (
    <ArticleLayout
      pillarBadge="Virtual Numbers & DID"
      pillarHref="/products/virtual-numbers/"
      title="Virtual Mobile Number vs Landline DID in India: Business Guide"
      subtitle="Understand when to deploy 10-digit virtual mobile series versus regional STD landline DIDs across sales, support, and marketing."
      readTime="7 min read"
      publishDate="December 2026"
      whatsappRef="/resources/virtual-mobile-number-vs-landline-did/"
      customWhatsappUrl={buildServiceWhatsAppUrl("I'm interested in virtual phone numbers (mobile/landline DID) for my business.", "/resources/virtual-mobile-number-vs-landline-did/")}
      ctaButtonLabel="Request Virtual Numbers"
      ctaBannerTitle="Provision Indian Virtual Numbers with Cloud IVR"
      ctaBannerDescription="Get 10-digit virtual DIDs or city STD numbers backed by carrier trunks, call recording, and CRM logging. Contact us for pricing."
      relatedHeading="Explore Virtual Numbers & Location Coverage"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Resources", href: "/resources/" },
        { label: "Virtual Mobile Number vs Landline DID" },
      ]}
      executiveSummary="Picking the right caller ID format directly affects whether prospects answer your calls and recognize your brand. Both 10-digit virtual mobile numbers and city STD landline DIDs run on cloud telephony—let's compare where each format fits best."
      tableOfContents={[
        { id: "format-differences", title: "1. 10-Digit Virtual Mobile vs City Landline DID" },
        { id: "use-case-fit", title: "2. Matching Number Type to Business Use Case" },
        { id: "carrier-compliance", title: "3. Carrier Compliance & CRM Tracking" },
        { id: "hanva-fit", title: "4. Hanva Virtual Number Infrastructure" },
      ]}
      schemaData={articleSchema}
      relatedProducts={[
        {
          title: "Virtual Numbers",
          description: "10-digit virtual DIDs with multi-agent cloud routing.",
          href: "/products/virtual-numbers/",
        },
        {
          title: "1800 Toll-Free Numbers",
          description: "National toll-free helplines for customer care.",
          href: "/products/toll-free-numbers/",
        },
      ]}
      relatedIndustries={[
        {
          title: "Bengaluru (080) Coverage",
          description: "Cloud telephony and SaaS onboarding.",
          href: "/locations/bengaluru/",
        },
        {
          title: "Mumbai (022) Coverage",
          description: "022 virtual numbers and BFSI CRM.",
          href: "/locations/mumbai/",
        },
      ]}
      faqs={faqs}
    >
      <section id="format-differences" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">1. 10-Digit Virtual Mobile vs City Landline DID</h2>
        <p>
          A <strong>virtual mobile number</strong> looks like a familiar 10-digit Indian mobile number to recipients, while a <strong>city landline DID</strong> carries an STD prefix (such as <code>080</code> for Bengaluru, <code>022</code> for Mumbai, <code>011</code> for Delhi NCR, or <code>040</code> for Hyderabad) that signals established regional presence.
        </p>
      </section>

      <section id="use-case-fit" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">2. Matching Number Type to Business Use Case</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
          <li><strong>Inside Sales &amp; Callbacks:</strong> 10-digit virtual DIDs work well for real estate, education, and B2B callback desks.</li>
          <li><strong>Regional Offices &amp; Helpdesks:</strong> City STD DIDs reinforce local presence on Google Business Profiles and regional ad campaigns.</li>
          <li><strong>Campaign Attribution:</strong> Assign dedicated virtual numbers to print, portal, or Google Ads campaigns to measure call volume per channel.</li>
        </ul>
      </section>

      <section id="carrier-compliance" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">3. Carrier Compliance &amp; CRM Tracking</h2>
        <p>
          Every virtual number provisioned through Hanva runs over licensed Indian carrier interconnects (Vodafone Idea and Tata Teleservices) with DoT KYC verification and centralized CRM call logging.
        </p>
      </section>

      <section id="hanva-fit" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">4. Verified Hanva Virtual Number Scope</h2>
        <p>
          Explore{" "}
          <Link href="/products/virtual-numbers/" className="text-blue-600 font-semibold hover:underline">
            Hanva Virtual Numbers
          </Link>{" "}
          and{" "}
          <Link href="/products/crm/" className="text-blue-600 font-semibold hover:underline">
            Hanva CRM
          </Link>{" "}
          to connect virtual DIDs directly to your sales team. Contact us for pricing.
        </p>
      </section>
    </ArticleLayout>
  );
}
