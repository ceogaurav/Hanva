import { ServiceLayout } from "@/components/shared/service-layout";

export const metadata = {
  title: "CRM Software Development Company India — Custom CRM & ERP",
  description:
    "CRM software development and bespoke ERP engineering by Hanva Technologies: custom pipelines, approval hierarchies, dealer portals, and API/telephony integration.",
  alternates: {
    canonical: "https://www.hanva.in/crm-development/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.hanva.in/crm-development/",
    siteName: "Hanva Technologies",
    title: "CRM Software Development Company India | Hanva Technologies",
    description: "Bespoke CRM software development tailored to custom pipelines, approvals, and integrations.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "Hanva CRM Software Development" }],
  },
};

export default function CrmDevelopmentPage() {
  return (
    <ServiceLayout
      categoryBadge="Bespoke CRM & ERP Engineering"
      title="CRM Software Development Tailored to Your Exact Business Workflow"
      subtitle="Build a custom CRM or internal operations platform around your proprietary lead stages, pricing approvals, dealer networks, and reporting hierarchy."
      problemStatement="Businesses with multi-tier approvals, territory quotas, specialized KYC stages, or distributor ordering often waste months trying to bend rigid off-the-shelf CRMs around their operations."
      solutionOverview="Having built our own multi-tenant Hanva CRM platform, our engineering team builds bespoke CRM/ERP software from the ground up—or advises honestly when our ready SaaS Hanva CRM is the faster fit."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Software Development", href: "/software-development/" },
        { label: "CRM Development" },
      ]}
      whatsappMessage="Hello Hanva Team, I would like to enquire about Custom CRM Software Development."
      contextRef="/crm-development/"
      serviceType="CRM Software Development and Custom Business Automation"
      canonicalUrl="https://www.hanva.in/crm-development/"
      deliverables={[
        { tag: "Pipeline Modeling", title: "Custom Entities & Stage Logic", description: "Model leads, opportunities, partners, documents, and post-sale onboarding around your true stages." },
        { tag: "Access Control", title: "Granular Role & Branch Permissions", description: "Enforce clean visibility rules across telecallers, field executives, managers, and leadership." },
        { tag: "Telephony & WhatsApp", title: "Embedded Calling & Messaging Bridges", description: "Connect click-to-call telephony, IVR disposition capture, and WhatsApp notifications natively." },
        { tag: "ERP Workflows", title: "Quotation, Billing & Dispatch Modules", description: "Combine sales pipelines seamlessly with inventory checks, invoicing approvals, and fulfillment tracking." },
        { tag: "Data Migration", title: "Spreadsheet & Legacy Database Import", description: "Cleanse, deduplicate, and import historical customer records smoothly during rollout." },
        { tag: "Executive Views", title: "Custom KPI & SLA Dashboards", description: "Track team responsiveness, stage aging, and branch performance without manual CSV merges." },
      ]}
      stages={[
        { step: "01. PROCESS MAP", title: "Workflow & Role Discovery", description: "Document current lead capture, approvals, and reporting gaps across departments." },
        { step: "02. DESIGN", title: "Data Model & Wireframe Lock", description: "Approve database entities, role matrix, and screen flows before coding." },
        { step: "03. BUILD & TEST", title: "Iterative Engineering & QA", description: "Ship tested modules weekly with authorization checks and integration verification." },
        { step: "04. ROLLOUT", title: "Migration, Training & Support", description: "Import baseline data, train department admins, and support team adoption." },
      ]}
      suitableCustomers={[
        { audience: "Sales & Lending Desks", title: "Multi-Stage Loan & Advisory Flows", description: "Managing application verification, bank submissions, and status updates cleanly." },
        { audience: "Distributors & OEMs", title: "Dealer & B2B Order CRMs", description: "Connecting partner portals with inside sales follow-up and credit limits." },
        { audience: "Growing Enterprises", title: "Unified CRM + ERP Portals", description: "Replacing 4–5 disconnected subscription tools with one tailored platform." },
      ]}
      portfolioExamples={[
        {
          slug: "bankscart",
          name: "BanksCart",
          industry: "Financial Technology",
          domain: "bankscart.com",
          description: "Structured loan inquiry capture and bank-partner comparison pathways designed for fintech conversion.",
          image: "/images/portfolio/bankscart-desktop.webp",
        },
        {
          slug: "kankoni-finsol",
          name: "Kankoni FinSol",
          industry: "Financial Services",
          domain: "kankonifinsol.com",
          description: "Multi-product financial inquiry funnel uniting digital eligibility intake with relationship-manager workflows.",
          image: "/images/portfolio/kankoni-finsol-desktop.webp",
        },
      ]}
      relatedLinks={[
        { title: "Hanva CRM (Ready SaaS)", description: "Need an immediate CRM with built-in IVR & WhatsApp? Explore Hanva CRM.", href: "/products/crm/" },
        { title: "Custom Software Development", description: "Broader automation, web portals, and enterprise system engineering.", href: "/custom-software-development/" },
        { title: "SaaS Product Development", description: "Turn domain expertise into a commercial multi-tenant SaaS product.", href: "/saas-product-development/" },
      ]}
      guides={[
        {
          title: "Guide: Custom CRM Architecture & Rollout",
          description: "Entities, RBAC hierarchies, telephony APIs, and legacy spreadsheet migration.",
          href: "/resources/custom-crm-development-guide/",
        },
        {
          title: "Guide: SaaS vs Custom CRM & ERP",
          description: "Compare packaged SaaS time-to-value against bespoke CRM control.",
          href: "/resources/saas-vs-custom-crm-erp-guide/",
        },
      ]}
      faqs={[
        {
          question: "When should we choose Custom CRM Development vs Hanva CRM SaaS?",
          answer: "Choose Hanva CRM (/products/crm/) when you want rapid deployment for inside sales, telecalling, IVR, and WhatsApp follow-ups. Choose Custom CRM Development when your business relies on bespoke underwriting stages, multi-company ERP workflows, or proprietary data models.",
        },
        {
          question: "Can custom CRM platforms integrate with cloud telephony, IVR, and WhatsApp?",
          answer: "Yes. We build custom webhook and API connectors for cloud telephony C2C calling, IVR event logging, and authorized WhatsApp Business Solution Provider (BSP) templates.",
        },
        {
          question: "Do you migrate our existing Excel or Google Sheets lead data?",
          answer: "Yes. We audit existing spreadsheets, normalize phone numbers and status columns, remove duplicates, and import baseline records cleanly into the new database.",
        },
        {
          question: "Who owns the source code and database of a custom CRM?",
          answer: "Custom CRM engineering projects include clean production handover, administrator training, and full documentation as defined in your project agreement.",
        },
        {
          question: "How is CRM software development priced?",
          answer: "Contact us for pricing after a short scoping discussion covering user roles, custom modules, and third-party API integrations.",
        },
      ]}
    />
  );
}
