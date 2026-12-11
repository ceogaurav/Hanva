import Link from "next/link";
import { ArticleLayout } from "@/components/shared/article-layout";
import { buildServiceWhatsAppUrl } from "@/lib/config";

export const metadata = {
  title: "E-Commerce SEO Checklist for Indian Online Stores | Hanva",
  description:
    "Practical e-commerce SEO checklist for Indian brands: category architecture, product schema, canonical URLs, Core Web Vitals, and mobile checkout UX.",
  alternates: {
    canonical: "https://www.hanva.in/resources/ecommerce-seo-checklist-india/",
  },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.hanva.in/resources/ecommerce-seo-checklist-india/",
    siteName: "Hanva Technologies Pvt. Ltd.",
    title: "E-Commerce SEO Checklist for Indian Online Stores | Hanva",
    description:
      "Structure category pages, product metadata, clean URLs, and fast mobile storefronts to capture organic shopping searches.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "E-Commerce SEO Checklist India" }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "E-Commerce SEO Checklist for Indian Online Stores",
  description:
    "Technical and on-page SEO checklist for Indian e-commerce storefronts covering category pages, canonicals, schema markup, and performance.",
  author: {
    "@type": "Organization",
    name: "Hanva Engineering & Editorial Board",
    url: "https://www.hanva.in/company/about/",
  },
  publisher: {
    "@type": "Organization",
    name: "Hanva Technologies Pvt. Ltd.",
    logo: { "@type": "ImageObject", url: "https://www.hanva.in/icon.png" },
  },
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  mainEntityOfPage: "https://www.hanva.in/resources/ecommerce-seo-checklist-india/",
};

const faqs = [
  {
    question: "Why do category pages matter most for e-commerce SEO?",
    answer:
      "Shoppers searching Google usually use broad commercial queries (e.g., category + brand/style) rather than exact SKU names. Clean, crawlable category pages with unique intro copy and internal links capture that demand.",
  },
  {
    question: "How do filter and sort URLs hurt e-commerce SEO?",
    answer:
      "Uncontrolled filter combinations (?color=black&sort=price) create thousands of duplicate URLs that waste crawl budget. Setting clean canonical tags to the primary category URL prevents index bloat.",
  },
  {
    question: "How can Hanva help build or optimize an e-commerce store?",
    answer:
      "Contact us for pricing via WhatsApp (+91 8423711043). Our web engineering and SEO teams build fast, search-ready storefronts.",
  },
];

export default function EcommerceSeoChecklistIndiaPage() {
  return (
    <ArticleLayout
      pillarBadge="E-Commerce & SEO"
      pillarHref="/ecommerce-development/"
      title="E-Commerce SEO Checklist for Indian Online Stores"
      subtitle="Build crawlable category hierarchies, eliminate duplicate filter URLs, and improve mobile storefront speed to capture organic product searches."
      readTime="8 min read"
      publishDate="December 2026"
      whatsappRef="/resources/ecommerce-seo-checklist-india/"
      customWhatsappUrl={buildServiceWhatsAppUrl("I'm interested in E-Commerce Development and SEO services for my store.", "/resources/ecommerce-seo-checklist-india/")}
      ctaButtonLabel="Discuss E-Commerce & SEO"
      ctaBannerTitle="Build a Search-Ready Online Store with Hanva"
      ctaBannerDescription="Combine mobile-first e-commerce engineering with technical SEO and clean category architecture. Contact us for pricing."
      relatedHeading="Explore E-Commerce, SEO & Portfolio"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Resources", href: "/resources/" },
        { label: "E-Commerce SEO Checklist India" },
      ]}
      executiveSummary="Paid ads stop the moment budget pauses, while technical e-commerce SEO compounds organic product discovery month after month. This checklist covers the foundational architecture every Indian online store needs."
      tableOfContents={[
        { id: "category-architecture", title: "1. Category & Collection Page Architecture" },
        { id: "canonical-filters", title: "2. Canonical Tags & Faceted Filter Hygiene" },
        { id: "schema-speed", title: "3. Product Schema & Mobile Core Web Vitals" },
        { id: "hanva-fit", title: "4. Hanva E-Commerce & SEO Services" },
      ]}
      schemaData={articleSchema}
      relatedProducts={[
        {
          title: "E-Commerce Development",
          description: "Mobile-first storefronts and catalog engineering.",
          href: "/ecommerce-development/",
        },
        {
          title: "Technical SEO Services",
          description: "On-page optimization, schema, and search growth.",
          href: "/seo-services/",
        },
      ]}
      relatedIndustries={[
        {
          title: "Not Equal Case Study",
          description: "E-commerce storefront implementation by Hanva.",
          href: "/portfolio/notequal/",
        },
        {
          title: "Bhramis Case Study",
          description: "Digital catalog and website delivery.",
          href: "/portfolio/bhramis/",
        },
      ]}
      faqs={faqs}
    >
      <section id="category-architecture" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">1. Category &amp; Collection Page Architecture</h2>
        <p>
          Organize products into clear, keyword-aligned category URLs with descriptive H1 headings, concise buyer-focused intro copy, and clean breadcrumb navigation.
        </p>
      </section>

      <section id="canonical-filters" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">2. Canonical Tags &amp; Faceted Filter Hygiene</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
          <li><strong>Self-Referencing Canonicals:</strong> Point sorted/filtered parameter URLs back to the clean category URL.</li>
          <li><strong>Clean XML Sitemaps:</strong> Include only indexable 200-OK category, product, and guide URLs.</li>
          <li><strong>Unique Product Descriptions:</strong> Avoid copying identical manufacturer descriptions across dozens of SKUs.</li>
        </ul>
      </section>

      <section id="schema-speed" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">3. Product Schema &amp; Mobile Core Web Vitals</h2>
        <p>
          Serve compressed WebP product imagery, explicit width/height attributes to prevent layout shift, and valid `BreadcrumbList` and `Product` structured data.
        </p>
      </section>

      <section id="hanva-fit" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">4. Hanva E-Commerce &amp; SEO Delivery</h2>
        <p>
          Explore our{" "}
          <Link href="/ecommerce-development/" className="text-blue-600 font-semibold hover:underline">
            E-Commerce Development
          </Link>
          ,{" "}
          <Link href="/seo-services/" className="text-blue-600 font-semibold hover:underline">
            SEO Services
          </Link>
          , and client work like{" "}
          <Link href="/portfolio/notequal/" className="text-blue-600 font-semibold hover:underline">
            Not Equal
          </Link>
          . Contact us for pricing.
        </p>
      </section>
    </ArticleLayout>
  );
}
