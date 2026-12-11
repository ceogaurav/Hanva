import * as React from "react";
import { CompareLayout } from "@/components/shared/compare-layout";

export const metadata = {
  title: "MCUBE Alternative in India — Cloud Telephony, IVR & Sales CRM",
  description:
    "Comparing MCUBE alternatives? Explore Hanva's unified telecalling CRM, multi-level IVR, progressive auto-dialer, 15s OBD pulse option, and WhatsApp BSP workflows.",
  alternates: {
    canonical: "https://www.hanva.in/compare/mcube-alternative/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.hanva.in/compare/mcube-alternative/",
    siteName: "Hanva Technologies",
    title: "MCUBE Alternative in India — Cloud Telephony, IVR & Sales CRM | Hanva",
    description:
      "Compare Hanva vs MCUBE for Indian sales teams needing built-in CRM lead management, IVR routing, progressive dialing, and Bengaluru engineering support.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "MCUBE Alternative in India — Hanva Technologies" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MCUBE Alternative in India — Cloud Telephony, IVR & Sales CRM | Hanva",
    description:
      "Compare Hanva vs MCUBE for Indian sales teams needing built-in CRM lead management, IVR routing, and progressive dialing.",
    images: ["https://www.hanva.in/og-image.png"],
  },
};

const mcubeCompareSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Hanva vs MCUBE Alternative Comparison",
  description:
    "Objective comparison between MCUBE cloud telephony and Hanva unified cloud telephony and telecalling CRM in India.",
  url: "https://www.hanva.in/compare/mcube-alternative/",
  publisher: {
    "@type": "Organization",
    name: "Hanva Technologies Private Limited",
  },
};

export default function McubeAlternativePage() {
  return (
    <CompareLayout
      competitorName="MCUBE"
      title="Hanva vs. MCUBE: Cloud Telephony & Telecalling CRM Comparison"
      subtitle="See how Hanva unifies virtual numbers, multi-level IVR, progressive auto-dialing, and a built-in sales CRM without external connector sprawl."
      executiveSummary="MCUBE is an Indian cloud telephony and virtual number platform used for call tracking, IVR routing, and lead call management. When sales organizations also need structured deal pipelines, KYC verification workflows, automated post-call WhatsApp brochures, and telecaller attendance tracking, stitching multiple tools together slows teams down. Hanva combines carrier-grade cloud telephony with an integrated telecalling CRM and authorized WhatsApp BSP automation."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Cloud Telephony", href: "/cloud-telephony/" },
        { label: "MCUBE Alternative" },
      ]}
      whatsappRef="/compare/mcube-alternative/"
      keyDifferentiators={[
        {
          badge: "All-in-One Stack",
          title: "Built-In CRM & KYC Pipeline",
          description: "Track leads from first enquiry to closure with deduplication, callback queues, KYC document vault, and call recording playback in one interface.",
        },
        {
          badge: "Outbound Dialing",
          title: "Progressive Dialer & 15s OBD Pulse",
          description: "Eliminate manual dialing delays with progressive 1:1 dialing and a documented 15-second OBD pulse option for voice broadcasts.",
        },
        {
          badge: "Omnichannel Follow-Up",
          title: "Automated WhatsApp Brochure Drops",
          description: "Send approved WhatsApp templates and product brochures via authorized BSP gateways immediately after call dispositions.",
        },
      ]}
      matrixRows={[
        {
          parameter: "Core Platform Focus",
          competitor: "Cloud Telephony & Call Tracking",
          hanva: "Unified Cloud Telephony + Built-In Telecalling CRM",
          advantage: "No separate CRM license or brittle sync required",
        },
        {
          parameter: "Virtual Numbers & IVR",
          competitor: "Virtual numbers, toll-free & IVR routing",
          hanva: "10-digit Vi/Tata DIDs, 1800 toll-free & multi-level IVR",
          advantage: "Enterprise carrier routing with DoT KYC support",
        },
        {
          parameter: "Outbound Auto-Dialing",
          competitor: "Click-to-call & outbound dialer modules",
          hanva: "Progressive auto-dialer with 2-click dispositions",
          advantage: "Streamlined outbound sales cadence",
        },
        {
          parameter: "Voice Broadcast Metering",
          competitor: "Standard campaign pulse plans",
          hanva: "Documented 15-second OBD pulse option",
          advantage: "Granular metering on short outbound connects",
        },
        {
          parameter: "WhatsApp Integration",
          competitor: "Webhook / API-based WhatsApp triggers",
          hanva: "Native post-call template drops via authorized BSP",
          advantage: "Faster prospect engagement after calls",
        },
        {
          parameter: "Team Attendance & Audits",
          competitor: "Call tracking & agent call logs",
          hanva: "Talk-time scorecards, browser audio playback & attendance",
          advantage: "Complete telecaller operations visibility",
        },
        {
          parameter: "Pricing Model",
          competitor: "Tiered telephony & user plans",
          hanva: "Tailored scoping by seats & channels (Contact us for pricing)",
          advantage: "Aligned to your exact calling and CRM footprint",
        },
      ]}
      architecturalPillars={[
        {
          title: "Unified Telephony + Sales Pipeline",
          description: "Instead of treating calls as isolated logs, Hanva binds every inbound IVR call and outbound dial directly to your lead pipeline, follow-up reminders, and supervisor reports.",
        },
        {
          title: "Browser WebRTC Softphone + Android Companion",
          description: "Agents can call from browser headsets with centralized cloud recording or log mobile SIM outreach via our companion Android app.",
        },
        {
          title: "Carrier-Grade Telecom Trunks",
          description: "Dedicated Vodafone Idea and Tata Teleservices DIDs provisioned with assisted DoT KYC and TRAI DLT registration guidance.",
        },
        {
          title: "Hands-On Bengaluru Engineering Support",
          description: "Direct onboarding support for IVR call-flow mapping, DLT templates, and CRM pipeline setup.",
        },
      ]}
      faqs={[
        {
          question: "How does Hanva compare to MCUBE for inside sales teams?",
          answer: "While MCUBE focuses on virtual numbers and call tracking, Hanva pairs cloud telephony and IVR with a full telecalling CRM, progressive auto-dialer, and post-call WhatsApp brochure triggers.",
        },
        {
          question: "Does Hanva require on-premise EPABX hardware?",
          answer: "No. Hanva is cloud-hosted and works over standard web browsers and mobile connections.",
        },
        {
          question: "How can I get pricing for Hanva?",
          answer: "Contact us for pricing via WhatsApp (+91 8423711043) or our enquiry page for a tailored quote.",
        },
      ]}
      schemaData={mcubeCompareSchema}
    />
  );
}
