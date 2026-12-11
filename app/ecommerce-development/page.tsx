import { ServiceLayout } from "@/components/shared/service-layout";

export const metadata = {
  title: "Ecommerce Website Development Company India — Custom Storefronts",
  description:
    "Ecommerce website development company in India building fast D2C storefronts, B2B wholesale ordering catalogs, GST-ready checkout flows, and SEO-friendly product architecture.",
  alternates: {
    canonical: "https://www.hanva.in/ecommerce-development/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.hanva.in/ecommerce-development/",
    siteName: "Hanva Technologies",
    title: "Ecommerce Website Development Company India | Hanva Technologies",
    description:
      "Custom online storefronts, catalog taxonomies, B2B/D2C checkout workflows, and e-commerce SEO foundations.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "Hanva E-commerce Development" }],
  },
};

export default function EcommerceDevelopmentPage() {
  return (
    <ServiceLayout
      categoryBadge="Digital Commerce • D2C & B2B"
      title="E-commerce Development Built for Brand Authority and Smooth Checkout"
      subtitle="Launch fast, conversion-oriented online storefronts and wholesale digital catalogs tailored to your brand aesthetics, product variants, and Indian GST fulfillment rules."
      problemStatement="Cookie-cutter storefront themes blur brand identity, load heavy scripts on mobile connections, and break down when brands need curated collections, wholesale enquiry flows, or tailored ordering experiences."
      solutionOverview="Hanva Technologies engineers mobile-first e-commerce storefronts and digital catalogs uniting editorial brand presentation with clean category SEO, fast product discovery, and dependable checkout or WhatsApp ordering."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Software Development", href: "/software-development/" },
        { label: "E-commerce Development" },
      ]}
      whatsappMessage="Hello Hanva Team, I would like to enquire about E-commerce Website Development services."
      contextRef="/ecommerce-development/"
      serviceType="Ecommerce Website Development Company India"
      canonicalUrl="https://www.hanva.in/ecommerce-development/"
      deliverables={[
        { tag: "Brand Storefront", title: "Custom Editorial & Retail UI", description: "Brand-differentiated product showcases designed for luxury retail, fashion, textiles, and lifestyle goods." },
        { tag: "Catalog Architecture", title: "Collections, Variants & Attributes", description: "Structured navigation across collections, weaves, sizes, colors, and instant catalog search." },
        { tag: "Checkout & Wholesale", title: "D2C Cart & B2B Enquiry Flows", description: "Smooth mobile cart/checkout alongside wholesale WhatsApp booking and dealer ordering portals." },
        { tag: "Tax & Invoicing", title: "Indian GST Breakdown Readiness", description: "Clean tax handling, order tracking links, and policy governance aligned with Indian commerce." },
        { tag: "E-commerce SEO", title: "Clean Category & Product Indexing", description: "Canonical product/collection URLs, semantic product headings, and optimized catalog imagery." },
        { tag: "CRM & Marketing Sync", title: "Analytics & Retention Foundations", description: "Connect ordering flows with Google Ads landing pages, social campaigns, and customer CRM follow-up." },
      ]}
      stages={[
        { step: "01. TAXONOMY", title: "Catalog & Customer Journey Scope", description: "Organize SKU attributes, collections, delivery logic, and retail vs wholesale flows." },
        { step: "02. UX DESIGN", title: "Mobile-First Storefront Layouts", description: "Craft collection hero banners, quick product cards, and distraction-free checkout." },
        { step: "03. ENGINEERING", title: "Storefront, Cart & Admin Build", description: "Develop responsive pages, variant selectors, order notifications, and SEO tags." },
        { step: "04. LAUNCH", title: "Checkout QA & Search Readiness", description: "Verify mobile browsing speed, clean metadata, and live order flows before launch." },
      ]}
      suitableCustomers={[
        { audience: "D2C Fashion & Lifestyle", title: "Brand-Led Consumer Storefronts", description: "Apparel, luxury menswear, and specialty brands seeking editorial product storytelling." },
        { audience: "Textiles & Manufacturing", title: "Wholesale & Boutique Catalogs", description: "Showcasing extensive SKU catalogs with direct retail and B2B WhatsApp/trade enquiries." },
        { audience: "Growing Retailers", title: "Custom Ordering Portals", description: "Merchants upgrading from manual social/WhatsApp catalogs to structured websites." },
      ]}
      portfolioExamples={[
        {
          slug: "notequal",
          name: "Not Equal",
          industry: "E-commerce / Heritage Menswear",
          domain: "notequal.store",
          description: "Editorial luxury menswear e-commerce storefront featuring collection storytelling and concierge booking.",
          image: "/images/portfolio/notequal-desktop.webp",
        },
        {
          slug: "bhramis",
          name: "Bhramis Fabrics Pvt. Ltd.",
          industry: "Textiles & Wholesale Catalog",
          domain: "bhramis.com",
          description: "Handloom silk and cotton saree digital storefront uniting weave collections with wholesale enquiry flows.",
          image: "/images/portfolio/bhramis-desktop.webp",
        },
      ]}
      relatedLinks={[
        { title: "SEO Services India", description: "Capture commercial product and category search traffic organically.", href: "/seo-services/" },
        { title: "Google Ads Management", description: "Promote high-margin collections with high-intent Google Search campaigns.", href: "/google-ads-management/" },
        { title: "Website Development", description: "Corporate and lead-generation websites for service companies.", href: "/website-development/" },
      ]}
      faqs={[
        {
          question: "Can you build both direct consumer storefronts and B2B wholesale catalogs?",
          answer: "Yes. Whether you need full D2C cart/checkout functionality or curated B2B/boutique wholesale enquiry catalogs, we architect the ordering flow around how your customers actually buy.",
        },
        {
          question: "Are your e-commerce websites optimized for Google SEO and mobile speed?",
          answer: "Yes. We structure clean category URLs, canonical tags, compressed WebP product imagery, and mobile-first layouts so product and category pages rank well organically.",
        },
        {
          question: "Can customers also enquire or order via WhatsApp?",
          answer: "Yes. For high-consideration retail, custom apparel, or wholesale orders, we can pair standard cart checkout with product-specific WhatsApp enquiry workflows.",
        },
        {
          question: "Do you support Indian payment gateways and GST-ready invoicing?",
          answer: "Yes. We integrate standard Indian payment gateways (UPI, cards, netbanking) and configure GST tax calculations and order notifications as scoped.",
        },
        {
          question: "How is e-commerce website development priced?",
          answer: "Contact us for pricing tailored to catalog size, custom design complexity, payment/shipping integrations, and SEO scope.",
        },
      ]}
    />
  );
}
