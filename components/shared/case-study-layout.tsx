import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { SchemaOrg, buildBreadcrumbSchema } from "@/components/shared/schema-org";
import { TrackedWhatsAppLink, TrackedDemoLink } from "@/components/analytics/tracked-links";
import { buildServiceWhatsAppUrl } from "@/lib/config";
import { PORTFOLIO_PROJECTS, type PortfolioProject } from "@/lib/portfolio-data";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  Layers,
  MessageSquare,
  Monitor,
  Quote,
  Search,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

interface CaseStudyLayoutProps {
  project: PortfolioProject;
}

export function CaseStudyLayout({ project }: CaseStudyLayoutProps) {
  const canonicalUrl = `https://www.hanva.in/portfolio/${project.slug}/`;
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Portfolio", href: "/portfolio/" },
    { label: project.name },
  ];

  const relatedProjects = PORTFOLIO_PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);
  const whatsappUrl = buildServiceWhatsAppUrl(
    `Hello Hanva Team, I viewed the ${project.name} case study on hanva.in and would like to discuss a similar project.`
  );

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${project.name} Case Study | Hanva Technologies`,
    url: canonicalUrl,
    description: project.shortDescription,
    isPartOf: {
      "@type": "CollectionPage",
      name: "Hanva Technologies Client Portfolio",
      url: "https://www.hanva.in/portfolio/",
    },
    about: {
      "@type": "Thing",
      name: project.name,
      description: project.industryLabel,
    },
  };

  return (
    <div className="flex flex-col gap-12 lg:gap-16 pb-28 lg:pb-20 bg-white">
      <SchemaOrg schema={schema} />
      <SchemaOrg data={buildBreadcrumbSchema(breadcrumbs)} />

      {/* 1. Project Hero */}
      <section className="pt-10 lg:pt-16 pb-12 bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-100">
        <Container className="space-y-8">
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default">{project.categoryFilter}</Badge>
                <Badge variant="outline" className="text-xs text-slate-700">
                  {project.industryLabel}
                </Badge>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-[1.15]">
                {project.name}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                {project.shortDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {project.liveStatus === "live" && project.liveUrl ? (
                  <Button asChild variant="secondary" size="lg">
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <Globe className="mr-2 h-4 w-4 text-blue-400" aria-hidden="true" />
                      <span>Visit Live Website ({project.displayDomain})</span>
                      <ExternalLink className="ml-2 h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </Button>
                ) : (
                  <div className="inline-flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-medium text-amber-900">
                    <Clock className="h-4 w-4 text-amber-700 shrink-0" aria-hidden="true" />
                    <span>{project.displayDomain} — Hosting Reactivation Pending</span>
                  </div>
                )}

                <Button asChild variant="whatsapp" size="lg">
                  <TrackedWhatsAppLink
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    ctaLocation="hero"
                    productName="software_development"
                    ctaType="service_whatsapp"
                    contextRef={`/portfolio/${project.slug}/`}
                  >
                    <MessageSquare className="mr-2 h-4 w-4" aria-hidden="true" />
                    <span>Discuss a Similar Project</span>
                  </TrackedWhatsAppLink>
                </Button>
              </div>

              {project.liveStatusNote && (
                <p className="text-xs text-amber-800 bg-amber-50/70 border border-amber-200 rounded-lg p-3 leading-relaxed">
                  {project.liveStatusNote}
                </p>
              )}
            </div>

            {/* Hero Visual Frame */}
            <div className="lg:col-span-6">
              {project.screenshots ? (
                <figure className="rounded-2xl border border-slate-200 bg-slate-100 shadow-lg overflow-hidden">
                  <div className="flex items-center gap-1.5 px-4 py-2.5 bg-slate-900 text-slate-300 text-[11px] font-mono">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" aria-hidden="true" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" aria-hidden="true" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" aria-hidden="true" />
                    <span className="ml-2 truncate">{project.liveUrl || project.displayDomain}</span>
                  </div>
                  <img
                    src={project.screenshots.desktop}
                    alt={project.screenshots.desktopAlt}
                    width={1440}
                    height={900}
                    className="w-full h-auto block object-cover"
                  />
                </figure>
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 aspect-[16/10] p-8 flex flex-col items-center justify-center text-center space-y-3">
                  <div className="h-12 w-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                    <Monitor className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="space-y-1 max-w-md">
                    <div className="text-sm font-bold text-slate-900">
                      Live Visual Preview Held Pending Hosting Reactivation
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      In keeping with Hanva&apos;s authentic media policy, no synthetic mockup is displayed while{" "}
                      <span className="font-mono">{project.displayDomain}</span> deployment is paused.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* 2 & 3. Client Introduction & Project Overview */}
      <section>
        <Container className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Client Introduction
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">About {project.name}</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{project.clientIntroduction}</p>
          </div>

          <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-6 sm:p-8 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Industry &amp; Project Overview
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{project.industryLabel}</h2>
            <p className="text-sm text-slate-700 leading-relaxed">{project.projectOverview}</p>
          </div>
        </Container>
      </section>

      {/* 4 & 5. Business Requirements & Challenges Addressed */}
      <section className="py-12 bg-slate-50 border-y border-slate-100">
        <Container className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-slate-200 bg-white">
            <CardHeader>
              <Badge variant="secondary" className="w-fit mb-1">
                Business Requirements
              </Badge>
              <CardTitle className="text-xl">Core Objectives Defined</CardTitle>
              <CardDescription>What the client needed the digital presence to achieve.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm text-slate-700">
                {project.businessRequirements.map((req) => (
                  <li key={req} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-1" aria-hidden="true" />
                    <span className="leading-relaxed">{req}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white">
            <CardHeader>
              <Badge variant="secondary" className="w-fit mb-1">
                Challenges Addressed
              </Badge>
              <CardTitle className="text-xl">Operational &amp; UX Friction Solved</CardTitle>
              <CardDescription>Structural issues resolved during strategy and build.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm text-slate-700">
                {project.challengesAddressed.map((ch) => (
                  <li key={ch} className="flex items-start gap-2.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0 mt-1" aria-hidden="true" />
                    <span className="leading-relaxed">{ch}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </Container>
      </section>

      {/* 6, 7 & 8. Website Strategy, Design/Development & SEO Work Performed */}
      <section>
        <Container className="space-y-10">
          <div className="max-w-3xl space-y-3">
            <Badge variant="default">Strategy &amp; Execution</Badge>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Website Strategy, Engineering &amp; Search Architecture
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {project.websiteStrategy}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
                <Layers className="h-5 w-5 text-blue-600 shrink-0" aria-hidden="true" />
                <h3>Design &amp; Development Approach</h3>
              </div>
              <ul className="space-y-3 text-sm text-slate-700">
                {project.designAndDevApproach.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-1" aria-hidden="true" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
                <Search className="h-5 w-5 text-emerald-600 shrink-0" aria-hidden="true" />
                <h3>SEO Work Performed</h3>
              </div>
              <ul className="space-y-3 text-sm text-slate-700">
                {project.seoWorkPerformed.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-1" aria-hidden="true" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 9 & 10. Responsive Website Presentation & Final Screenshots Gallery */}
      {project.screenshots && (
        <section className="py-12 bg-slate-900 text-white">
          <Container className="space-y-8">
            <div className="max-w-2xl space-y-2">
              <Badge className="bg-blue-500/20 text-blue-200 border-blue-400/30">
                Responsive Presentation &amp; Gallery
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Desktop &amp; Mobile Execution Showcase
              </h2>
              <p className="text-sm text-slate-300">
                Verified desktop, inner section, and smartphone captures from the live {project.displayDomain} release.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {project.screenshots.section && (
                <figure
                  className={`${
                    project.screenshots.mobile ? "lg:col-span-8" : "lg:col-span-12"
                  } rounded-2xl border border-slate-700 bg-slate-800 overflow-hidden shadow-xl`}
                >
                  <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950 text-xs text-slate-300 font-mono border-b border-slate-800">
                    <span className="flex items-center gap-2">
                      <Monitor className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                      Desktop Layout — Content &amp; Conversion Architecture
                    </span>
                    <span className="text-slate-400">1440px</span>
                  </div>
                  <img
                    src={project.screenshots.section}
                    alt={project.screenshots.sectionAlt || `${project.name} interior layout view`}
                    width={1440}
                    height={900}
                    loading="lazy"
                    className="w-full h-auto block"
                  />
                </figure>
              )}

              {project.screenshots.mobile && (
                <figure className="lg:col-span-4 rounded-2xl border border-slate-700 bg-slate-800 overflow-hidden shadow-xl max-w-[300px] mx-auto w-full">
                  <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950 text-xs text-slate-300 font-mono border-b border-slate-800">
                    <span className="flex items-center gap-2">
                      <Smartphone className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      Mobile Responsive
                    </span>
                    <span className="text-slate-400">390px</span>
                  </div>
                  <img
                    src={project.screenshots.mobile}
                    alt={project.screenshots.mobileAlt || `${project.name} mobile layout`}
                    width={390}
                    height={844}
                    loading="lazy"
                    className="w-full h-auto block"
                  />
                </figure>
              )}
            </div>
          </Container>
        </section>
      )}

      {/* 11. Deliverables & Reserved Slots for Future Verified Metrics/Testimonials */}
      <section>
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4">
            <Badge variant="secondary">Project Deliverables</Badge>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Scope Delivered</h2>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {project.deliverables.map((del) => (
                <li key={del} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
                  <span>{del}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-500 pt-2 border-t border-slate-100 leading-relaxed">
              {project.authorizationNotice}
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-6 space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                Verified Outcomes Slot
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Published Performance Metrics (Pending Client Disclosure Approval)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Hanva Technologies strictly publishes search console, enquiry volume, or analytics outcomes only when verified analytics data is approved for public disclosure by the client.
              </p>
            </div>

            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-6 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600">
                <Quote className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                Client Endorsement Slot
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Client Testimonial (Awaiting Written Authorization)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Reserved for verified stakeholder feedback upon written sign-off from {project.name}.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Related Services & Contextual Projects */}
      <section className="py-10 bg-slate-50 border-y border-slate-100">
        <Container className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Services Applied in This Engagement
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Explore the core capabilities Hanva delivers for businesses in {project.categoryFilter.toLowerCase()} and related sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {project.relatedServiceLinks.map((svc) => (
              <Link
                key={svc.href}
                href={svc.href}
                className="group rounded-xl border border-slate-200 bg-white p-5 hover:border-blue-300 transition-colors space-y-2"
              >
                <div className="flex items-center justify-between text-sm font-bold text-slate-900 group-hover:text-blue-600">
                  <span>{svc.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600" aria-hidden="true" />
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{svc.description}</p>
              </Link>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">More Client Case Studies</h3>
              <Link href="/portfolio/" className="text-xs font-semibold text-blue-600 hover:underline inline-flex items-center gap-1">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                All Portfolio Projects
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/portfolio/${rel.slug}/`}
                  className="group rounded-xl border border-slate-200 bg-white p-5 hover:border-blue-300 transition-colors space-y-1.5"
                >
                  <Badge variant="outline" className="text-[11px]">
                    {rel.categoryFilter}
                  </Badge>
                  <div className="flex items-center justify-between text-sm font-bold text-slate-900 group-hover:text-blue-600 pt-1">
                    <span>{rel.name}</span>
                    <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600" aria-hidden="true" />
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2">{rel.shortDescription}</p>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 13. Final CTA */}
      <section>
        <Container>
          <div className="rounded-2xl bg-slate-900 text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Planning a Project Like {project.name}?
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Discuss website architecture, e-commerce workflows, custom software, or SEO strategy with our Bengaluru team. Contact us for pricing.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <Button asChild variant="whatsapp" size="lg" className="font-semibold">
                <TrackedWhatsAppLink
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  ctaLocation="footer"
                  productName="software_development"
                  ctaType="service_whatsapp"
                  contextRef={`/portfolio/${project.slug}/`}
                >
                  <MessageSquare className="mr-2 h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </TrackedWhatsAppLink>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-transparent border-slate-600 text-white hover:bg-slate-800 hover:text-white">
                <TrackedDemoLink
                  href="/company/contact/#product=website-development"
                  ctaLocation="footer"
                  ctaLabelKey="start_similar_project"
                  productSlug="website-development"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </TrackedDemoLink>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
