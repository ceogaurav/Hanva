import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SchemaOrg, buildBreadcrumbSchema } from "@/components/shared/schema-org";
import { PortfolioGrid } from "@/components/portfolio/portfolio-grid";
import { TrackedWhatsAppLink, TrackedDemoLink } from "@/components/analytics/tracked-links";
import { CONTACT_CONFIG, buildServiceWhatsAppUrl } from "@/lib/config";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import { ArrowRight, ExternalLink, MessageSquare } from "lucide-react";

export const metadata = {
  title: "Client Portfolio & Case Studies — Websites, E-commerce & SEO",
  description:
    "Explore completed website development, e-commerce storefront, and SEO projects delivered by Hanva Technologies across finance, retail, hospitality, travel, and technology.",
  alternates: {
    canonical: "https://www.hanva.in/portfolio/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.hanva.in/portfolio/",
    siteName: "Hanva Technologies",
    title: "Client Portfolio & Case Studies | Hanva Technologies",
    description:
      "Verified client websites and digital platforms delivered across fintech, financial services, luxury retail, handloom textiles, IT training, hospitality, and travel.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "Hanva Technologies Client Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Client Portfolio & Case Studies | Hanva Technologies",
    description: "Real client websites and SEO execution by Hanva Technologies.",
    images: ["https://www.hanva.in/og-image.png"],
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Portfolio" },
];

const portfolioSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Hanva Technologies Client Portfolio",
  url: "https://www.hanva.in/portfolio/",
  description:
    "Client projects and case studies across financial technology, financial services, e-commerce, technology training, hospitality, and travel.",
  provider: {
    "@type": "Organization",
    name: CONTACT_CONFIG.companyLegalName,
    url: "https://www.hanva.in",
  },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: PORTFOLIO_PROJECTS.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.name,
      url: `https://www.hanva.in/portfolio/${project.slug}/`,
    })),
  },
};

export default function PortfolioPage() {
  const whatsappUrl = buildServiceWhatsAppUrl(
    "Hello Hanva Team, I explored your client portfolio and would like to discuss a website, software, or SEO project."
  );

  return (
    <div className="flex flex-col gap-12 lg:gap-16 pb-28 lg:pb-20 bg-white">
      <SchemaOrg schema={portfolioSchema} />
      <SchemaOrg data={buildBreadcrumbSchema(breadcrumbs)} />

      {/* Hero */}
      <section className="pt-10 lg:pt-16 pb-12 bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-100">
        <Container className="space-y-6">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
              {breadcrumbs.map((crumb, idx) => (
                <li key={idx} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span className="text-slate-400" aria-hidden="true">
                      /
                    </span>
                  )}
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-blue-600 transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-slate-900 font-medium" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="max-w-3xl space-y-4">
            <Badge variant="default">Completed Client Portfolio</Badge>
            <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-[1.15]">
              Our Work Speaks Through the Businesses We&apos;ve Helped Build.
            </h1>
            <p className="text-base sm:text-xl text-slate-600 leading-relaxed">
              From financial services and e-commerce to hospitality, travel, and technology, Hanva Technologies has delivered website development and SEO work across diverse business sectors.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <Button asChild variant="primary" size="lg">
              <TrackedDemoLink
                href="/company/contact/?product=website-development"
                ctaLocation="hero"
                ctaLabelKey="start_your_project"
                productSlug="website-development"
              >
                <span>Start Your Project</span>
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </TrackedDemoLink>
            </Button>
            <Button asChild variant="whatsapp" size="lg">
              <TrackedWhatsAppLink
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                ctaLocation="hero"
                productName="software_development"
                ctaType="service_whatsapp"
                contextRef="/portfolio/"
              >
                <MessageSquare className="mr-2 h-4 w-4" aria-hidden="true" />
                <span>Discuss on WhatsApp</span>
                <ExternalLink className="ml-2 h-3.5 w-3.5" aria-hidden="true" />
              </TrackedWhatsAppLink>
            </Button>
          </div>
        </Container>
      </section>

      {/* Filterable Portfolio Grid */}
      <section>
        <Container className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                Selected Projects &amp; Case Studies
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Filter projects by sector and review real website captures, architectural approach, and deliverables.
              </p>
            </div>
            <Link href="/products/" className="text-xs sm:text-sm font-semibold text-blue-600 hover:underline">
              Explore Hanva&apos;s Own SaaS Products &rarr;
            </Link>
          </div>

          <PortfolioGrid />
        </Container>
      </section>

      {/* Bottom Trust & Distinction Banner */}
      <section>
        <Container>
          <div className="rounded-2xl bg-slate-900 text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <Badge className="bg-blue-500/20 text-blue-200 border-blue-400/30">
                Transparent Delivery
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Ready to Build Your Website, Storefront, or Custom Software?
              </h2>
              <p className="text-sm text-slate-300">
                Share your business goals with our Bengaluru team for custom scoping and pricing tailored to your requirements.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <Button asChild variant="whatsapp" size="lg">
                <TrackedWhatsAppLink
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  ctaLocation="footer"
                  productName="software_development"
                  ctaType="service_whatsapp"
                  contextRef="/portfolio/"
                >
                  <MessageSquare className="mr-2 h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </TrackedWhatsAppLink>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-transparent border-slate-600 text-white hover:bg-slate-800 hover:text-white">
                <Link href="/website-development/">
                  <span>Website Dev Services</span>
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
