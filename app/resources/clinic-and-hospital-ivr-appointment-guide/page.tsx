import Link from "next/link";
import { ArticleLayout } from "@/components/shared/article-layout";
import { buildServiceWhatsAppUrl } from "@/lib/config";

export const metadata = {
  title: "Clinic & Hospital IVR Appointment Routing Guide | Hanva",
  description:
    "How Indian clinics, diagnostic centers, and hospitals use multi-level IVR, virtual numbers, CRM patient callback logs, and WhatsApp confirmations.",
  alternates: {
    canonical: "https://www.hanva.in/resources/clinic-and-hospital-ivr-appointment-guide/",
  },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.hanva.in/resources/clinic-and-hospital-ivr-appointment-guide/",
    siteName: "Hanva Technologies Pvt. Ltd.",
    title: "Clinic & Hospital IVR Appointment Routing Guide | Hanva",
    description:
      "Route patient calls cleanly across OPD appointments, diagnostic reports, and front-desk teams with cloud IVR and CRM logging.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "Clinic & Hospital IVR Guide" }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Clinic & Hospital IVR Appointment Routing Guide",
  description:
    "Operational guide to cloud IVR, department routing, and WhatsApp appointment confirmations for Indian clinics and healthcare centers.",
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
  mainEntityOfPage: "https://www.hanva.in/resources/clinic-and-hospital-ivr-appointment-guide/",
};

const faqs = [
  {
    question: "How does IVR help busy clinic and hospital reception desks?",
    answer:
      "IVR greets callers immediately, routes OPD appointment requests, lab report inquiries, and billing questions to the right desk, and prevents single-line busy tones during morning rush hours.",
  },
  {
    question: "Can missed patient calls be tracked for callbacks?",
    answer:
      "Yes. Cloud telephony logs every answered and missed call in CRM so front-desk coordinators can call patients back promptly.",
  },
  {
    question: "How is Hanva Healthcare Telephony priced?",
    answer:
      "Contact us for pricing via WhatsApp (+91 8423711043) so we can scope your virtual numbers, IVR flows, and CRM seats.",
  },
];

export default function ClinicHospitalIvrGuidePage() {
  return (
    <ArticleLayout
      pillarBadge="Healthcare & Cloud IVR"
      pillarHref="/industry/healthcare/"
      title="Clinic &amp; Hospital IVR Appointment Routing Guide"
      subtitle="Eliminate busy reception lines, route patient enquiries to the right department, and send WhatsApp appointment confirmations automatically."
      readTime="7 min read"
      publishDate="December 2026"
      whatsappRef="/resources/clinic-and-hospital-ivr-appointment-guide/"
      customWhatsappUrl={buildServiceWhatsAppUrl("I'm interested in Cloud IVR and CRM for a clinic or healthcare center.", "/resources/clinic-and-hospital-ivr-appointment-guide/")}
      ctaButtonLabel="Discuss Healthcare IVR"
      ctaBannerTitle="Upgrade Your Patient Helpline & Appointment Desk"
      ctaBannerDescription="Combine 1800 toll-free or virtual DID numbers with multi-level IVR and CRM callback logs. Contact us for pricing."
      relatedHeading="Explore Healthcare & IVR Solutions"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Resources", href: "/resources/" },
        { label: "Clinic & Hospital IVR Guide" },
      ]}
      executiveSummary="Patients calling a clinic or diagnostic center rarely wait through repeated busy signals. A structured cloud IVR routes appointment bookings, lab enquiries, and pharmacy desks simultaneously while logging every call for supervisor visibility."
      tableOfContents={[
        { id: "patient-routing", title: "1. Structuring Patient-Friendly IVR Menus" },
        { id: "callback-logs", title: "2. Zero Missed Calls & Callback Queues" },
        { id: "whatsapp-confirm", title: "3. WhatsApp Location & Slot Confirmations" },
        { id: "hanva-fit", title: "4. Hanva Healthcare Solution Scope" },
      ]}
      schemaData={articleSchema}
      relatedProducts={[
        {
          title: "Healthcare Industry Solution",
          description: "Patient helpline IVR, appointment desks & callback tracking.",
          href: "/industry/healthcare/",
        },
        {
          title: "Smart IVR System",
          description: "Multi-level DTMF menus and business-hour routing.",
          href: "/products/smart-ivr/",
        },
      ]}
      relatedIndustries={[
        {
          title: "IVR Call Flow Mapping Guide",
          description: "Best practices for DTMF menu design.",
          href: "/resources/ivr-call-flow-mapping-guide/",
        },
      ]}
      faqs={faqs}
    >
      <section id="patient-routing" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">1. Structuring Patient-Friendly IVR Menus</h2>
        <p>
          Keep medical helpline menus short and clear: Press <code>1</code> for OPD Appointments, Press <code>2</code> for Diagnostic &amp; Lab Reports, Press <code>3</code> for Billing &amp; Insurance Desk.
        </p>
      </section>

      <section id="callback-logs" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">2. Zero Missed Calls &amp; Callback Queues</h2>
        <p>
          Concurrent cloud channels ensure multiple patients can reach your helpline at once, while CRM call logs surface any unanswered calls so coordinators can return them quickly.
        </p>
      </section>

      <section id="whatsapp-confirm" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">3. WhatsApp Location &amp; Slot Confirmations</h2>
        <p>
          Pair call dispositions with authorized WhatsApp Business templates to share clinic Google Maps directions, fasting instructions, or appointment reminders cleanly.
        </p>
      </section>

      <section id="hanva-fit" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">4. Verified Hanva Healthcare Scope</h2>
        <p>
          Explore{" "}
          <Link href="/industry/healthcare/" className="text-blue-600 font-semibold hover:underline">
            Healthcare Solutions
          </Link>{" "}
          and{" "}
          <Link href="/products/ivr-system/" className="text-blue-600 font-semibold hover:underline">
            Hanva IVR System
          </Link>
          . Contact us for pricing.
        </p>
      </section>
    </ArticleLayout>
  );
}
