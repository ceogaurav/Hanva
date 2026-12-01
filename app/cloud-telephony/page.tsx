import { ServiceLayout } from "@/components/shared/service-layout";

export const metadata = {
  title: "Cloud Telephony Provider India — IVR, Auto Dialer & Call Automation",
  description:
    "Cloud telephony provider in India delivering business IVR software, automated calling systems, telecalling CRM integration, and carrier-backed voice automation.",
  alternates: {
    canonical: "https://www.hanva.in/cloud-telephony/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.hanva.in/cloud-telephony/",
    siteName: "Hanva Technologies",
    title: "Cloud Telephony Provider India — IVR & Auto Dialers | Hanva Technologies",
    description: "Business cloud telephony, smart multi-level IVR software, auto dialers, and telecalling CRM integration.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "Hanva Cloud Telephony Provider India" }],
  },
};

export default function CloudTelephonyServicePage() {
  return (
    <ServiceLayout
      categoryBadge="Communication Automation • India"
      title="Cloud Telephony, Smart IVR & Business Calling Automation"
      subtitle="Connect sales, support, and branch teams across India with carrier-backed virtual numbers, multi-level IVR routing, automated dialers, and native CRM call logging."
      problemStatement="Unrecorded agent mobile calls, missed inbound enquiries, and hardware PBX bottlenecks prevent managers from knowing which marketing campaigns generate real conversations."
      solutionOverview="Hanva deploys integrated cloud telephony, IVR software, auto dialers, and telecalling CRM setups provisioned with Vi Business and Tata Teleservices DIDs under TRAI DLT compliance."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Products", href: "/products/" },
        { label: "Cloud Telephony" },
      ]}
      whatsappMessage="Hello Hanva Team, I would like to enquire about Cloud Telephony, IVR, and Auto Dialer solutions."
      contextRef="/cloud-telephony/"
      serviceType="Cloud Telephony Provider and Business Calling Automation India"
      canonicalUrl="https://www.hanva.in/cloud-telephony/"
      deliverables={[
        { tag: "Virtual PBX & DIDs", title: "Cloud Calling & Virtual Numbers", description: "Provision regional DIDs and 1800 toll-free numbers that route calls across distributed agent phones cleanly." },
        { tag: "IVR Software", title: "Multi-Level Smart Voice Menus", description: "Configure department menus, business-hour greetings, holiday rules, and instant missed-call capture." },
        { tag: "Auto Dialers", title: "Outbound Dialing & Campaign Queues", description: "Equip inside sales and telecalling desks with progressive dialing queues and disposition tracking." },
        { tag: "Telecalling CRM", title: "Click-to-Call & Recording Sync", description: "Unite calling directly inside Hanva CRM so agents see caller history and recordings in one timeline." },
        { tag: "Compliance", title: "DoT KYC & TRAI DLT Structuring", description: "Provision voice channels in line with Indian telecom KYC norms and DLT header/template standards." },
        { tag: "Billing Clarity", title: "Transparent Pulse & Seat Scoping", description: "Evaluate call volume requirements clearly with our Bengaluru telecom team. Contact us for pricing." },
      ]}
      stages={[
        { step: "01. ASSESSMENT", title: "Call Volume & Routing Audit", description: "Map inbound/outbound concurrency, agent locations, and IVR department trees." },
        { step: "02. KYC & PROVISION", title: "Number Allocation & DLT Check", description: "Complete statutory corporate KYC and assign dedicated virtual or toll-free numbers." },
        { step: "03. CONFIGURE", title: "IVR Flows, Dialers & CRM Bridge", description: "Set up prompts, agent extensions, recording retention, and Hanva CRM linkage." },
        { step: "04. GO-LIVE", title: "Test Calls & Team Onboarding", description: "Verify audio quality, failover rules, and manager reporting dashboards." },
      ]}
      suitableCustomers={[
        { audience: "Sales & Telecalling", title: "High-Velocity Inside Sales Desks", description: "Real estate, education, lending, and B2B teams calling inbound campaign leads." },
        { audience: "Support & Operations", title: "Centralized Customer Care", description: "Routing customer calls smoothly by city, language, or support queue." },
        { audience: "Multi-Branch Firms", title: "Distributed Office Presence", description: "Unifying branch phone numbers with central call recording and CRM logs." },
      ]}
      relatedLinks={[
        { title: "Cloud Telephony Product Spec", description: "Review detailed technical specs for Hanva Cloud Telephony & PBX.", href: "/products/cloud-telephony/" },
        { title: "Smart IVR Software", description: "Explore multi-level IVR routing capabilities and call flows.", href: "/products/ivr-system/" },
        { title: "Auto Dialer Software", description: "See progressive and predictive dialing modules for outbound sales.", href: "/products/auto-dialer/" },
      ]}
      guides={[
        {
          title: "Guide: Cloud Telephony vs Traditional PBX",
          description: "Compare cloud voice agility against legacy on-premise hardware maintenance.",
          href: "/resources/cloud-telephony-vs-traditional-pbx/",
        },
        {
          title: "Guide: TRAI DLT Compliance Handbook",
          description: "Navigate Indian telecom KYC, entity registration, and sender compliance cleanly.",
          href: "/resources/dlt-compliance-guide/",
        },
      ]}
      faqs={[
        {
          question: "Can Cloud Telephony integrate directly with Hanva CRM?",
          answer: "Yes. Hanva Cloud Telephony integrates natively with Hanva CRM for one-click calling, automated CDR logging, and call recording playback.",
        },
        {
          question: "How is Cloud Telephony pricing calculated?",
          answer: "Contact us for pricing or estimate your calling structure using our Voice Pulse Calculator (/pricing/calculator/). Plans depend on seat count and monthly minute volume.",
        },
      ]}
    />
  );
}
