import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { SchemaOrg } from "@/components/shared/schema-org";
import { FAQAccordion, type FAQItem } from "@/components/shared/faq-accordion";
import { TrackedCtaObserver, TrackedDemoLink, TrackedProductLink, TrackedWhatsAppLink } from "@/components/analytics/tracked-links";
import { CONTACT_CONFIG, buildSaasDemoWhatsAppUrl, buildServiceWhatsAppUrl } from "@/lib/config";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  Globe,
  Layers,
  MessageSquare,
  Phone,
  PhoneCall,
  Quote,
  Scissors,
  Search,
  Server,
  ShieldCheck,
  TrendingUp,
  UtensilsCrossed,
} from "lucide-react";

export const metadata = {
  title: "Technology, Website Development, Software, SEO & SaaS Partner",
  description:
    "Hanva Technologies Pvt. Ltd. builds corporate websites, custom software & SaaS, e-commerce storefronts, technical SEO, Google Ads, CRM automation, and cloud telephony in India.",
  alternates: {
    canonical: "https://www.hanva.in/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.hanva.in/",
    siteName: "Hanva Technologies Pvt. Ltd.",
    title: "We Build Digital Experiences That Move Businesses Forward | Hanva Technologies Pvt. Ltd.",
    description:
      "Websites, custom software development, e-commerce, SEO, digital marketing, flagship SaaS platforms, and cloud telephony for modern businesses.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "Hanva Technologies Pvt. Ltd. — Websites, Software, SEO & SaaS" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hanva Technologies Pvt. Ltd. — Websites, Software, SEO & SaaS Partner",
    description:
      "Custom websites, software & SaaS development, e-commerce, SEO, digital marketing, and cloud telephony in India.",
    images: ["https://www.hanva.in/og-image.png"],
  },
};

