import Link from "next/link";
import { ArticleLayout } from "@/components/shared/article-layout";
import { buildServiceWhatsAppUrl } from "@/lib/config";

export const metadata = {
  title: "Progressive Dialer for Outbound Sales Teams in India | Hanva",
  description:
    "How progressive auto-dialers boost outbound sales talk time in India by skipping busy tones, enforcing TRAI DND/DLT compliance, and logging every call into CRM.",
  alternates: {
    canonical: "https://www.hanva.in/resources/progressive-dialer-for-outbound-sales/",
  },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.hanva.in/resources/progressive-dialer-for-outbound-sales/",
    siteName: "Hanva Technologies",
    title: "Progressive Dialer for Outbound Sales Teams in India | Hanva",
    description:
      "Connect telecallers only when live prospects answer, automate 2-click dispositions, and trigger post-call WhatsApp brochures.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "Progressive Dialer for Outbound Sales" }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Progressive Dialer for Outbound Sales Teams in India",
  description:
    "Operational guide to progressive auto-dialing, 1:1 agent pacing, CRM disposition logging, and compliance for Indian sales teams.",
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
  mainEntityOfPage: "https://www.hanva.in/resources/progressive-dialer-for-outbound-sales/",
};

const faqs = [
  {
    question: "How is a progressive dialer different from a predictive dialer?",
    answer:
      "A progressive dialer places one outbound call only when an agent is idle and ready, guaranteeing zero awkward silent calls when a prospect picks up. Predictive dialers dial multiple numbers ahead of agent availability and are better suited for very large call centers.",
  },
  {
    question: "Does a progressive dialer work with Indian CRM workflows?",
    answer:
      "Yes. On Hanva, every connected call opens the prospect's CRM lead profile, records call audio, logs 2-click call dispositions, and can trigger approved WhatsApp follow-up templates.",
  },
  {
    question: "How is Hanva Auto Dialer priced?",
    answer:
      "Contact us for pricing via WhatsApp (+91 8423711043) so we can scope your agent seats and outbound calling channels.",
  },
];

export default function ProgressiveDialerOutboundSalesPage() {
  return (
    <ArticleLayout
      pillarBadge="Cloud Telephony & Dialers"
      pillarHref="/products/auto-dialer/"
      title="Progressive Dialer for Outbound Sales Teams in India"
      subtitle="Eliminate manual keypad dialing, connect sales reps only to live human answers, and preserve a personal 1:1 prospect experience."
      readTime="7 min read"
      publishDate="December 2026"
      whatsappRef="/resources/progressive-dialer-for-outbound-sales/"
      customWhatsappUrl={buildServiceWhatsAppUrl("I'm interested in Progressive Auto Dialer software for my sales team.", "/resources/progressive-dialer-for-outbound-sales/")}
      ctaButtonLabel="Request an Auto Dialer Demo"
      ctaBannerTitle="Scale Outbound Sales Velocity with Hanva"
      ctaBannerDescription="Pair progressive auto-dialing with built-in telecalling CRM, call recording, and WhatsApp follow-ups. Contact us for pricing."
      relatedHeading="Explore Dialer & Telecalling Guides"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Resources", href: "/resources/" },
        { label: "Progressive Dialer for Outbound Sales" },
      ]}
      executiveSummary="Consultative Indian sales teams in real estate, education, lending, and B2B services cannot afford dropped or silent calls that damage brand trust. A progressive dialer gives teams automated dialing speed—skipping switched-off numbers and busy tones—while ensuring an agent is always available the instant a customer says hello."
      tableOfContents={[
        { id: "pacing-explained", title: "1. How 1:1 Progressive Pacing Works" },
        { id: "crm-dispositions", title: "2. Dispositions, Callbacks & WhatsApp Drops" },
        { id: "compliance", title: "3. TRAI Compliance & 15s OBD Pulse" },
        { id: "hanva-fit", title: "4. Hanva Progressive Auto-Dialer Scope" },
      ]}
      schemaData={articleSchema}
      relatedProducts={[
        {
          title: "Auto Dialer Software",
          description: "Progressive outbound dialing with 15s pulse options.",
          href: "/products/auto-dialer/",
        },
        {
          title: "Predictive Dialer",
          description: "High-volume pacing for larger outbound call centers.",
          href: "/products/predictive-dialer/",
        },
        {
          title: "Auto vs Predictive Dialer",
          description: "Side-by-side comparison of dialing modes.",
          href: "/resources/auto-dialer-vs-predictive-dialer/",
        },
      ]}
      relatedIndustries={[
        {
          title: "Real Estate Sales",
          description: "Property portal callback speed and site-visit tracking.",
          href: "/industry/real-estate/",
        },
        {
          title: "Education Admissions",
          description: "High-velocity student counseling queues.",
          href: "/industry/education/",
        },
      ]}
      faqs={faqs}
    >
      <section id="pacing-explained" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">1. How 1:1 Progressive Pacing Works</h2>
        <p>
          Unlike manual dialing—where reps waste half their shift typing numbers and listening to ringtones—a <strong>progressive dialer</strong> automatically dials the next queued lead the moment an agent wraps up their previous call. Because it maintains a strict 1:1 ratio between active dials and available agents, there are zero abandoned calls.
        </p>
      </section>

      <section id="crm-dispositions" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">2. Dispositions, Callbacks &amp; WhatsApp Drops</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
          <li><strong>Screen-Pop Context:</strong> Lead source, previous notes, and stage appear before the call connects.</li>
          <li><strong>2-Click Call Dispositions:</strong> Tag outcomes (Interested, Callback Scheduled, Not Reachable) in seconds to keep queues moving.</li>
          <li><strong>Post-Call WhatsApp Follow-Up:</strong> Trigger approved brochures or meeting links via authorized BSP templates right after the call.</li>
        </ul>
      </section>

      <section id="compliance" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">3. TRAI Compliance &amp; Carrier Trunking</h2>
        <p>
          Combine progressive dialing with DLT-compliant caller IDs, dedicated Vodafone Idea / Tata Teleservices DIDs, and centralized encrypted call recording inside Hanva CRM.
        </p>
      </section>

      <section id="hanva-fit" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">4. Verified Hanva Auto Dialer Scope</h2>
        <p>
          Explore{" "}
          <Link href="/products/auto-dialer/" className="text-blue-600 font-semibold hover:underline">
            Hanva Auto Dialer Software
          </Link>{" "}
          and{" "}
          <Link href="/products/telecalling-crm/" className="text-blue-600 font-semibold hover:underline">
            Hanva Telecalling CRM
          </Link>{" "}
          for progressive outbound campaigns, talk-time scorecards, and supervisor audio audits. Contact us for pricing.
        </p>
      </section>
    </ArticleLayout>
  );
}
