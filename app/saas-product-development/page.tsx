import { ServiceLayout } from "@/components/shared/service-layout";

export const metadata = {
  title: "SaaS Product Development Company India — Multi-Tenant Platforms",
  description:
    "SaaS development company in India helping founders and businesses engineer multi-tenant cloud software, RBAC workspaces, subscription readiness, and clean MVPs.",
  alternates: {
    canonical: "https://www.hanva.in/saas-product-development/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.hanva.in/saas-product-development/",
    siteName: "Hanva Technologies",
    title: "SaaS Product Development Company India | Hanva Technologies",
    description: "Multi-tenant SaaS engineering, tenant isolation, role-based access, and MVP-to-scale delivery.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "Hanva SaaS Product Development" }],
  },
};

export default function SaasProductDevelopmentPage() {
  return (
    <ServiceLayout
      categoryBadge="SaaS Engineering • Multi-Tenant Systems"
      title="SaaS Product Development Engineered for Real Multi-Tenant Scale"
      subtitle="Partner with an engineering team that operates its own commercial SaaS suite—translating your product vision into secure tenant isolation, clean UX, and maintainable code."
      problemStatement="Many outsourced SaaS MVPs bolt multi-tenancy on as an afterthought, creating cross-tenant security risks, brittle permissions, and expensive rewrites before enterprise customers can safely onboard."
      solutionOverview="Having designed and shipped our own SaaS products (Hanva CRM, Hanva Salon Software, and Hanva Restaurant POS), Hanva helps founders and B2B organizations build disciplined SaaS products from architecture through launch."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Software Development", href: "/software-development/" },
        { label: "SaaS Product Development" },
      ]}
      whatsappMessage="Hello Hanva Team, I would like to discuss a SaaS Product Development project."
      contextRef="/saas-product-development/"
      serviceType="SaaS Development Company India"
      canonicalUrl="https://www.hanva.in/saas-product-development/"
      deliverables={[
        { tag: "Tenant Isolation", title: "Multi-Tenant Data & Auth Architecture", description: "Strict workspace scoping, organization membership models, and row-level authorization discipline." },
        { tag: "MVP Scoping", title: "Prioritized First-Release Roadmaps", description: "Scope high-value customer workflows cleanly so your first release ships reliably without feature bloat." },
        { tag: "Web & APIs", title: "Full-Stack Workspace & REST APIs", description: "Responsive customer dashboards, background job orchestration, and documented partner webhooks." },
        { tag: "Admin & Governance", title: "Audit Logs, Onboarding & Role Controls", description: "Equip your team with structured admin visibility, activity trails, and role-based permissions." },
        { tag: "Commerce Readiness", title: "Plan Tiers & Subscription Hooks", description: "Clean billing abstractions ready for Indian GST invoicing and payment gateway integration." },
        { tag: "Launch Hygiene", title: "Security & Quality Gate Verification", description: "Static checks, dependency auditing, input sanitization, and staging validation prior to release." },
      ]}
      stages={[
        { step: "01. PRODUCT", title: "MVP & Domain Definition", description: "Define tenant hierarchy, user personas, and core first-release capabilities." },
        { step: "02. ARCHITECTURE", title: "Security, Schema & UI Blueprint", description: "Design tenant isolation boundaries, API contracts, and workspace layouts." },
        { step: "03. BUILD", title: "Iterative Feature Sprints", description: "Build and demo working milestones with strict TypeScript and lint hygiene." },
        { step: "04. LAUNCH", title: "Staging Verification & Handover", description: "Run security checks, cross-device QA, and production deployment preparation." },
      ]}
      suitableCustomers={[
        { audience: "Startup Founders", title: "Commercial SaaS Launches", description: "Building a reliable B2B or vertical SaaS MVP ready for paying customers." },
        { audience: "Domain Operators", title: "Productizing Industry Workflows", description: "Turning internal operational knowledge into licensable cloud software." },
        { audience: "Enterprise Groups", title: "Franchise & Partner Platforms", description: "Deploying isolated workspaces for independent dealers, clinics, or outlets." },
      ]}
      portfolioExamples={[
        {
          slug: "bankscart",
          name: "BanksCart",
          industry: "Financial Technology Platform",
          domain: "bankscart.com",
          description: "High-clarity multi-vertical comparison interface structured for scale across loan and credit lines.",
          image: "/images/portfolio/bankscart-desktop.webp",
        },
        {
          slug: "vertex-it-technologies",
          name: "Vertex IT Technologies",
          industry: "EdTech & Training Platform",
          domain: "vertexittechnologies.com",
          description: "Modular course, job board, and career-pathway web architecture built for clarity and conversion.",
          image: "/images/portfolio/vertex-it-desktop.webp",
        },
      ]}
      relatedLinks={[
        { title: "View Hanva's Own SaaS Products", description: "See Hanva CRM, Salon Software, and Restaurant POS.", href: "/products/" },
        { title: "CRM Software Development", description: "Bespoke internal CRM and ERP platforms for single enterprises.", href: "/crm-development/" },
        { title: "API Integration & Automation", description: "Connect external APIs, webhooks, and scoped AI workflows.", href: "/software-development/api-integration-automation/" },
      ]}
      faqs={[
        {
          question: "Can we start with an architecture and MVP scoping phase?",
          answer: "Yes. We frequently begin with a concise discovery sprint to finalize data models, tenant boundaries, and milestone estimates before full-scale engineering.",
        },
        {
          question: "How do you handle multi-tenant data isolation and role-based access?",
          answer: "We design explicit tenant ownership models, server-side role-based access controls (RBAC), and verified authentication boundaries so customer organizations stay strictly isolated.",
        },
        {
          question: "Can you build subscription billing, admin portals, and customer dashboards?",
          answer: "Yes. We engineer end-to-end SaaS interfaces including tenant onboarding, super-admin consoles, usage reporting, and payment or webhook integrations as scoped.",
        },
        {
          question: "Do you support post-MVP iteration after launch?",
          answer: "Yes. After launching your core MVP, we can continue with iterative feature sprints, security hardening, and performance optimization.",
        },
        {
          question: "How is SaaS development priced?",
          answer: "Contact us for pricing tailored to MVP complexity, multi-tenancy depth, and third-party integration requirements.",
        },
      ]}
    />
  );
}
