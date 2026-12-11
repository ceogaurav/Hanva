import Link from "next/link";
import { ArticleLayout } from "@/components/shared/article-layout";
import { buildServiceWhatsAppUrl } from "@/lib/config";

export const metadata = {
  title: "SEO Checklist for Indian Service Businesses | Hanva",
  description:
    "Step-by-step SEO checklist for Indian service companies: service landing pages, city SEO, Google Business Profile, structured data, and Search Console workflows.",
  alternates: {
    canonical: "https://www.hanva.in/resources/seo-checklist-for-indian-service-businesses/",
  },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.hanva.in/resources/seo-checklist-for-indian-service-businesses/",
    siteName: "Hanva Technologies Pvt. Ltd.",
    title: "SEO Checklist for Indian Service Businesses | Hanva",
    description:
      "Rank for more commercial service searches with clean service pages, local city signals, schema markup, and internal linking.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "SEO Checklist for Indian Service Businesses" }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "SEO Checklist for Indian Service Businesses",
  description:
    "Practical technical and content SEO checklist for Indian B2B and B2C service companies.",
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
  mainEntityOfPage: "https://www.hanva.in/resources/seo-checklist-for-indian-service-businesses/",
};

const faqs = [
  {
    question: "Should a service business put all services on one page or separate pages?",
    answer:
      "Each distinct commercial service (such as SEO Services, Website Development, or Cloud Telephony) should have its own dedicated URL with unique copy, FAQs, and internal links so Google can rank each page for its exact search intent.",
  },
  {
    question: "How do service businesses use Google Search Console to grow traffic?",
    answer:
      "Review Search Console Queries and Pages reports regularly to spot keywords ranking on Page 2 (positions 11–20), sharpen page titles/meta descriptions for CTR, and add supporting FAQ or guide content.",
  },
  {
    question: "How are Hanva SEO Services priced?",
    answer:
      "Contact us for pricing via WhatsApp (+91 8423711043) so we can scope your website audit, content roadmap, and technical optimization.",
  },
];

export default function SeoChecklistServiceBusinessesPage() {
  return (
    <ArticleLayout
      pillarBadge="SEO & Organic Growth"
      pillarHref="/seo-services/"
      title="SEO Checklist for Indian Service Businesses"
      subtitle="Structure dedicated service pages, city landing pages, valid schema markup, and Search Console workflows to appear in more commercial searches."
      readTime="8 min read"
      publishDate="December 2026"
      whatsappRef="/resources/seo-checklist-for-indian-service-businesses/"
      customWhatsappUrl={buildServiceWhatsAppUrl("I'm interested in SEO services for my business.", "/resources/seo-checklist-for-indian-service-businesses/")}
      ctaButtonLabel="Request an SEO Consultation"
      ctaBannerTitle="Grow Qualified Organic Search Visibility"
      ctaBannerDescription="Partner with Hanva Technologies Pvt. Ltd. for technical SEO, content architecture, and Search Console execution. Contact us for pricing."
      relatedHeading="Explore SEO & Digital Marketing"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Resources", href: "/resources/" },
        { label: "SEO Checklist for Service Businesses" },
      ]}
      executiveSummary="Many service websites fail to rank because they cram every offering onto a single homepage, ignore Search Console indexing errors, and lack structured internal links. This checklist outlines the core pillars that help Indian service businesses rank consistently."
      tableOfContents={[
        { id: "service-architecture", title: "1. One Commercial Intent Per Service Page" },
        { id: "technical-schema", title: "2. Canonical URLs, Sitemaps & Schema Markup" },
        { id: "local-authority", title: "3. Local City Signals & B2B Citations" },
        { id: "hanva-fit", title: "4. Hanva SEO Services Scope" },
      ]}
      schemaData={articleSchema}
      relatedProducts={[
        {
          title: "SEO Services",
          description: "Technical SEO, keyword mapping & content strategy.",
          href: "/seo-services/",
        },
        {
          title: "Local SEO Guide",
          description: "City landing pages and Google Business Profile optimization.",
          href: "/resources/local-seo-guide-for-businesses/",
        },
      ]}
      relatedIndustries={[
        {
          title: "Kankoni FinSol Case Study",
          description: "Financial services website and SEO delivery.",
          href: "/portfolio/kankoni-finsol/",
        },
      ]}
      faqs={faqs}
    >
      <section id="service-architecture" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">1. One Commercial Intent Per Service Page</h2>
        <p>
          Give every core service its own canonical URL with a clear H1, problem-solution framing, relevant case study links, and an FAQ section answering common buyer questions.
        </p>
      </section>

      <section id="technical-schema" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">2. Canonical URLs, Sitemaps &amp; Schema Markup</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
          <li><strong>Consistent Canonicals:</strong> Enforce one canonical host (<code>https://www.hanva.in/</code>) with permanent 301/308 redirects from non-www and legacy URLs.</li>
          <li><strong>Valid JSON-LD:</strong> Validate <code>BreadcrumbList</code>, <code>Service</code>, and <code>FAQPage</code> structured data in Google Search Console.</li>
          <li><strong>Clean Sitemaps:</strong> Keep <code>sitemap.xml</code> limited to indexable 200-OK pages.</li>
        </ul>
      </section>

      <section id="local-authority" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">3. Local City Signals &amp; B2B Citations</h2>
        <p>
          Pair verified Google Business Profile listings and B2B directory profiles with city-specific pages so regional buyers find you when searching with city names or STD prefixes.
        </p>
      </section>

      <section id="hanva-fit" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">4. Hanva SEO Services Scope</h2>
        <p>
          Explore{" "}
          <Link href="/seo-services/" className="text-blue-600 font-semibold hover:underline">
            Hanva SEO Services
          </Link>{" "}
          and{" "}
          <Link href="/digital-marketing/" className="text-blue-600 font-semibold hover:underline">
            Digital Marketing
          </Link>{" "}
          to build durable organic search visibility. Contact us for pricing.
        </p>
      </section>
    </ArticleLayout>
  );
}