const homeFaqs: FAQItem[] = [
  {
    question: "What services and software solutions does Hanva Technologies Pvt. Ltd. provide?",
    answer:
      "Hanva Technologies Pvt. Ltd. partners with businesses across website design and development, custom software and SaaS engineering, e-commerce storefronts, technical SEO and Google Ads, CRM automation, cloud telephony/IVR/auto-dialer infrastructure, and our own flagship SaaS products (Hanva CRM, Hanva Salon Software, and Hanva Restaurant POS).",
  },
  {
    question: "Can we engage Hanva for both website development and SEO together?",
    answer:
      "Yes. Combining web architecture, responsive performance, clean URLs, Schema.org structure, and commercial SEO strategy under one engineering team avoids the disconnect that often occurs when separate agencies build the site and optimize for search later.",
  },
  {
    question: "How is Hanva's own SaaS software different from custom software development?",
    answer:
      "Hanva CRM (/products/crm/), Hanva Salon Software (/products/salon-software/), and Hanva Restaurant POS (/products/restaurant-pos/) are ready-to-deploy software products for specific workflows. When your organization requires custom data models, proprietary portals, or tailored automation, our Custom Software Development team (/custom-software-development/) builds bespoke systems.",
  },
  {
    question: "How do I request a project proposal, SEO consultation, or product demo?",
    answer:
      "Pricing and delivery scopes are tailored to your business requirements. You can start an enquiry directly on WhatsApp (+91 8423711043) or submit project requirements on our Contact page (/company/contact/).",
  },
];

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.hanva.in/#organization",
      name: "Hanva Technologies Pvt. Ltd.",
      legalName: CONTACT_CONFIG.companyLegalName,
      identifier: CONTACT_CONFIG.cin,
      taxID: CONTACT_CONFIG.gstin,
      url: "https://www.hanva.in",
      logo: "https://www.hanva.in/logo.png",
      description:
        "Technology, software development, website design, SEO, digital marketing, SaaS products, and cloud telephony partner for growing businesses in India.",
      telephone: "+91-8423711043",
      email: CONTACT_CONFIG.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Raj Arcade, 7th Main, Near Hosur Main Road, Garvebhavi Palya",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        postalCode: "560068",
        addressCountry: "IN",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.hanva.in/#website",
      url: "https://www.hanva.in/",
      name: "Hanva Technologies Pvt. Ltd.",
      publisher: { "@id": "https://www.hanva.in/#organization" },
    },
    {
      "@type": "FAQPage",
      mainEntity: homeFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

const serviceCards = [
  {
    title: "Website Development",
    href: "/website-development/",
    icon: Globe,
    accentClass: "text-blue-600 bg-blue-50",
    items: [
      { label: "Corporate websites", href: "/website-development/" },
      { label: "Business websites", href: "/website-development/" },
      { label: "E-commerce websites", href: "/ecommerce-development/" },
      { label: "Responsive web applications", href: "/software-development/web-application-development/" },
    ],
    cta: "Explore Website Dev",
  },
  {
    title: "Custom Software Development",
    href: "/custom-software-development/",
    icon: Code2,
    accentClass: "text-indigo-600 bg-indigo-50",
    items: [
      { label: "SaaS platforms", href: "/saas-product-development/" },
      { label: "Business management systems", href: "/custom-software-development/" },
      { label: "CRM development", href: "/crm-development/" },
      { label: "Custom automation & APIs", href: "/software-development/api-integration-automation/" },
    ],
    cta: "Explore Custom Software",
  },
  {
    title: "SEO & Organic Growth",
    href: "/seo-services/",
    icon: Search,
    accentClass: "text-emerald-700 bg-emerald-50",
    items: [
      { label: "Technical SEO architecture", href: "/seo-services/" },
      { label: "On-page SEO & Schema", href: "/seo-services/" },
      { label: "Keyword research & mapping", href: "/seo-services/" },
      { label: "Content & search optimization", href: "/resources/local-seo-guide-for-businesses/" },
    ],
    cta: "Explore SEO Services",
  },
  {
    title: "Digital Marketing",
    href: "/digital-marketing/",
    icon: TrendingUp,
    accentClass: "text-sky-600 bg-sky-50",
    items: [
      { label: "Google Ads management", href: "/google-ads-management/" },
      { label: "Meta Ads & campaigns", href: "/social-media-marketing/" },
      { label: "Lead generation funnels", href: "/google-ads-management/" },
      { label: "Social media marketing", href: "/social-media-marketing/" },
    ],
    cta: "Explore Marketing",
  },
  {
    title: "Cloud Telephony & Automation",
    href: "/cloud-telephony/",
    icon: PhoneCall,
    accentClass: "text-violet-600 bg-violet-50",
    items: [
      { label: "Smart IVR systems", href: "/products/ivr-system/" },
      { label: "Cloud calling & DIDs", href: "/products/cloud-telephony/" },
      { label: "Auto & predictive dialers", href: "/products/auto-dialer/" },
      { label: "Telecalling CRM", href: "/products/telecalling-crm/" },
    ],
    cta: "Explore Cloud Voice",
  },
  {
    title: "Industry-Specific Software",
    href: "/products/",
    icon: Layers,
    accentClass: "text-amber-700 bg-amber-50",
    items: [
      { label: "Hanva Salon Software", href: "/products/salon-software/" },
      { label: "Hanva Restaurant POS", href: "/products/restaurant-pos/" },
      { label: "Hanva Business CRM", href: "/products/crm/" },
      { label: "Operational management suite", href: "/products/" },
    ],
    cta: "Explore Software Suite",
  },
];

const whyChooseReasons = [
  {
    title: "One Partner Across Requirements",
    description:
      "Coordinate website engineering, custom software, SEO, paid campaigns, and cloud communication under one accountable team.",
  },
  {
    title: "Website Development & SEO Together",
    description:
      "Search architecture, clean URLs, schema graphs, and conversion copy are engineered into every site from the first wireframe.",
  },
  {
    title: "Industry-Specific Understanding",
    description:
      "Real experience across finance, retail e-commerce, textiles, technology education, hospitality, salons, F&B, and B2B sales.",
  },
  {
    title: "Custom-Built Business Solutions",
    description:
      "Adopt ready SaaS when it fits fast—or commission bespoke workflows, portals, and CRM pipelines tailored to your operations.",
  },
  {
    title: "Technology + Marketing Capabilities",
    description:
      "Connect digital demand straight into structured WhatsApp enquiries, CRM pipelines, and cloud calling workflows.",
  },
  {
    title: "Long-Term Business Support",
    description:
      "Ongoing engineering, search maintenance, and operational guidance backed by our Bengaluru headquarters.",
  },
];

export default function HomePage() {
  const generalWhatsappUrl = buildServiceWhatsAppUrl(
    "Hello Hanva Team, I would like to start a project / discuss software and digital growth services."
  );

  const featuredHomeProjects = PORTFOLIO_PROJECTS.filter((p) => p.screenshots).slice(0, 6);

  return (
    <div className="flex flex-col gap-16 lg:gap-24 pb-28 lg:pb-20 bg-white">
      <SchemaOrg schema={homeSchema} />

      {/* Section A: Premium Hero */}
      <section className="relative pt-10 lg:pt-20 pb-14 lg:pb-20 bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-100">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <Badge variant="secondary" className="px-3.5 py-1 text-xs font-medium text-slate-700">
                Technology · Software Development · Digital Growth Partner
              </Badge>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-slate-900 leading-[1.12]">
                We Build Digital Experiences That Move Businesses{" "}
                <span className="text-blue-600">Forward.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                From high-performing websites and custom software to SEO, digital marketing and intelligent business automation, Hanva Technologies Pvt. Ltd. helps businesses build, grow and scale.
              </p>

              <TrackedCtaObserver ctaLocation="hero" ctaType="homepage_hero_cta">
                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <Button asChild variant="primary" size="lg" className="h-auto min-h-[48px] py-3 px-6 font-semibold shadow-sm">
                    <TrackedDemoLink href="/company/contact/#product=website-development" ctaLocation="home_hero" ctaLabelKey="start_your_project" productSlug="website-development">
                      <span>Start Your Project</span>
                      <ArrowRight className="ml-2 h-4 w-4 shrink-0" aria-hidden="true" />
                    </TrackedDemoLink>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="h-auto min-h-[48px] py-3 px-6 border-slate-300 font-semibold">
                    <Link href="/portfolio/">
                      <span>Explore Our Work</span>
                    </Link>
                  </Button>
                  <Button asChild variant="whatsapp" size="lg" className="h-auto min-h-[48px] py-3 px-5 font-semibold">
                    <TrackedWhatsAppLink
                      href={generalWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      ctaLocation="home_hero"
                      contextRef="/"
                      experimentId="EXP-22A"
                      variantId="whatsapp_primary_hero"
                    >
                      <MessageSquare className="mr-2 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </TrackedWhatsAppLink>
                  </Button>
                </div>
              </TrackedCtaObserver>

              <p className="text-xs text-slate-500 pt-1">
                Hanva Technologies Pvt. Ltd. (Bengaluru) · Direct Enquiry:{" "}
                <a href={`tel:${CONTACT_CONFIG.phoneTel}`} className="font-semibold text-slate-800 hover:text-blue-600">
                  {CONTACT_CONFIG.phoneDisplay}
                </a>{" "}
                · Contact us for pricing
              </p>
            </div>

            {/* Premium Multi-System Digital Architecture & Live Work Showcase */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 sm:p-5 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 text-xs text-slate-300">
                  <div className="flex items-center gap-2 font-mono">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                    <span>Hanva Connected Digital Stack</span>
                  </div>
                  <Link href="/portfolio/" className="text-blue-400 hover:text-blue-300 font-semibold inline-flex items-center gap-1">
                    <span>Live Client Showcase</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                {/* Real Client Website Previews Grid */}
                <div className="grid grid-cols-12 gap-3">
                  <Link
                    href="/portfolio/bankscart/"
                    className="col-span-7 group rounded-xl overflow-hidden border border-slate-700 bg-slate-950 block"
                  >
                    <img
                      src="/images/portfolio/bankscart-desktop.webp"
                      alt="BanksCart live website preview"
                      width={1440}
                      height={900}
                      className="w-full aspect-[16/10] object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    <div className="px-3 py-2 flex items-center justify-between text-[11px] text-slate-300 bg-slate-950">
                      <span className="font-semibold text-white">BanksCart</span>
                      <span className="text-slate-400">FinTech</span>
                    </div>
                  </Link>

                  <div className="col-span-5 flex flex-col gap-3">
                    <Link
                      href="/portfolio/notequal/"
                      className="group rounded-xl overflow-hidden border border-slate-700 bg-slate-950 block flex-1"
                    >
                      <img
                        src="/images/portfolio/notequal-desktop.webp"
                        alt="Not Equal retail storefront preview"
                        width={1440}
                        height={900}
                        className="w-full aspect-[16/9] object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                      />
                      <div className="px-2.5 py-1.5 flex items-center justify-between text-[11px] text-slate-300 bg-slate-950">
                        <span className="font-semibold text-white truncate">Not Equal</span>
                        <span className="text-slate-400">E-commerce</span>
                      </div>
                    </Link>

                    <Link
                      href="/portfolio/vertex-it-technologies/"
                      className="group rounded-xl overflow-hidden border border-slate-700 bg-slate-950 block flex-1"
                    >
                      <img
                        src="/images/portfolio/vertex-it-desktop.webp"
                        alt="Vertex IT Technologies website preview"
                        width={1440}
                        height={900}
                        className="w-full aspect-[16/9] object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                      />
                      <div className="px-2.5 py-1.5 flex items-center justify-between text-[11px] text-slate-300 bg-slate-950">
                        <span className="font-semibold text-white truncate">Vertex IT</span>
                        <span className="text-slate-400">Technology</span>
                      </div>
                    </Link>
                  </div>
                </div>

                {/* Connected Capabilities Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-[11px]">
                  <Link href="/website-development/" className="rounded-lg bg-slate-800/80 border border-slate-700/80 px-2.5 py-2 text-slate-200 hover:border-blue-500 transition-colors">
                    <div className="font-semibold text-white">Websites</div>
                    <div className="text-slate-400">UX &amp; E-commerce</div>
                  </Link>
                  <Link href="/custom-software-development/" className="rounded-lg bg-slate-800/80 border border-slate-700/80 px-2.5 py-2 text-slate-200 hover:border-blue-500 transition-colors">
                    <div className="font-semibold text-white">Software &amp; SaaS</div>
                    <div className="text-slate-400">Custom &amp; CRM</div>
                  </Link>
                  <Link href="/seo-services/" className="rounded-lg bg-slate-800/80 border border-slate-700/80 px-2.5 py-2 text-slate-200 hover:border-blue-500 transition-colors">
                    <div className="font-semibold text-white">SEO &amp; Ads</div>
                    <div className="text-slate-400">Search Growth</div>
                  </Link>
                  <Link href="/cloud-telephony/" className="rounded-lg bg-slate-800/80 border border-slate-700/80 px-2.5 py-2 text-slate-200 hover:border-blue-500 transition-colors">
                    <div className="font-semibold text-white">Cloud Voice</div>
                    <div className="text-slate-400">IVR &amp; Dialers</div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Section B: Trust Through Experience */}
      <section>
        <Container className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <Badge variant="outline">Trust Through Experience</Badge>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Real Projects. Real Businesses. Real Execution.
              </h2>
              <p className="text-sm text-slate-600">
                Completed client websites and digital platforms delivered across finance, online retail, textiles, IT education, hospitality, and travel.
              </p>
            </div>
            <Link href="/portfolio/" className="text-sm font-semibold text-blue-600 hover:underline shrink-0">
              View All Client Case Studies &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
            {PORTFOLIO_PROJECTS.map((project) => (
              <div
                key={project.slug}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 flex flex-col justify-between gap-2 hover:border-blue-300 hover:bg-white transition-all"
              >
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-blue-700">
                    {project.categoryFilter}
                  </div>
                  <Link
                    href={`/portfolio/${project.slug}/`}
                    className="block text-sm font-bold text-slate-900 hover:text-blue-600 mt-0.5 truncate"
                  >
                    {project.name}
                  </Link>
                </div>
                {project.liveStatus === "live" && project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-600 hover:text-blue-600 truncate"
                  >
                    <span className="truncate">{project.displayDomain}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href={`/portfolio/${project.slug}/`}
                    className="text-[11px] font-mono text-amber-800 hover:underline truncate"
                  >
                    {project.displayDomain} (Case Study)
                  </Link>
                )}
              </div>
            ))}
          </div>
          <p className="text-[11px] text-slate-500">
            Client links and portfolio references represent completed website engagements; official partner logo marks and internal performance figures are displayed only upon client approval.
          </p>
        </Container>
      </section>

      {/* Section C: What We Do — Six Premium Service Cards */}
      <section className="py-12 bg-slate-50 border-y border-slate-100">
        <Container className="space-y-8">
          <div className="max-w-3xl space-y-2">
            <Badge variant="default">What We Do</Badge>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              A Technology &amp; Digital Growth Partner Across Every Stage
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Instead of coordinating fragmented agencies for web engineering, SEO, paid acquisition, CRM, and telephony, build on one unified partner.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceCards.map((service) => {
              const Icon = service.icon;
              return (
                <Card
                  key={service.title}
                  className="border-slate-200 bg-white flex flex-col justify-between hover:border-blue-300 transition-colors"
                >
                  <CardHeader className="pb-3 space-y-3">
                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${service.accentClass}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <CardTitle className="text-lg font-bold text-slate-900">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-2 text-xs text-slate-700">
                      {service.items.map((item) => (
                        <li key={item.label} className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                          <Link href={item.href} className="hover:text-blue-600 transition-colors">
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2 border-t border-slate-100">
                      <Link
                        href={service.href}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline"
                      >
                        <span>{service.cta}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Section 5: Featured Client Portfolio */}
      <section>
        <Container className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <Badge variant="default">Featured Client Portfolio</Badge>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Our Work Speaks Through the Businesses We&apos;ve Helped Build.
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                From financial services and e-commerce to hospitality, travel and technology, Hanva Technologies Pvt. Ltd. has delivered website development and SEO work across different business sectors.
              </p>
            </div>
            <Button asChild variant="outline" className="shrink-0">
              <Link href="/portfolio/">
                <span>Browse Filterable Portfolio</span>
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredHomeProjects.map((project) => (
              <Card
                key={project.slug}
                className="border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:border-blue-300 hover:shadow-sm transition-all"
              >
                <div>
                  <Link
                    href={`/portfolio/${project.slug}/`}
                    className="block aspect-[16/10] bg-slate-100 border-b border-slate-200 overflow-hidden group"
                  >
                    <img
                      src={project.screenshots!.desktop}
                      alt={project.screenshots!.desktopAlt}
                      width={1440}
                      height={900}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </Link>
                  <CardHeader className="p-5 pb-2 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <Badge variant="secondary" className="text-[11px]">
                        {project.categoryFilter}
                      </Badge>
                      <span className="font-mono text-slate-500">{project.displayDomain}</span>
                    </div>
                    <CardTitle className="text-lg font-bold text-slate-900">
                      <Link href={`/portfolio/${project.slug}/`} className="hover:text-blue-600">
                        {project.name}
                      </Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-5 pt-1 pb-4">
                    <CardDescription className="text-xs text-slate-600 leading-relaxed">
                      {project.shortDescription}
                    </CardDescription>
                  </CardContent>
                </div>
                <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <Link href={`/portfolio/${project.slug}/`} className="font-semibold text-blue-600 hover:underline inline-flex items-center gap-1">
                    <span>View Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-600 hover:text-slate-900 inline-flex items-center gap-1"
                    >
                      <span>Live Site</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </Card>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-700">
            <div>
              <strong>Also in our portfolio:</strong>{" "}
              <Link href="/portfolio/g7-travels/" className="text-blue-600 font-semibold hover:underline">
                G7 Travels (Car Rental &amp; Taxi Service — Live)
              </Link>{" "}
              (
              <a
                href="https://www.g7travels.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-slate-900 underline"
              >
                g7travels.in
              </a>
              ) and an upcoming Real Estate website release (currently in pre-hosting client approval).
            </div>
            <Link href="/portfolio/" className="font-semibold text-blue-600 hover:underline shrink-0">
              See Full Portfolio Directory &rarr;
            </Link>
          </div>
        </Container>
      </section>

      {/* Section 9: Hanva Software Products (Clearly Distinct from Client Work) */}
      <section className="py-12 bg-slate-900 text-white">
        <Container className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <Badge className="bg-blue-500/20 text-blue-200 border-blue-400/30">
                Proprietary SaaS &amp; Telecom Products
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Hanva&apos;s Own Software Platforms Built for Daily Operations
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Distinct from our bespoke client engineering services, these ready-to-deploy software products power sales teams, salons, restaurants, and cloud voice desks. Contact us for pricing.
              </p>
            </div>
            <Button asChild variant="outline" className="bg-transparent border-slate-600 text-white hover:bg-slate-800 hover:text-white">
              <Link href="/products/">Compare All Products</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Hanva CRM */}
            <Card className="border-slate-700 bg-slate-800/70 text-white flex flex-col justify-between">
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="h-10 w-10 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center">
                    <BarChart3 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <Badge className="bg-blue-500/20 text-blue-200 border-0">Sales &amp; Calling CRM</Badge>
                </div>
                <CardTitle className="text-xl text-white">Hanva CRM</CardTitle>
                <CardDescription className="text-sm text-slate-300">
                  Manage leads, sales conversations, calling operations, and customer communication from one CRM platform.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <ul className="space-y-2 text-xs text-slate-200">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Lead pipelines, bulk CSV intake, scoring &amp; KYC vault</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Native C2C cloud calling, built-in IVR &amp; automated dialing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>WhatsApp Business integration, call recordings &amp; attendance</span>
                  </li>
                </ul>
                <div className="flex flex-col gap-2 pt-2">
                  <Button asChild variant="primary" className="w-full">
                    <TrackedProductLink href="/products/crm/" productName="hanva_crm" itemListName="Homepage SaaS Portfolio" ctaLocation="product_section">
                      Explore Hanva CRM
                    </TrackedProductLink>
                  </Button>
                  <Button asChild variant="outline" className="w-full bg-transparent border-slate-600 text-white hover:bg-slate-700 hover:text-white">
                    <TrackedWhatsAppLink
                      href={buildSaasDemoWhatsAppUrl("crm")}
                      target="_blank"
                      rel="noopener noreferrer"
                      ctaLocation="product_section"
                      productName="hanva_crm"
                      ctaType="product_demo_whatsapp"
                      contextRef="/products/crm/"
                    >
                      <MessageSquare className="mr-2 h-4 w-4 text-emerald-400" aria-hidden="true" />
                      <span>Request Software Demo</span>
                    </TrackedWhatsAppLink>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Hanva Salon Software */}
            <Card className="border-slate-700 bg-slate-800/70 text-white flex flex-col justify-between">
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="h-10 w-10 rounded-xl bg-rose-500/20 text-rose-300 flex items-center justify-center">
                    <Scissors className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <Badge className="bg-rose-500/20 text-rose-200 border-0">Salon &amp; Spa Platform</Badge>
                </div>
                <CardTitle className="text-xl text-white">Hanva Salon Software</CardTitle>
                <CardDescription className="text-sm text-slate-300">
                  Salon billing and management software to simplify appointments, billing, staff operations, and business management.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <ul className="space-y-2 text-xs text-slate-200">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>GST billing, split payments, cash registers &amp; digital invoices</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Appointments, waitlist &amp; online booking mini-website</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Staff commissions, payroll, inventory auto-consumption &amp; loyalty</span>
                  </li>
                </ul>
                <div className="flex flex-col gap-2 pt-2">
                  <Button asChild variant="primary" className="w-full bg-rose-600 hover:bg-rose-700">
                    <TrackedProductLink href="/products/salon-software/" productName="hanva_salon_software" itemListName="Homepage SaaS Portfolio" ctaLocation="product_section">
                      Explore Salon Software
                    </TrackedProductLink>
                  </Button>
                  <Button asChild variant="outline" className="w-full bg-transparent border-slate-600 text-white hover:bg-slate-700 hover:text-white">
                    <TrackedWhatsAppLink
                      href={buildSaasDemoWhatsAppUrl("salon")}
                      target="_blank"
                      rel="noopener noreferrer"
                      ctaLocation="product_section"
                      productName="hanva_salon_software"
                      ctaType="product_demo_whatsapp"
                      contextRef="/products/salon-software/"
                    >
                      <MessageSquare className="mr-2 h-4 w-4 text-emerald-400" aria-hidden="true" />
                      <span>Request Software Demo</span>
                    </TrackedWhatsAppLink>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Hanva Restaurant POS */}
            <Card className="border-slate-700 bg-slate-800/70 text-white flex flex-col justify-between">
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="h-10 w-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center">
                    <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <Badge className="bg-amber-500/20 text-amber-200 border-0">Hospitality &amp; F&amp;B POS</Badge>
                </div>
                <CardTitle className="text-xl text-white">Hanva Restaurant POS</CardTitle>
                <CardDescription className="text-sm text-slate-300">
                  Restaurant POS and billing software designed to simplify orders, billing, kitchen operations, and restaurant management.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <ul className="space-y-2 text-xs text-slate-200">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Dine-in, takeaway &amp; delivery POS with offline queue &amp; UPI QR</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>KOT, Kitchen Display System (KDS), Captain PWA &amp; QR ordering</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>India GST (CGST/SGST), recipe BOM inventory &amp; 22 operational reports</span>
                  </li>
                </ul>
                <div className="flex flex-col gap-2 pt-2">
                  <Button asChild variant="primary" className="w-full bg-amber-600 hover:bg-amber-700">
                    <TrackedProductLink href="/products/restaurant-pos/" productName="hanva_restaurant_pos" itemListName="Homepage SaaS Portfolio" ctaLocation="product_section">
                      Explore Restaurant POS
                    </TrackedProductLink>
                  </Button>
                  <Button asChild variant="outline" className="w-full bg-transparent border-slate-600 text-white hover:bg-slate-700 hover:text-white">
                    <TrackedWhatsAppLink
                      href={buildSaasDemoWhatsAppUrl("pos")}
                      target="_blank"
                      rel="noopener noreferrer"
                      ctaLocation="product_section"
                      productName="hanva_restaurant_pos"
                      ctaType="product_demo_whatsapp"
                      contextRef="/products/restaurant-pos/"
                    >
                      <MessageSquare className="mr-2 h-4 w-4 text-emerald-400" aria-hidden="true" />
                      <span>Request Software Demo</span>
                    </TrackedWhatsAppLink>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Cloud Telephony, IVR & Auto Dialer Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs pt-2">
            <Link href="/products/cloud-telephony/" className="rounded-xl border border-slate-700 bg-slate-800/40 p-4 hover:border-blue-500 transition-colors space-y-1">
              <Server className="h-5 w-5 text-blue-400 mb-1" aria-hidden="true" />
              <div className="text-sm font-bold text-white">Hanva Cloud Telephony</div>
              <div className="text-slate-300">Virtual PBX, Vi &amp; Tata DIDs, centralized recordings.</div>
            </Link>
            <Link href="/products/ivr-system/" className="rounded-xl border border-slate-700 bg-slate-800/40 p-4 hover:border-blue-500 transition-colors space-y-1">
              <PhoneCall className="h-5 w-5 text-blue-400 mb-1" aria-hidden="true" />
              <div className="text-sm font-bold text-white">Hanva Smart IVR</div>
              <div className="text-slate-300">Multi-level voice menus &amp; missed call routing.</div>
            </Link>
            <Link href="/products/auto-dialer/" className="rounded-xl border border-slate-700 bg-slate-800/40 p-4 hover:border-blue-500 transition-colors space-y-1">
              <Cpu className="h-5 w-5 text-blue-400 mb-1" aria-hidden="true" />
              <div className="text-sm font-bold text-white">Auto &amp; Predictive Dialers</div>
              <div className="text-slate-300">Outbound dial automation &amp; telecaller pacing.</div>
            </Link>
            <Link href="/products/whatsapp-crm/" className="rounded-xl border border-slate-700 bg-slate-800/40 p-4 hover:border-blue-500 transition-colors space-y-1">
              <MessageSquare className="h-5 w-5 text-emerald-400 mb-1" aria-hidden="true" />
              <div className="text-sm font-bold text-white">WhatsApp CRM &amp; API</div>
              <div className="text-slate-300">Official WABA messaging workflows inside Hanva CRM.</div>
            </Link>
          </div>
        </Container>
      </section>

      {/* Section 12: Authority & Trust — Why Businesses Choose Hanva Technologies */}
      <section>
        <Container className="space-y-8">
          <div className="max-w-3xl space-y-2">
            <Badge variant="outline">Authority &amp; Credibility</Badge>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Why Businesses Choose Hanva Technologies Pvt. Ltd.
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Built on technical capability, authentic delivery across sectors, and transparent collaboration—with zero fabricated metrics or exaggerated claims.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseReasons.map((reason) => (
              <div key={reason.title} className="rounded-xl border border-slate-200 bg-white p-6 space-y-2">
                <div className="flex items-center gap-2 text-base font-bold text-slate-900">
                  <ShieldCheck className="h-5 w-5 text-blue-600 shrink-0" aria-hidden="true" />
                  <span>{reason.title}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>

          {/* Client Testimonials Reserved Slot + Verified Contact Strip */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-6 space-y-2 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600">
                <Quote className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <span>Client Testimonials (Awaiting Formal Client Sign-Off)</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Hanva Technologies Pvt. Ltd. publishes stakeholder testimonials only after written client authorization. In the meantime, inspect our live client websites directly inside the{" "}
                <Link href="/portfolio/" className="text-blue-600 font-semibold hover:underline">
                  Completed Project Portfolio
                </Link>
                .
              </p>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-2 text-xs text-slate-700">
              <div className="font-bold text-sm text-slate-900">{CONTACT_CONFIG.companyLegalName}</div>
              <p className="leading-relaxed text-slate-600">{CONTACT_CONFIG.address}</p>
              <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 font-medium">
                <a href={`tel:${CONTACT_CONFIG.phoneTel}`} className="text-blue-600 hover:underline">
                  {CONTACT_CONFIG.phoneDisplay}
                </a>
                <a href={`mailto:${CONTACT_CONFIG.email}`} className="text-blue-600 hover:underline">
                  {CONTACT_CONFIG.email}
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Industries Served */}
      <section className="py-10 bg-slate-50 border-y border-slate-100">
        <Container className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Industries Served</h2>
              <p className="text-sm text-slate-600">
                Websites, custom software, and operational SaaS workflows across key Indian business sectors.
              </p>
            </div>
            <Link href="/industry/" className="text-sm font-semibold text-blue-600 hover:underline">
              View All Industry Blueprints &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
            <Link href="/industry/financial-services/" className="rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-300 font-semibold text-slate-900 transition-colors">
              Finance &amp; Lending &rarr;
            </Link>
            <Link href="/industry/salons-and-spas/" className="rounded-xl border border-rose-200 bg-white p-4 hover:border-rose-300 font-semibold text-slate-900 transition-colors">
              Salons &amp; Spas &rarr;
            </Link>
            <Link href="/industry/restaurants-and-cafes/" className="rounded-xl border border-amber-200 bg-white p-4 hover:border-amber-300 font-semibold text-slate-900 transition-colors">
              Restaurants &amp; Cafes &rarr;
            </Link>
            <Link href="/industry/telecalling-and-bpo/" className="rounded-xl border border-blue-200 bg-white p-4 hover:border-blue-300 font-semibold text-slate-900 transition-colors">
              Telecalling &amp; BPO &rarr;
            </Link>
            <Link href="/industry/real-estate/" className="rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-300 font-semibold text-slate-900 transition-colors">
              Real Estate &rarr;
            </Link>
            <Link href="/industry/healthcare/" className="rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-300 font-semibold text-slate-900 transition-colors">
              Healthcare &rarr;
            </Link>
          </div>
        </Container>
      </section>

      {/* Frequently Asked Questions */}
      <section>
        <Container className="max-w-4xl space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <FAQAccordion items={homeFaqs} />
        </Container>
      </section>

      {/* Final Conversion Enquiry Banner */}
      <section>
        <Container>
          <div className="rounded-2xl bg-slate-900 text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-400/30">
                Start a Project or Book a Demo
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Ready to Build, Market, or Automate Your Business Operations?
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Speak directly with our Bengaluru team for custom website proposals, SEO audits, software development scoping, or live SaaS product demos.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <Button asChild variant="whatsapp" size="lg" className="font-semibold">
                <TrackedWhatsAppLink
                  href={generalWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  ctaLocation="footer"
                  productName="general_enquiry"
                  ctaType="general_whatsapp"
                  contextRef="/"
                >
                  <MessageSquare className="mr-2 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </TrackedWhatsAppLink>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-transparent border-slate-600 text-white hover:bg-slate-800 hover:text-white">
                <TrackedDemoLink href="/company/contact/#product=website-development" ctaLocation="footer" ctaLabelKey="start_your_project" productSlug="website-development">
                  <span>Request Consultation</span>
                </TrackedDemoLink>
              </Button>
              <Button asChild variant="ghost" size="lg" className="text-slate-200 hover:bg-slate-800 hover:text-white">
                <a href={`tel:${CONTACT_CONFIG.phoneTel}`}>
                  <Phone className="mr-2 h-4 w-4 text-blue-400" aria-hidden="true" />
                  <span>{CONTACT_CONFIG.phoneDisplay}</span>
                </a>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
