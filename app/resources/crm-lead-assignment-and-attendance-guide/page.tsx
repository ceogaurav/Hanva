import Link from "next/link";
import { ArticleLayout } from "@/components/shared/article-layout";
import { buildSaasDemoWhatsAppUrl } from "@/lib/config";

export const metadata = {
  title: "CRM Lead Assignment, Call Reporting & Team Attendance Guide",
  description:
    "How Indian sales teams structure CRM lead assignment, role-based portals, call recording audits, and telecaller attendance tracking.",
  alternates: {
    canonical: "https://www.hanva.in/resources/crm-lead-assignment-and-attendance-guide/",
  },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.hanva.in/resources/crm-lead-assignment-and-attendance-guide/",
    siteName: "Hanva Technologies Pvt. Ltd.",
    title: "CRM Lead Assignment, Call Reporting & Attendance Guide | Hanva",
    description:
      "Organize lead ownership, role-based portals, browser call playback, and attendance visibility in Hanva CRM.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "CRM Lead Assignment & Attendance Guide" }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CRM Lead Assignment, Call Reporting & Team Attendance Guide",
  description:
    "Practical guide to CRM lead distribution, supervisor call audits, role-based permissions, and sales-team attendance reporting.",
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
  mainEntityOfPage: "https://www.hanva.in/resources/crm-lead-assignment-and-attendance-guide/",
};

const faqs = [
  {
    question: "Why combine lead assignment with call reporting and attendance?",
    answer:
      "When leads, call logs, and attendance live in separate tools, managers cannot tell whether missed targets are caused by poor lead quality, unworked queues, or low shift coverage.",
  },
  {
    question: "How does Hanva CRM handle lead ownership and permissions?",
    answer:
      "Hanva CRM provides role-based portals for admins, team leaders, and telecallers—so managers can assign leads and review call recordings while reps focus on their assigned queues.",
  },
  {
    question: "How is Hanva CRM priced?",
    answer:
      "Contact us for pricing and a live demonstration via WhatsApp (+91 8423711043).",
  },
];

export default function CrmLeadAssignmentAttendanceGuidePage() {
  return (
    <ArticleLayout
      pillarBadge="CRM & Sales Operations"
      pillarHref="/products/crm/"
      title="CRM Lead Assignment, Call Reporting &amp; Team Attendance Guide"
      subtitle="Give sales managers clear visibility across lead ownership, daily calling activity, call recordings, and shift attendance."
      readTime="7 min read"
      publishDate="December 2026"
      whatsappRef="/resources/crm-lead-assignment-and-attendance-guide/"
      customWhatsappUrl={buildSaasDemoWhatsAppUrl("crm")}
      ctaButtonLabel="Request a Hanva CRM Demo"
      ctaBannerTitle="Unify Lead Assignment, Calling & Attendance in Hanva CRM"
      ctaBannerDescription="Walk through role portals, bulk lead assignment, C2C calling, and supervisor reporting. Contact us for pricing."
      relatedHeading="Explore Hanva CRM & Implementation Guides"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Resources", href: "/resources/" },
        { label: "CRM Lead Assignment & Attendance" },
      ]}
      executiveSummary="Distributing spreadsheets over WhatsApp groups leads to duplicate calls, dropped follow-ups, and zero accountability. A structured CRM pairs controlled lead assignment with call recording playback and team attendance tracking."
      tableOfContents={[
        { id: "assignment-rules", title: "1. Structured Lead Assignment & Deduplication" },
        { id: "call-audits", title: "2. Call Activity Reporting & Recording Audits" },
        { id: "attendance-visibility", title: "3. Team Attendance & Role Portals" },
        { id: "hanva-fit", title: "4. Verified Hanva CRM Scope" },
      ]}
      schemaData={articleSchema}
      relatedProducts={[
        {
          title: "Hanva CRM",
          description: "Lead pipelines, C2C calling, IVR, KYC vault & attendance.",
          href: "/products/crm/",
        },
        {
          title: "Custom CRM Development",
          description: "Tailored CRM engineering for complex enterprise workflows.",
          href: "/crm-development/",
        },
      ]}
      relatedIndustries={[
        {
          title: "Telecalling & BPO",
          description: "High-volume outbound teams and supervisor scorecards.",
          href: "/industry/telecalling-and-bpo/",
        },
      ]}
      faqs={faqs}
    >
      <section id="assignment-rules" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">1. Structured Lead Assignment &amp; Deduplication</h2>
        <p>
          Incoming leads from CSV uploads or webhooks should be checked for duplicate phone numbers before being assigned to team leaders and telecallers—preventing two reps from calling the same prospect with conflicting quotes.
        </p>
      </section>

      <section id="call-audits" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">2. Call Activity Reporting &amp; Recording Audits</h2>
        <p>
          Connecting C2C cloud calling (CloudConnect, Ozonetel, or Fonada) directly to lead records lets supervisors review connected call counts, talk-time scorecards, and browser audio playback in one place.
        </p>
      </section>

      <section id="attendance-visibility" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">3. Team Attendance &amp; Role Portals</h2>
        <p>
          With role-scoped portals and face/geo attendance workflows built into Hanva CRM, remote and in-office calling teams stay aligned without separate attendance spreadsheets.
        </p>
      </section>

      <section id="hanva-fit" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">4. Verified Hanva CRM Scope</h2>
        <p>
          Explore{" "}
          <Link href="/products/crm/" className="text-blue-600 font-semibold hover:underline">
            Hanva CRM
          </Link>{" "}
          or{" "}
          <Link href="/crm-development/" className="text-blue-600 font-semibold hover:underline">
            Custom CRM Development
          </Link>{" "}
          for your sales organization. Contact us for pricing.
        </p>
      </section>
    </ArticleLayout>
  );
}
