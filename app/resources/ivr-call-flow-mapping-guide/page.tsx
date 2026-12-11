import Link from "next/link";
import { ArticleLayout } from "@/components/shared/article-layout";
import { buildServiceWhatsAppUrl } from "@/lib/config";

export const metadata = {
  title: "IVR Call Flow Mapping Guide: Multi-Level IVR Design for Businesses",
  description:
    "How to design and map a multi-level IVR call flow for Indian sales and support teams: DTMF menus, business-hour routing, failover numbers, and CRM logging.",
  alternates: {
    canonical: "https://www.hanva.in/resources/ivr-call-flow-mapping-guide/",
  },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.hanva.in/resources/ivr-call-flow-mapping-guide/",
    siteName: "Hanva Technologies",
    title: "IVR Call Flow Mapping Guide: Multi-Level IVR Design for Businesses | Hanva",
    description:
      "Design effective IVR trees, department routing, after-hours voicemail/WhatsApp fallbacks, and CRM call tracking.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "IVR Call Flow Mapping Guide" }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "IVR Call Flow Mapping Guide: Multi-Level IVR Design for Businesses",
  description:
    "Step-by-step guide to IVR mapping, multi-level DTMF menus, time-based routing, and CRM integration for Indian businesses.",
  author: {
    "@type": "Organization",
    name: "Hanva Engineering & Editorial Board",
    url: "https://www.hanva.in/company/about/",
  },
  publisher: {
    "@type": "Organization",
    name: "Hanva Technologies Private Limited",
    logo: { "@type": "ImageObject", url: "https://www.hanva.in/icon.png" },
  },
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  mainEntityOfPage: "https://www.hanva.in/resources/ivr-call-flow-mapping-guide/",
};

const faqs = [
  {
    question: "What is IVR call flow mapping?",
    answer:
      "IVR mapping is the process of designing the greeting prompts, DTMF keypad choices (e.g., Press 1 for Sales, Press 2 for Support), ring strategies, and after-hours fallback paths a caller experiences when dialing your business number.",
  },
  {
    question: "How many menu levels should a multi-level IVR have?",
    answer:
      "Keep customer-facing IVR menus to 1 or 2 levels with 3 to 5 clear choices per level. Deep menus frustrate callers and increase drop-off before an agent answers.",
  },
  {
    question: "Can IVR calls automatically log inside Hanva CRM?",
    answer:
      "Yes. Inbound IVR calls and outbound cloud calling sessions log caller numbers, timestamps, agent ownership, and call recording URLs into Hanva CRM.",
  },
  {
    question: "How can we set up a custom IVR call flow with Hanva?",
    answer:
      "Contact us for pricing and an onboarding consultation via WhatsApp (+91 8423711043). Our Bengaluru telephony engineers help map and test your IVR tree.",
  },
];

