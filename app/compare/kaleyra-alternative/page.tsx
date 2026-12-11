import * as React from "react";
import { CompareLayout } from "@/components/shared/compare-layout";

export const metadata = {
  title: "Kaleyra Alternative in India — Cloud Telephony, IVR & WhatsApp CRM",
  description:
    "Looking for a Kaleyra alternative for Indian SMB and mid-market teams? Compare Hanva's cloud telephony, IVR, telecalling CRM, and authorized WhatsApp BSP workflows.",
  alternates: {
    canonical: "https://www.hanva.in/compare/kaleyra-alternative/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.hanva.in/compare/kaleyra-alternative/",
    siteName: "Hanva Technologies",
    title: "Kaleyra Alternative in India — Cloud Telephony, IVR & WhatsApp CRM | Hanva",
    description:
      "Evaluate Hanva vs Kaleyra for unified voice telephony, telecalling CRM pipelines, DLT guidance, and WhatsApp Business follow-ups.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "Kaleyra Alternative in India — Hanva Technologies" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kaleyra Alternative in India — Cloud Telephony, IVR & WhatsApp CRM | Hanva",
    description:
      "Evaluate Hanva vs Kaleyra for unified voice telephony, telecalling CRM pipelines, and WhatsApp Business follow-ups.",
    images: ["https://www.hanva.in/og-image.png"],
  },
};

const kaleyraCompareSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Hanva vs Kaleyra Alternative Comparison",
  description:
    "Objective comparison between Kaleyra CPaaS and Hanva unified cloud telephony, IVR, and telecalling CRM in India.",
  url: "https://www.hanva.in/compare/kaleyra-alternative/",
  publisher: {
    "@type": "Organization",
    name: "Hanva Technologies Private Limited",
  },
};

export default function KaleyraAlternativePage() {
  return (
    <CompareLayout
      competitorName="Kaleyra"
      title="Hanva vs. Kaleyra: CPaaS APIs vs. Ready-to-Use Telephony & CRM"
      subtitle="Compare developer-heavy CPaaS APIs against Hanva's turnkey cloud telephony, multi-level IVR, telecalling CRM, and WhatsApp Business workflows."
      executiveSummary="Kaleyra is a global CPaaS provider focused on enterprise messaging and voice APIs for developer-led integrations. Growing Indian businesses that want an out-of-the-box sales and support workspace—without building a custom dialer UI, CRM pipeline, and supervisor reporting dashboard from scratch—often prefer a turnkey platform. Hanva provides virtual numbers, multi-level IVR, progressive auto-dialing, a built-in telecalling CRM, and authorized WhatsApp BSP triggers ready for immediate team onboarding."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Cloud Telephony", href: "/cloud-telephony/" },
        { label: "Kaleyra Alternative" },
      ]}
      whatsappRef="/compare/kaleyra-alternative/"
      keyDifferentiators={[
        {
          badge: "Turnkey Workspace",
          title: "Ready-to-Use CRM & Softphone",
          description: "No need to build your own agent dialer or lead dashboard on top of raw CPaaS APIs—start managing calls and leads immediately.",
        },
        {
          badge: "Voice + WhatsApp",
          title: "Post-Call WhatsApp Automation",
          description: "Trigger approved WhatsApp templates and product brochures via authorized BSP gateways directly from CRM call dispositions.",
        },
        {
          badge: "Local Compliance",
          title: "Assisted DoT KYC & DLT Setup",
          description: "Work with our Bengaluru onboarding engineers for Indian carrier DID provisioning, DLT registration, and IVR call-flow design.",
        },
      ]}
      matrixRows={[
        {
          parameter: "Target Deployment Model",
          competitor: "Enterprise CPaaS APIs (Developer-Built Workflows)",
          hanva: "Turnkey Cloud Telephony + Built-In Telecalling CRM",
          advantage: "Faster go-live without custom front-end engineering",
        },
        {
          parameter: "Agent Dialer & Pipeline UI",
          competitor: "Build your own or integrate external CRM",
          hanva: "Included WebRTC softphone, lead stages & callback queues",
          advantage: "Ready for telecallers and supervisors on day one",
        },
        {
          parameter: "Inbound IVR & Virtual DIDs",
          competitor: "Voice APIs & enterprise SIP",
          hanva: "10-digit Vi/Tata DIDs, 1800 toll-free & multi-level IVR",
          advantage: "Managed Indian telecom provisioning",
        },
        {
          parameter: "Outbound Dialing & Broadcasts",
          competitor: "Programmable voice APIs",
          hanva: "Progressive auto-dialer & 15s OBD pulse option",
          advantage: "Purpose-built for inside sales campaigns",
        },
        {
          parameter: "WhatsApp Business Workflows",
          competitor: "CPaaS WhatsApp API",
          hanva: "Authorized BSP integration tied to CRM call outcomes",
          advantage: "Unified voice + WhatsApp follow-up",
        },
        {
          parameter: "Custom APIs & Webhooks",
          competitor: "Full developer APIs",
          hanva: "Custom CRM webhooks & API integration services available",
          advantage: "Turnkey core plus custom engineering when needed",
        },
        {
          parameter: "Commercial Scoping",
          competitor: "Enterprise CPaaS volume contracts",
          hanva: "Tailored scoping for Indian SMB & mid-market teams (Contact us for pricing)",
          advantage: "Right-sized commercial engagement",
        },
      ]}
      architecturalPillars={[
        {
          title: "Turnkey Execution Without Months of API Plumbing",
          description: "Instead of spending engineering sprints building call-log tables, recording players, and disposition screens, your sales team gets a complete workspace out of the box.",
        },
        {
          title: "Unified Voice, IVR, and WhatsApp",
          description: "Connect inbound IVR routing, outbound progressive dialing, and authorized WhatsApp BSP follow-ups inside one CRM timeline.",
        },
        {
          title: "Carrier-Grade Indian Telecom Infrastructure",
          description: "Provisioned over licensed Vodafone Idea and Tata Teleservices interconnects with DoT KYC and TRAI DLT guidance.",
        },
        {
          title: "Custom Software & Integration Option",
          description: "When your business does need custom ERP or webhook integrations, Hanva's own software engineering team can build them seamlessly.",
        },
      ]}
      faqs={[
        {
          question: "When should a business choose Hanva over a CPaaS like Kaleyra?",
          answer: "Choose Hanva when you want ready-to-use cloud telephony, multi-level IVR, progressive auto-dialing, and a built-in telecalling CRM without building custom agent interfaces over raw APIs.",
        },
        {
          question: "Does Hanva support WhatsApp Business templates?",
          answer: "Yes. Hanva integrates with authorized WhatsApp Business Solution Providers (BSPs) so teams can send approved templates and brochures after calls.",
        },
        {
          question: "How is Hanva priced?",
          answer: "Contact us for pricing via WhatsApp (+91 8423711043) or our enquiry page for a tailored quote.",
        },
      ]}
      schemaData={kaleyraCompareSchema}
    />
  );
}
