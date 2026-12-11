import * as React from "react";
import { CompareLayout } from "@/components/shared/compare-layout";

export const metadata = {
  title: "SparkTG Alternative in India — Cloud Telephony, IVR & Built-In CRM",
  description:
    "Comparing SparkTG alternatives? Explore Hanva's unified telecalling CRM, multi-level IVR, progressive auto-dialer, 15s OBD pulse option, and WhatsApp BSP workflows.",
  alternates: {
    canonical: "https://www.hanva.in/compare/sparktg-alternative/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.hanva.in/compare/sparktg-alternative/",
    siteName: "Hanva Technologies Pvt. Ltd.",
    title: "SparkTG Alternative in India — Cloud Telephony, IVR & Built-In CRM | Hanva",
    description:
      "Compare Hanva vs SparkTG for Indian sales & support teams seeking built-in CRM lead pipelines, IVR routing, and Bengaluru engineering support.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "SparkTG Alternative in India — Hanva Technologies Pvt. Ltd." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SparkTG Alternative in India — Cloud Telephony, IVR & Built-In CRM | Hanva",
    description:
      "Compare Hanva vs SparkTG for Indian sales & support teams seeking built-in CRM lead pipelines, IVR routing, and auto-dialing.",
    images: ["https://www.hanva.in/og-image.png"],
  },
};

const sparktgCompareSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Hanva vs SparkTG Alternative Comparison",
  description:
    "Objective comparison between SparkTG cloud telephony and Hanva unified cloud telephony and telecalling CRM in India.",
  url: "https://www.hanva.in/compare/sparktg-alternative/",
  publisher: {
    "@type": "Organization",
    name: "Hanva Technologies Pvt. Ltd.",
  },
};

export default function SparktgAlternativePage() {
  return (
    <CompareLayout
      competitorName="SparkTG"
      title="Hanva vs. SparkTG: Cloud Telephony & Telecalling CRM Comparison"
      subtitle="Evaluate why Indian sales and customer-care teams choose Hanva when they want carrier-grade IVR paired with a built-in sales CRM and WhatsApp follow-ups."
      executiveSummary="SparkTG offers cloud telephony, virtual numbers, and call center tools for Indian enterprises. When growing sales teams also want native CRM lead pipelines, KYC document verification, telecaller attendance visibility, and automated post-call WhatsApp brochures in one unified workspace, Hanva brings carrier-grade cloud telephony and a full telecalling CRM together without multi-vendor integration sprawl."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Cloud Telephony", href: "/cloud-telephony/" },
        { label: "SparkTG Alternative" },
      ]}
      whatsappRef="/compare/sparktg-alternative/"
      keyDifferentiators={[
        {
          badge: "Unified CRM",
          title: "Built-In Sales Pipeline & KYC Vault",
          description: "Manage lead stages, duplicate detection, callback reminders, and call recordings in one native workspace.",
        },
        {
          badge: "Outbound Dialing",
          title: "Progressive Dialer & 15s OBD Pulse",
          description: "Keep outbound telecallers productive with 1:1 progressive dialing and a documented 15-second OBD pulse option.",
        },
        {
          badge: "Post-Call WhatsApp",
          title: "Authorized BSP Template Drops",
          description: "Trigger approved WhatsApp brochures and booking links via authorized BSP gateways immediately after call dispositions.",
        },
      ]}
      matrixRows={[
        {
          parameter: "Primary Focus",
          competitor: "Cloud Telephony & Call Center Suite",
          hanva: "Unified Cloud Telephony + Built-In Telecalling CRM",
          advantage: "Single platform for calls and lead pipelines",
        },
        {
          parameter: "Lead & Pipeline Management",
          competitor: "Call tracking & external CRM connectors",
          hanva: "Built-in lead stages, deduplication & callback queues",
          advantage: "No separate CRM license required",
        },
        {
          parameter: "Carrier Interconnects",
          competitor: "Cloud virtual DID & toll-free numbers",
          hanva: "Dedicated Vodafone Idea & Tata Teleservices DIDs",
          advantage: "Transparent enterprise carrier routing",
        },
        {
          parameter: "Outbound Voice Campaigns",
          competitor: "Voice broadcast & dialer modules",
          hanva: "Progressive auto-dialer & 15s OBD pulse option",
          advantage: "Granular broadcast metering & dialer pacing",
        },
        {
          parameter: "WhatsApp Follow-Ups",
          competitor: "API / webhook triggers",
          hanva: "Post-call WhatsApp triggers via authorized BSP",
          advantage: "Faster prospect follow-up after every call",
        },
        {
          parameter: "Commercial Model",
          competitor: "Enterprise telephony plans",
          hanva: "Modular scoping by seats & channels (Contact us for pricing)",
          advantage: "Tailored to your team size and call volume",
        },
      ]}
      architecturalPillars={[
        {
          title: "Voice Telephony + CRM Without Glue Code",
          description: "Every inbound IVR call and outbound dial logs automatically against the lead's CRM timeline with recording playback.",
        },
        {
          title: "WebRTC Browser Softphone + Companion Android App",
          description: "Call from laptop headsets with centralized cloud recording or log mobile SIM outreach via our companion Android app.",
        },
        {
          title: "DoT KYC & TRAI DLT Onboarding Assistance",
          description: "Bengaluru telecom engineers guide entity verification, DLT registration, and IVR call-flow setup.",
        },
        {
          title: "Transparent Commercial Scoping",
          description: "Contact us for pricing tailored to your exact agent seats and calling channels.",
        },
      ]}
      faqs={[
        {
          question: "How does Hanva differ from SparkTG?",
          answer: "Hanva combines cloud telephony, virtual numbers, and multi-level IVR with a built-in telecalling CRM, progressive auto-dialer, and authorized WhatsApp BSP follow-ups.",
        },
        {
          question: "Does Hanva require on-premise hardware?",
          answer: "No. Hanva is fully cloud-hosted and runs in standard web browsers and mobile connections.",
        },
        {
          question: "How is Hanva priced?",
          answer: "Contact us for pricing via WhatsApp (+91 8423711043) for a tailored quote.",
        },
      ]}
      schemaData={sparktgCompareSchema}
    />
  );
}
