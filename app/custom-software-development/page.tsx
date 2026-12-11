import { ServiceLayout } from "@/components/shared/service-layout";

export const metadata = {
  title: "Custom Software Development Company India — Business Automation",
  description:
    "Custom software development company in India engineering bespoke web platforms, business automation systems, multi-department workflows, and API integrations.",
  alternates: {
    canonical: "https://www.hanva.in/custom-software-development/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.hanva.in/custom-software-development/",
    siteName: "Hanva Technologies",
    title: "Custom Software Development Company India | Hanva Technologies",
    description:
      "Bespoke software engineering, business automation software, internal portals, and API integrations built around your operations.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "Hanva Custom Software Development" }],
  },
};

export default function CustomSoftwareDevelopmentPage() {
  return (
    <ServiceLayout
      categoryBadge="Bespoke Software Engineering • India"
      title="Custom Software & Business Automation Development"
      subtitle="Eliminate brittle spreadsheets and disconnected point tools with bespoke software systems engineered around your operational workflows, approval rules, and reporting structure."
      problemStatement="Growing Indian enterprises often run mission-critical billing, dispatch, staff scheduling, and dealer tracking across fragile spreadsheets because generic packaged tools cannot mirror their exact business rules."
      solutionOverview="Hanva Technologies architects and builds maintainable custom software platforms, internal portals, and business automation software—alongside guidance on when our ready-to-deploy SaaS products are the faster choice."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Software Development", href: "/software-development/" },
        { label: "Custom Software Development" },
      ]}
      whatsappMessage="Hello Hanva Team, I would like to discuss a Custom Software Development project."
      contextRef="/custom-software-development/"
      serviceType="Custom Software Development Company India"
      canonicalUrl="https://www.hanva.in/custom-software-development/"
      deliverables={[
        {
          tag: "Architecture",
          title: "Workflow Discovery & Domain Modeling",
          description: "Map real operational bottlenecks, roles, and edge cases into clean relational database schemas and API contracts.",
        },
        {
          tag: "Operations Systems",
          title: "Custom Portals & Internal Dashboards",
          description: "Role-authenticated portals for operations teams, branch managers, finance approvals, and field coordination.",
        },
        {
          tag: "Automation",
          title: "Business Process & Notification Automation",
          description: "Automate repetitive status handoffs, invoice formatting, audit logging, and scheduled executive summaries.",
        },
        {
          tag: "Integrations",
          title: "Telephony, WhatsApp & Payment Bridges",
          description: "Connect your software reliably with payment gateways, WhatsApp Business APIs, cloud telephony, and ERPs.",
        },
        {
          tag: "Security & Access",
          title: "Role-Based Access & Tenant Isolation",
          description: "Implement strict authorization checks, server-side input validation, and structured audit trails.",
        },
        {
          tag: "Support",
          title: "Documentation, Deployment & AMC",
          description: "Clean production handover, administrator training, and ongoing feature iteration support.",
        },
      ]}
      stages={[
        { step: "01. DISCOVERY", title: "Operational Blueprinting", description: "Audit existing processes, spreadsheets, and third-party dependencies." },
        { step: "02. ARCHITECTURE", title: "Database & UI Specification", description: "Lock data models, user permissions, and sprint deliverables." },
        { step: "03. ENGINEERING", title: "Iterative Milestone Builds", description: "Deliver tested software modules with transparent stakeholder walkthroughs." },
        { step: "04. DEPLOYMENT", title: "QA, Onboarding & Support", description: "Validate access controls, migrate baseline records, and support production launch." },
      ]}
      suitableCustomers={[
        { audience: "Mid-Market Enterprises", title: "Companies Outgrowing Excel", description: "Turning multi-sheet approvals, dispatch logs, and billing into a single reliable system." },
        { audience: "Service & Finance Teams", title: "Custom Intake & Operations Portals", description: "Document verification, customer onboarding, and internal SLA management." },
        { audience: "Multi-System Organizations", title: "Unified Integration Layers", description: "Bridging website forms, telephony systems, accounting tools, and reporting consoles." },
      ]}
      portfolioExamples={[
        {
          slug: "bankscart",
          name: "BanksCart",
          industry: "Financial Technology",
          domain: "bankscart.com",
          description: "Custom multi-bank eligibility interface, rate comparisons, and EMI calculation workflows.",
          image: "/images/portfolio/bankscart-desktop.webp",
        },
        {
          slug: "kankoni-finsol",
          name: "Kankoni FinSol",
          industry: "Financial Services",
          domain: "kankonifinsol.com",
          description: "Interactive loan comparison tools, EMI calculators, and multi-channel advisory routing.",
          image: "/images/portfolio/kankoni-finsol-desktop.webp",
        },
        {
          slug: "vertex-it-technologies",
          name: "Vertex IT Technologies",
          industry: "Career & Technology",
          domain: "vertexittechnologies.com",
          description: "Structured curriculum portals, job listings, and placement workflow presentation.",
          image: "/images/portfolio/vertex-it-desktop.webp",
        },
      ]}
      relatedLinks={[
        { title: "CRM Software Development", description: "Bespoke CRM/ERP systems engineered around your exact pipelines.", href: "/crm-development/" },
        { title: "SaaS Product Development", description: "Multi-tenant product engineering for founders and commercial platforms.", href: "/saas-product-development/" },
        { title: "Explore Hanva's Ready SaaS", description: "Evaluate Hanva CRM, Salon Software, and Restaurant POS.", href: "/products/" },
      ]}
      guides={[
        {
          title: "Guide: SaaS vs Custom CRM & ERP",
          description: "Evaluate off-the-shelf SaaS speed vs custom software control and long-term ownership.",
          href: "/resources/saas-vs-custom-crm-erp-guide/",
        },
        {
          title: "Guide: Software Development Cost Factors",
          description: "Six architectural scope drivers behind bespoke software development estimates.",
          href: "/resources/software-development-cost-factors/",
        },
      ]}
      faqs={[
        {
          question: "How do we decide between Hanva's SaaS products and custom software development?",
          answer: "If your requirements fit our ready-to-deploy Hanva CRM, Salon Software, or Restaurant POS workflows, SaaS is faster to adopt. If you need proprietary business logic, specialized industry compliance, or deep ERP integrations, Custom Software Development is the right fit.",
        },
        {
          question: "What types of custom software does Hanva Technologies Pvt. Ltd. build?",
          answer: "We engineer internal operations portals, custom CRM and ERP modules, client/partner web portals, workflow automation bridges, and database-driven business applications.",
        },
        {
          question: "Can custom software connect to our existing accounting, ERP, or website forms?",
          answer: "Yes. Our engineering team designs REST APIs, webhooks, and data synchronization layers to connect website lead forms, telephony systems, and accounting or inventory tools.",
        },
        {
          question: "Do you provide post-launch support and maintenance?",
          answer: "Yes. Every delivery includes production handover, administrator training, and optional ongoing maintenance and feature iteration support.",
        },
        {
          question: "How is custom software development priced?",
          answer: "Contact us for pricing. Every custom project is scoped cleanly after a discovery discussion based on module complexity and integration requirements.",
        },
      ]}
    />
  );
}
