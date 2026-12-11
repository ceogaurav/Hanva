import Link from "next/link";
import { ArticleLayout } from "@/components/shared/article-layout";
import { buildServiceWhatsAppUrl } from "@/lib/config";

export const metadata = {
  title: "WhatsApp Business API Pricing & Automation Guide in India",
  description:
    "How WhatsApp Business API (WABA) works in India: Meta conversation billing categories, authorized BSP templates, and CRM post-call WhatsApp automation.",
  alternates: {
    canonical: "https://www.hanva.in/resources/whatsapp-business-api-pricing-india/",
  },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.hanva.in/resources/whatsapp-business-api-pricing-india/",
    siteName: "Hanva Technologies Pvt. Ltd.",
    title: "WhatsApp Business API Pricing & Automation Guide in India | Hanva",
    description:
      "Understand Meta conversation categories, approved template messaging, and CRM post-call WhatsApp workflows via authorized BSPs.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "WhatsApp Business API Guide India" }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "WhatsApp Business API Pricing & Automation Guide in India",
  description:
    "Guide to Meta WhatsApp Business API conversation categories, authorized BSP integration, and CRM sales automation in India.",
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
  mainEntityOfPage: "https://www.hanva.in/resources/whatsapp-business-api-pricing-india/",
};

const faqs = [
  {
    question: "How is WhatsApp Business API structured commercially in India?",
    answer:
      "WhatsApp Business API involves Meta conversation charges (categorized into Marketing, Utility, Authentication, and Service conversations) plus platform/BSP onboarding. Contact us for pricing to scope your CRM and WhatsApp automation setup.",
  },
  {
    question: "Why use an authorized Business Solution Provider (BSP) instead of unofficial tools?",
    answer:
      "Unofficial browser-automation tools risk permanent WhatsApp number bans. Authorized BSP integrations use official Meta APIs and pre-approved templates for reliable delivery.",
  },
  {
    question: "How does Hanva CRM connect WhatsApp to telecalling?",
    answer:
      "Hanva CRM coordinates authorized BSP workflows (such as Fonada WABA admin tools) so teams can trigger approved brochures, booking links, and follow-ups from lead stages and call outcomes.",
  },
];

export default function WhatsappBusinessApiPricingIndiaPage() {
  return (
    <ArticleLayout
      pillarBadge="WhatsApp CRM & Automation"
      pillarHref="/products/whatsapp-crm/"
      title="WhatsApp Business API Pricing &amp; Automation Guide in India"
      subtitle="Connect official Meta WhatsApp Business Platform workflows to your CRM lead stages and post-call dispositions without risking number bans."
      readTime="8 min read"
      publishDate="December 2026"
      whatsappRef="/resources/whatsapp-business-api-pricing-india/"
      customWhatsappUrl={buildServiceWhatsAppUrl("I'm interested in WhatsApp Business CRM automation for my business.", "/resources/whatsapp-business-api-pricing-india/")}
      ctaButtonLabel="Discuss WhatsApp CRM Setup"
      ctaBannerTitle="Connect WhatsApp Business Workflows to Hanva CRM"
      ctaBannerDescription="Automate post-call brochure drops and approved template follow-ups via authorized BSPs. Contact us for pricing."
      relatedHeading="Explore WhatsApp CRM & Telephony Guides"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Resources", href: "/resources/" },
        { label: "WhatsApp Business API Pricing India" },
      ]}
      executiveSummary="Indian buyers expect instant brochures, booking confirmations, and location pins on WhatsApp right after a sales call. Understanding Meta's template categories and pairing official BSP APIs with your CRM keeps outreach compliant and measurable."
      tableOfContents={[
        { id: "cost-structure", title: "1. How WABA Commercial Components Work" },
        { id: "template-categories", title: "2. Marketing, Utility & Service Templates" },
        { id: "crm-workflows", title: "3. Post-Call WhatsApp Sales Automation" },
        { id: "hanva-fit", title: "4. Hanva WhatsApp CRM Scope" },
      ]}
      schemaData={articleSchema}
      relatedProducts={[
        {
          title: "WhatsApp CRM",
          description: "Authorized BSP workflows and post-call brochure triggers.",
          href: "/products/whatsapp-crm/",
        },
        {
          title: "Hanva CRM",
          description: "Lead management, C2C calling, IVR & WABA admin tools.",
          href: "/products/crm/",
        },
      ]}
      relatedIndustries={[
        {
          title: "Real Estate Sales",
          description: "Floor plans and site-visit location drops on WhatsApp.",
          href: "/industry/real-estate/",
        },
        {
          title: "Education Admissions",
          description: "Syllabus PDFs and fee schedule follow-ups.",
          href: "/industry/education/",
        },
      ]}
      faqs={faqs}
    >
      <section id="cost-structure" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">1. How WABA Commercial Components Work</h2>
        <p>
          Official <strong>WhatsApp Business API</strong> deployments separate platform/CRM access from Meta&apos;s per-message/conversation charges billed through an authorized Business Solution Provider (BSP). Contact us for pricing so we can scope your agent seats and BSP setup transparently.
        </p>
      </section>

      <section id="template-categories" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">2. Marketing, Utility &amp; Service Templates</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
          <li><strong>Marketing Templates:</strong> Product brochures, seasonal offers, and event invitations.</li>
          <li><strong>Utility Templates:</strong> Appointment reminders, booking confirmations, and order updates.</li>
          <li><strong>Service Conversations:</strong> Inbound customer-initiated inquiries handled within the 24-hour customer service window.</li>
        </ul>
      </section>

      <section id="crm-workflows" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">3. Post-Call WhatsApp Sales Automation</h2>
        <p>
          Pairing WhatsApp templates with phone call dispositions ensures prospects receive your company profile, brochure PDF, or calendar link within seconds of hanging up with a sales representative.
        </p>
      </section>

      <section id="hanva-fit" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">4. Verified Hanva WhatsApp CRM Scope</h2>
        <p>
          Explore{" "}
          <Link href="/products/whatsapp-crm/" className="text-blue-600 font-semibold hover:underline">
            Hanva WhatsApp CRM
          </Link>{" "}
          and{" "}
          <Link href="/compare/interakt-alternative/" className="text-blue-600 font-semibold hover:underline">
            Hanva vs. Interakt
          </Link>{" "}
          for unified voice + WhatsApp workflows. Contact us for pricing.
        </p>
      </section>
    </ArticleLayout>
  );
}
