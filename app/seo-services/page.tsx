import { ServiceLayout } from "@/components/shared/service-layout";

export const metadata = {
  title: "SEO Services India — Technical SEO & Organic Search Growth",
  description:
    "SEO company in India delivering technical SEO services, e-commerce SEO services, keyword-to-URL architecture, and transparent Search Console growth for small and growing businesses.",
  alternates: {
    canonical: "https://www.hanva.in/seo-services/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.hanva.in/seo-services/",
    siteName: "Hanva Technologies",
    title: "SEO Services India — Technical & Organic Search | Hanva Technologies",
    description: "Technical SEO services, e-commerce SEO, content architecture, and commercial search visibility across India.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "Hanva SEO Services India" }],
  },
};

export default function SeoServicesPage() {
  return (
    <ServiceLayout
      categoryBadge="Organic Search • SEO Agency India"
      title="Search Engine Optimization (SEO) Built on Sound Engineering & Search Intent"
      subtitle="Help buyers actively searching Google discover your business—through clean technical architecture, high-intent commercial pages, structured schema, and transparent reporting."
      problemStatement="Many SEO agencies rely on automated checklists, spam backlinks, or thin keyword-stuffed pages that fail to rank sustainably or attract irrelevant visitors who never enquire."
      solutionOverview="As both a software development partner and SEO company in India, Hanva treats SEO as an architecture and buyer-clarity discipline: fixing crawlability, canonicals, internal links, Schema.org markup, and conversion pathways."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Digital Marketing", href: "/digital-marketing/" },
        { label: "SEO Services" },
      ]}
      whatsappMessage="Hello Hanva Team, I would like to enquire about SEO Services for my business website."
      contextRef="/seo-services/"
      serviceType="SEO Company and Technical SEO Services India"
      canonicalUrl="https://www.hanva.in/seo-services/"
      deliverables={[
        {
          tag: "Technical SEO",
          title: "Crawlability, Canonicals & Core Web Vitals",
          description: "Audit XML sitemaps, robots.txt, redirect hygiene, mobile rendering, duplicate meta tags, and loading stability.",
        },
        {
          tag: "Keyword Architecture",
          title: "Commercial Intent-to-URL Mapping",
          description: "Assign distinct commercial keywords cleanly to dedicated service, product, or collection URLs without cannibalization.",
        },
        {
          tag: "On-Page & Schema",
          title: "Titles, Headings & JSON-LD Markup",
          description: "Craft clear metadata, clean H1–H3 semantic hierarchy, and accurate Organization, Service, FAQ, and Breadcrumb schemas.",
        },
        {
          tag: "E-commerce & Local SEO",
          title: "Catalog Taxonomy & Indian City Visibility",
          description: "Structure product collections for e-commerce SEO alongside authentic Indian regional pages and GBP guidance.",
        },
        {
          tag: "Content Strategy",
          title: "Buying Guides & Decision Resources",
          description: "Create authoritative resource guides and comparison pages addressing real prospect evaluation questions.",
        },
        {
          tag: "Enquiry Alignment",
          title: "Traffic-to-Enquiry Conversion Hygiene",
          description: "Ensure organic landing pages connect cleanly to WhatsApp, phone, and enquiry forms tracked via consent-aware events.",
        },
      ]}
      stages={[
        { step: "01. TECHNICAL AUDIT", title: "Indexation & UX Baseline", description: "Inspect Search Console health, URL structure, page speed, and ranking gaps." },
        { step: "02. ARCHITECTURE", title: "Intent & Internal Link Plan", description: "Map commercial keyword clusters to dedicated canonical service and product pages." },
        { step: "03. IMPLEMENTATION", title: "On-Page, Schema & Content", description: "Deploy code-level SEO improvements, copy rewrites, and structured data." },
        { step: "04. MONITORING", title: "Transparent Search Console Reviews", description: "Track impression/click trends and refine underperforming landing pages honestly." },
      ]}
      suitableCustomers={[
        { audience: "Small & Medium Businesses", title: "Service & B2B Firms", description: "Looking for an accountable SEO partner without exaggerated ranking promises." },
        { audience: "D2C & Online Retail", title: "E-commerce Brands", description: "Improving category structure, product discoverability, and technical crawl health." },
        { audience: "SaaS & Multi-City", title: "Software & Enterprise Platforms", description: "Capturing commercial-intent search queries across Indian metros and global regions." },
      ]}
      portfolioExamples={[
        {
          slug: "bankscart",
          name: "BanksCart",
          industry: "Financial Technology",
          domain: "bankscart.com",
          description: "Financial comparison metadata, structured loan hubs, and FAQ hierarchy aligned with borrower search intent.",
          image: "/images/portfolio/bankscart-desktop.webp",
        },
        {
          slug: "kankoni-finsol",
          name: "Kankoni FinSol",
          industry: "Financial Services",
          domain: "kankonifinsol.com",
          description: "Structured loan product navigation, regional clarity, and clean semantic on-page foundations.",
          image: "/images/portfolio/kankoni-finsol-desktop.webp",
        },
        {
          slug: "notequal",
          name: "Not Equal",
          industry: "E-commerce Retail",
          domain: "notequal.store",
          description: "Collection-level e-commerce taxonomy and clean retail search indexing across menswear categories.",
          image: "/images/portfolio/notequal-desktop.webp",
        },
      ]}
      relatedLinks={[
        { title: "Website Development Services", description: "Need a fresh SEO-ready website foundation?", href: "/website-development/" },
        { title: "Google Ads Management", description: "Combine compounding SEO with immediate Search campaign traffic.", href: "/google-ads-management/" },
        { title: "Digital Marketing Hub", description: "View full-funnel search and social acquisition services.", href: "/digital-marketing/" },
      ]}
      guides={[
        {
          title: "Guide: Local SEO for Indian Businesses",
          description: "GBP storefront vs service-area rules, NAP hygiene & regional pages without doorway abuse.",
          href: "/resources/local-seo-guide-for-businesses/",
        },
        {
          title: "Guide: SEO vs Google Ads for SMBs",
          description: "Decide when to prioritize organic search assets vs immediate Search ads.",
          href: "/resources/seo-vs-google-ads-for-smbs/",
        },
      ]}
      faqs={[
        {
          question: "Do you guarantee first-page Google rankings or exact traffic percentages?",
          answer: "No. Search rankings are controlled by Google's algorithms and competition, so fixed ranking guarantees are unrealistic. We guarantee disciplined technical SEO execution, clean architecture, and transparent Search Console reporting.",
        },
        {
          question: "Do you handle technical SEO fixes directly in code?",
          answer: "Yes. Because Hanva is an engineering team as well as a digital marketing partner, we can implement canonicals, schema, sitemaps, and responsive fixes directly when working on your codebase.",
        },
        {
          question: "What does an SEO engagement with Hanva Technologies Pvt. Ltd. include?",
          answer: "Engagements cover technical SEO audits, Search Console indexing/canonical fixes, keyword-to-URL mapping, high-intent landing page optimization, Schema.org JSON-LD, and internal linking architecture.",
        },
        {
          question: "Do you support Local SEO and multi-city service pages?",
          answer: "Yes. We optimize Google Business Profile alignment and build authentic, helpful city/location landing pages without thin doorway duplication.",
        },
        {
          question: "How are SEO services priced?",
          answer: "Contact us for pricing tailored to your website size, industry competitiveness, and monthly technical/content scope.",
        },
      ]}
    />
  );
}
