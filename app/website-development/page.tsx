import { ServiceLayout } from "@/components/shared/service-layout";

export const metadata = {
  title: "Website Development Company India — Business & Corporate Websites",
  description:
    "Hanva Technologies is a website development company in India engineering fast, mobile-first corporate websites, business websites, and custom SEO-ready web experiences.",
  alternates: {
    canonical: "https://www.hanva.in/website-development/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.hanva.in/website-development/",
    siteName: "Hanva Technologies",
    title: "Website Development Company India | Hanva Technologies",
    description:
      "Corporate websites, business websites, and conversion-focused web development with built-in technical SEO.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "Hanva Website Development Services" }],
  },
};

export default function WebsiteDevelopmentPage() {
  return (
    <ServiceLayout
      categoryBadge="Web Engineering • India & Global"
      title="Website Development Services Engineered for Trust and Conversions"
      subtitle="Build a credible, fast-loading corporate or business website structured around real customer journeys, mobile usability, technical SEO, and measurable lead capture."
      problemStatement="Many Indian businesses spend money on generic brochure templates that load slowly, look identical to competitors, fail mobile Core Web Vitals, and never convert visitors into phone calls or WhatsApp enquiries."
      solutionOverview="Hanva Technologies combines custom UI architecture, responsive frontend development, conversion strategy, and foundational technical SEO under one engineering team—so your website establishes authority and generates qualified enquiries."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Website Development" },
      ]}
      whatsappMessage="Hello Hanva Team, I am interested in Website Design & Development services for my business."
      contextRef="/website-development/"
      serviceType="Website Design and Development Company India"
      canonicalUrl="https://www.hanva.in/website-development/"
      deliverables={[
        {
          tag: "Corporate Websites",
          title: "Custom Brand & Corporate Web Architecture",
          description: "Distinctive visual hierarchy, clear positioning, and authentic company credibility built without generic template clutter.",
        },
        {
          tag: "Conversion UX",
          title: "Lead Capture, WhatsApp & Enquiry Journeys",
          description: "Structured enquiry forms, click-to-call actions, and prefilled WhatsApp routing designed to reduce drop-offs.",
        },
        {
          tag: "Responsive Build",
          title: "Desktop, Tablet & Smartphone Optimization",
          description: "Adaptive typography, crisp layouts, accessible touch targets, and cross-browser verification.",
        },
        {
          tag: "Technical SEO",
          title: "Search-Ready Structure, Metadata & Schema",
          description: "Clean URLs, semantic HTML headings, XML sitemaps, canonical tags, Open Graph, and JSON-LD schema baked in from day one.",
        },
        {
          tag: "Performance",
          title: "Fast Page Loads & Image Optimization",
          description: "Zero layout shifts, properly sized media assets, and restrained JavaScript for quick mobile rendering.",
        },
        {
          tag: "Ecosystem Sync",
          title: "CRM, Telephony & Analytics Readiness",
          description: "Clean integration readiness with Hanva CRM, consent-aware analytics events, and enquiry routing.",
        },
      ]}
      stages={[
        { step: "01. DISCOVERY", title: "Brand Positioning & Sitemap", description: "Map your services, target buyer questions, and priority enquiry actions." },
        { step: "02. WIREFRAME & UI", title: "Visual System & Messaging", description: "Design high-clarity page layouts, project showcases, and responsive navigation." },
        { step: "03. BUILD & SEO", title: "Full-Stack Implementation", description: "Develop clean frontend code, enquiry forms, metadata, and structured schema." },
        { step: "04. QA & LAUNCH", title: "Device, Link & Speed Checks", description: "Verify responsive viewports, broken links, accessibility contrast, and launch readiness." },
      ]}
      suitableCustomers={[
        { audience: "Growth Businesses", title: "Credible Corporate Redesigns", description: "Replacing dated brochure sites with modern platforms that showcase real work." },
        { audience: "Finance, IT & Services", title: "Lead-Driven Service Brands", description: "Captures qualified enquiries via Google Search, LinkedIn, and Google Ads landing pages." },
        { audience: "Hospitality & Travel", title: "Booking & Experience Showcases", description: "High-trust visual websites guiding visitors cleanly to bookings and WhatsApp concierge." },
      ]}
      portfolioExamples={[
        {
          slug: "bankscart",
          name: "BanksCart",
          industry: "Financial Technology",
          domain: "bankscart.com",
          description: "Multi-bank loan comparison website featuring interactive calculator UX and categorized financial products.",
          image: "/images/portfolio/bankscart-desktop.webp",
        },
        {
          slug: "vertex-it-technologies",
          name: "Vertex IT Technologies",
          industry: "Career & Technology Training",
          domain: "vertexittechnologies.com",
          description: "Outcome-focused corporate training website in Bengaluru with structured career paths and mobile enquiry flow.",
          image: "/images/portfolio/vertex-it-desktop.webp",
        },
        {
          slug: "g7-hotels",
          name: "G7 Hotels",
          industry: "Hospitality",
          domain: "g7hotels.in",
          description: "Luxury hotel digital showcase integrating suite discovery, dining highlights, and room search widgets.",
          image: "/images/portfolio/g7-hotels-desktop.webp",
        },
      ]}
      relatedLinks={[
        { title: "SEO Services India", description: "Pair your website build with ongoing organic search growth.", href: "/seo-services/" },
        { title: "E-commerce Development", description: "Launch custom online stores and D2C/B2B ordering catalogs.", href: "/ecommerce-development/" },
        { title: "Web Application Development", description: "Need authenticated portals or internal operational apps?", href: "/software-development/web-application-development/" },
      ]}
      faqs={[
        {
          question: "Do you build websites with SEO included?",
          answer: "Yes. Every website developed by Hanva Technologies includes clean URL structure, unique page titles and meta descriptions, XML sitemap readiness, mobile responsiveness, and structured Schema.org foundations.",
        },
        {
          question: "How is custom website development priced?",
          answer: "Contact us for pricing tailored to page count, custom design requirements, copy/portfolio organization, and form or CRM integrations.",
        },
        {
          question: "Can we connect our website enquiry forms to WhatsApp and CRM?",
          answer: "Yes. We implement structured WhatsApp enquiry handoffs alongside validated form endpoints compatible with Hanva CRM.",
        },
        {
          question: "What types of websites does Hanva Technologies Pvt. Ltd. build?",
          answer: "We build corporate B2B websites, service-business lead-generation sites, product showcase sites, and custom e-commerce or client portal web applications.",
        },
        {
          question: "Will our website be mobile-friendly and fast on Indian networks?",
          answer: "Yes. Every site is engineered responsive-first with compressed WebP assets, clean semantic HTML, and lightweight client bundles for strong mobile performance.",
        },
      ]}
    />
  );
}