export default function IvrCallFlowMappingGuidePage() {
  return (
    <ArticleLayout
      pillarBadge="Cloud Telephony & IVR"
      pillarHref="/products/ivr-system/"
      title="IVR Call Flow Mapping Guide: Multi-Level IVR Design for Businesses"
      subtitle="Design clear DTMF menus, intelligent agent ring rules, after-hours fallbacks, and CRM-linked call recording without frustrating callers."
      readTime="8 min read"
      publishDate="December 2026"
      whatsappRef="/resources/ivr-call-flow-mapping-guide/"
      customWhatsappUrl={buildServiceWhatsAppUrl("I'm interested in Smart IVR and call flow mapping for my business.", "/resources/ivr-call-flow-mapping-guide/")}
      ctaButtonLabel="Discuss Your IVR Call Flow"
      ctaBannerTitle="Design Your Business IVR & Cloud Routing with Hanva"
      ctaBannerDescription="Get a virtual DID or 1800 toll-free number with custom multi-level IVR mapping and CRM logging. Contact us for pricing."
      relatedHeading="Explore Cloud Telephony & IVR Resources"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Resources", href: "/resources/" },
        { label: "IVR Call Flow Mapping Guide" },
      ]}
      executiveSummary="A poorly mapped IVR forces callers through endless menus and drops leads when lines are busy. Well-structured IVR mapping routes every customer to the right department on the first try, handles after-hours calls gracefully, and records every interaction inside your CRM."
      tableOfContents={[
        { id: "ivr-principles", title: "1. Core Principles of Clean IVR Mapping" },
        { id: "routing-rules", title: "2. Ring Strategies & Business-Hour Rules" },
        { id: "crm-integration", title: "3. Connecting IVR Events to CRM & WhatsApp" },
        { id: "hanva-fit", title: "4. Hanva Smart IVR & DID Infrastructure" },
      ]}
      schemaData={articleSchema}
      relatedProducts={[
        {
          title: "IVR System",
          description: "Multi-level IVR menus, carrier DIDs, and call recording.",
          href: "/products/ivr-system/",
        },
        {
          title: "Smart IVR",
          description: "Time-based routing, failover rules, and CRM webhooks.",
          href: "/products/smart-ivr/",
        },
        {
          title: "How IVR Systems Work",
          description: "Technical overview of DTMF routing and cloud PBX.",
          href: "/resources/how-ivr-systems-work/",
        },
      ]}
      relatedIndustries={[
        {
          title: "Telecalling & BPO",
          description: "High-volume inbound queues and outbound dialing teams.",
          href: "/industry/telecalling-and-bpo/",
        },
        {
          title: "Healthcare & Clinics",
          description: "Appointment desks, lab enquiries, and emergency routing.",
          href: "/industry/healthcare/",
        },
      ]}
      faqs={faqs}
    >
      <section id="ivr-principles" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">1. Core Principles of Clean IVR Mapping</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
          <li><strong>Lead with the Most Common Intent:</strong> Place high-frequency options (such as Sales or New Enquiries) on key <code>1</code>, Support on key <code>2</code>, and Billing/Accounts on key <code>3</code>.</li>
          <li><strong>Keep Prompts Under 15 Seconds:</strong> State the business name clearly, present 3–4 concise options, and avoid lengthy disclaimers before the menu.</li>
          <li><strong>Always Provide a Timeout Fallback:</strong> If a caller does not press a key on a rotary or busy line, route automatically to the front-desk queue instead of disconnecting.</li>
        </ul>
      </section>

      <section id="routing-rules" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">2. Ring Strategies &amp; Business-Hour Rules</h2>
        <p>
          Effective <strong>multi-level IVR</strong> combines keypad selection with smart ring distribution: simultaneous ringing for urgent sales inquiries, round-robin distribution for fair lead allocation, and sticky-agent routing so repeat callers reach the same representative. Outside business hours, route callers to a polite closed-hours greeting or trigger an automated WhatsApp callback acknowledgement.
        </p>
      </section>

      <section id="crm-integration" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">3. Connecting IVR Events to CRM &amp; WhatsApp</h2>
        <p>
          Every answered or missed IVR call should automatically create or update a lead record in your CRM with caller ID, selected department, call status, and recording playback URL—ensuring zero missed inquiries during peak hours.
        </p>
      </section>

      <section id="hanva-fit" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">4. Hanva Smart IVR &amp; Carrier DID Infrastructure</h2>
        <p>
          Explore{" "}
          <Link href="/products/ivr-system/" className="text-blue-600 font-semibold hover:underline">
            Hanva IVR System
          </Link>{" "}
          and{" "}
          <Link href="/products/crm/" className="text-blue-600 font-semibold hover:underline">
            Hanva CRM
          </Link>{" "}
          for dedicated Vodafone Idea &amp; Tata Teleservices DIDs, multi-level IVR routing, and centralized call audits. Contact us for pricing.
        </p>
      </section>
    </ArticleLayout>
  );
}
