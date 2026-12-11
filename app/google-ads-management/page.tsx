import { ServiceLayout } from "@/components/shared/service-layout";

export const metadata = {
  title: "Google Ads Management Services India — Performance Marketing Agency",
  description:
    "Google Ads management services and performance marketing campaigns focused on high-intent search queries, negative keyword discipline, and clean lead conversion tracking.",
  alternates: {
    canonical: "https://www.hanva.in/google-ads-management/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.hanva.in/google-ads-management/",
    siteName: "Hanva Technologies",
    title: "Google Ads Management Services India | Hanva Technologies",
    description: "Structured Google Search campaigns, negative keyword hygiene, and landing-page conversion optimization.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "Hanva Google Ads Management Services" }],
  },
};

export default function GoogleAdsManagementPage() {
  return (
    <ServiceLayout
      categoryBadge="Paid Acquisition • Google Ads"
      title="Google Ads & Performance Marketing Built for Qualified Leads"
      subtitle="Capture active commercial demand across India with tightly structured Search campaigns, disciplined negative keyword filtering, and dedicated enquiry landing pages."
      problemStatement="Broad-match keywords, unmonitored search terms, and routing ad clicks to cluttered homepages quickly drain monthly budgets without delivering sales-ready leads."
      solutionOverview="Hanva manages Google Ads alongside conversion-focused landing pages and CRM/telephony attribution—so every rupee targets verified commercial intent rather than vanity impressions."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Digital Marketing", href: "/digital-marketing/" },
        { label: "Google Ads Management" },
      ]}
      whatsappMessage="Hello Hanva Team, I would like to enquire about Google Ads Management and Lead Generation services."
      contextRef="/google-ads-management/"
      serviceType="Google Ads Management and Performance Marketing Agency India"
      canonicalUrl="https://www.hanva.in/google-ads-management/"
      deliverables={[
        { tag: "Campaign Architecture", title: "Intent-Segmented Search Ad Groups", description: "Group exact and phrase commercial keywords cleanly by product, service, and city focus." },
        { tag: "Spend Protection", title: "Negative Keyword & Search Term Audits", description: "Systematically block irrelevant informational queries and low-value clicks." },
        { tag: "Landing Alignment", title: "Dedicated Enquiry Landing Optimization", description: "Ensure ad headlines match landing pages featuring clear WhatsApp, call, and consultation forms." },
        { tag: "Tracking Hygiene", title: "Consent-Aware Conversion Instrumentation", description: "Separate true form/CRM milestones from raw link clicks for honest optimization." },
        { tag: "Ad Copy & Extensions", title: "Clear Commercial Messaging & Sitelinks", description: "Write grounded ad copy, call extensions, and callouts without exaggerated promises." },
        { tag: "Reporting", title: "Spend, CPC & Enquiry Visibility", description: "Transparent monthly reviews of spend efficiency, search terms, and next adjustments." },
      ]}
      stages={[
        { step: "01. STRATEGY", title: "Margin & Demand Assessment", description: "Review target services, competitive CPCs, geographic focus, and realistic monthly spend." },
        { step: "02. BUILD", title: "Ad Groups, Exclusions & Landing QA", description: "Configure campaigns, negative lists, ad assets, and landing page CTAs." },
        { step: "03. PILOT LAUNCH", title: "Controlled Budget Monitoring", description: "Start with disciplined budgets and frequent early search-term pruning." },
        { step: "04. ITERATE", title: "Refine Copy, Bids & Conversion Rate", description: "Scale high-converting ad groups based on qualified sales-desk feedback." },
      ]}
      suitableCustomers={[
        { audience: "B2B & SaaS", title: "Demo & Software Enquiry Funnels", description: "Capturing high-intent software and service searches across India." },
        { audience: "Local & Regional Services", title: "City-Focused Lead Generation", description: "Targeting Bengaluru, Mumbai, Delhi NCR, Hyderabad, Pune, or pan-India buyers." },
        { audience: "E-commerce Brands", title: "Commercial Product Search", description: "Connecting product searchers directly to focused collection and retail pages." },
      ]}
      portfolioExamples={[
        {
          slug: "kankoni-finsol",
          name: "Kankoni FinSol",
          industry: "Financial Services",
          domain: "kankonifinsol.com",
          description: "High-intent conversion landing structure combining direct phone calls, eligibility checks, and WhatsApp expert chat.",
          image: "/images/portfolio/kankoni-finsol-desktop.webp",
        },
        {
          slug: "vertex-it-technologies",
          name: "Vertex IT Technologies",
          industry: "Career & Technology Training",
          domain: "vertexittechnologies.com",
          description: "Direct course inquiry funnels and counsellor WhatsApp routing designed for campaign traffic.",
          image: "/images/portfolio/vertex-it-desktop.webp",
        },
      ]}
      relatedLinks={[
        { title: "SEO Services India", description: "Build durable organic rankings alongside Google Ads.", href: "/seo-services/" },
        { title: "Social Media Marketing", description: "Coordinate retargeting credibility and brand presence across Meta and social channels.", href: "/social-media-marketing/" },
        { title: "Hanva CRM", description: "Capture and call Google Ads leads promptly from one telecalling workspace.", href: "/products/crm/" },
      ]}
      guides={[
        {
          title: "Guide: SEO vs Google Ads for SMBs",
          description: "Decide when to launch Google Search ads vs investing in long-term organic SEO.",
          href: "/resources/seo-vs-google-ads-for-smbs/",
        },
      ]}
      faqs={[
        {
          question: "Do we pay Google directly for ad spend?",
          answer: "Yes. Your advertising budget is billed directly by Google Ads to your business account, keeping media spend completely separate from management fees.",
        },
        {
          question: "Do you promise a guaranteed number of leads or fixed cost per lead?",
          answer: "No. Ad auctions, competition, and buyer intent vary by market and budget. We commit to rigorous keyword filtering, strong landing-page UX, and transparent reporting.",
        },
        {
          question: "Can you build or optimize dedicated landing pages for Google Ads?",
          answer: "Yes. Because our web engineering team works alongside our performance marketers, we can create fast, message-matched landing pages with clean WhatsApp and form conversion tracking.",
        },
        {
          question: "How do you reduce wasted spend on irrelevant searches?",
          answer: "We structure tightly themed ad groups, use exact/phrase match strategies where appropriate, maintain negative keyword lists, and review search term reports regularly.",
        },
        {
          question: "How is Google Ads management priced?",
          answer: "Contact us for pricing tailored to campaign count, geographic reach, and landing-page support requirements.",
        },
      ]}
    />
  );
}
