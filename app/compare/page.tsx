import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { SchemaOrg, buildBreadcrumbSchema } from "@/components/shared/schema-org";
import { ArrowRight, GitCompare, MessageSquare, PhoneCall, ShieldCheck } from "lucide-react";
import { buildServiceWhatsAppUrl } from "@/lib/config";

export const metadata = {
  title: "Cloud Telephony & CRM Comparisons — Alternative Guides | Hanva",
  description:
    "Objective comparisons of Hanva Technologies Pvt. Ltd. vs Exotel, Knowlarity, TeleCMI, Interakt, MyOperator, Ozonetel, MCUBE, Kaleyra, Servertel, and SparkTG.",
  alternates: {
    canonical: "https://www.hanva.in/compare/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.hanva.in/compare/",
    siteName: "Hanva Technologies Pvt. Ltd.",
    title: "Cloud Telephony & CRM Comparisons | Hanva Technologies Pvt. Ltd.",
    description:
      "Compare Hanva's unified cloud telephony, IVR, progressive auto-dialer, and built-in telecalling CRM against major Indian providers.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "Hanva Cloud Telephony & CRM Comparisons" }],
  },
};

const compareHubSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Hanva Cloud Telephony & CRM Comparisons",
  description:
    "Objective side-by-side comparison directory evaluating Hanva Technologies Pvt. Ltd. against Indian cloud telephony, WhatsApp, and contact center platforms.",
  url: "https://www.hanva.in/compare/",
  publisher: {
    "@type": "Organization",
    name: "Hanva Technologies Pvt. Ltd.",
  },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { label: "Home", href: "/" },
  { label: "Compare" },
]);

const comparisons = [
  {
    name: "Hanva vs. Exotel",
    href: "/compare/exotel-alternative/",
    focus: "Enterprise Voice APIs vs. Unified CRM + Telephony",
    summary: "Compare Exotel's developer-first APIs with Hanva's built-in telecalling CRM, progressive auto-dialer, and 15s OBD pulse option.",
  },
  {
    name: "Hanva vs. Knowlarity",
    href: "/compare/knowlarity-alternative/",
    focus: "Virtual PBX vs. Modern Softphone & WhatsApp Workflows",
    summary: "Evaluate browser WebRTC softphones, built-in sales pipelines, and authorized WhatsApp BSP post-call drops.",
  },
  {
    name: "Hanva vs. TeleCMI",
    href: "/compare/telecmi-alternative/",
    focus: "Cloud Softphone vs. Full Telecalling Pipeline",
    summary: "See how Hanva pairs carrier-grade DIDs with native CRM deal stages, callback calendars, and 15s OBD pulse metering.",
  },
  {
    name: "Hanva vs. Interakt",
    href: "/compare/interakt-alternative/",
    focus: "WhatsApp Chat Tool vs. Voice Telephony + WhatsApp CRM",
    summary: "Compare messaging-only tools against Hanva's virtual numbers, multi-level IVR, auto-dialer, and authorized WhatsApp BSP triggers.",
  },
  {
    name: "Hanva vs. MyOperator",
    href: "/compare/myoperator-alternative/",
    focus: "Call Management vs. Built-In Sales CRM & Dialer",
    summary: "Explore how growing teams move beyond basic missed-call logs into structured CRM lead stages and outbound dialing.",
  },
  {
    name: "Hanva vs. Ozonetel",
    href: "/compare/ozonetel-alternative/",
    focus: "Enterprise CCaaS vs. All-in-One SMB & Mid-Market Stack",
    summary: "Compare standalone contact center deployments against Hanva's unified telephony + CRM (with C2C webhook interoperability).",
  },
  {
    name: "Hanva vs. MCUBE",
    href: "/compare/mcube-alternative/",
    focus: "Call Tracking vs. Lead Pipeline, KYC & Attendance",
    summary: "See how Hanva combines virtual numbers and IVR with deduplication, KYC document vaults, and call audits.",
  },
  {
    name: "Hanva vs. Kaleyra",
    href: "/compare/kaleyra-alternative/",
    focus: "Raw CPaaS APIs vs. Turnkey Telephony & CRM Workspace",
    summary: "Compare custom API plumbing against a ready-to-use WebRTC softphone, IVR router, and sales CRM.",
  },
  {
    name: "Hanva vs. Servertel",
    href: "/compare/servertel-alternative/",
    focus: "IVR Routing vs. Unified Voice, CRM & WhatsApp",
    summary: "Evaluate carrier DIDs, progressive outbound dialing, and post-call WhatsApp template drops in one workspace.",
  },
  {
    name: "Hanva vs. SparkTG",
    href: "/compare/sparktg-alternative/",
    focus: "Call Center Suite vs. Integrated Telecalling CRM",
    summary: "Compare virtual numbers, progressive dialing, 15s OBD pulse options, and supervisor call playback.",
  },
  {
    name: "Hanva vs. TeleCRM",
    href: "/compare/telecrm-alternative/",
    focus: "Mobile SIM Dialer vs. Unified Cloud Telephony & CRM",
    summary: "Compare SIM-only mobile dialers against Hanva's 1800 toll-free routing, multi-level IVR, WebRTC softphones, and CRM.",
  },
];

export default function CompareHubPage() {
  return (
    <div className="bg-white">
      <SchemaOrg schema={compareHubSchema} />
      <SchemaOrg schema={breadcrumbSchema} />

      <section className="py-12 md:py-16 bg-slate-50 border-b border-slate-200">
        <Container className="max-w-5xl space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <span>/</span>
            <span className="font-semibold text-slate-800">Compare</span>
          </div>
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
            <GitCompare className="h-3.5 w-3.5 mr-1.5" />
            Objective Platform Comparisons
          </Badge>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
            Compare Hanva Technologies Pvt. Ltd. Against Cloud Telephony &amp; CRM Alternatives
          </h1>
          <p className="text-base text-slate-600 max-w-3xl leading-relaxed">
            Evaluating Indian cloud telephony, IVR, WhatsApp Business, and telecalling CRM providers? Review our side-by-side comparisons covering carrier interconnects, built-in CRM pipelines, progressive dialing, and commercial scoping. Contact us for pricing.
          </p>
        </Container>
      </section>

      <section className="py-14">
        <Container className="max-w-5xl space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {comparisons.map((item) => (
              <Card key={item.href} className="border-slate-200 hover:border-blue-300 transition-colors flex flex-col justify-between">
                <CardHeader className="space-y-2">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                    {item.focus}
                  </div>
                  <CardTitle className="text-lg font-bold text-slate-900">
                    <Link href={item.href} className="hover:text-blue-600 transition-colors">
                      {item.name}
                    </Link>
                  </CardTitle>
                  <CardDescription className="text-sm text-slate-600 leading-relaxed">
                    {item.summary}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Link
                    href={item.href}
                    className="inline-flex items-center text-xs font-semibold text-blue-600 hover:underline"
                  >
                    Read Full Comparison
                    <ArrowRight className="ml-1 h-3.5 w-3.5" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="rounded-2xl bg-slate-900 text-white p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400">
                <ShieldCheck className="h-4 w-4" />
                Unified Cloud Telephony + Telecalling CRM
              </div>
              <h2 className="text-2xl font-bold">Need Help Evaluating Your Current Telephony Setup?</h2>
              <p className="text-sm text-slate-300">
                Speak with our Bengaluru engineering team for an honest workflow walkthrough and tailored commercial quote. Contact us for pricing.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Button asChild variant="primary" size="lg">
                <a
                  href={buildServiceWhatsAppUrl("I'd like to compare Hanva with our current cloud telephony provider.", "/compare/")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageSquare className="mr-2 h-4 w-4" />
                  WhatsApp Sales Desk
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-transparent border-slate-700 text-white hover:bg-slate-800 hover:text-white">
                <Link href="/company/contact/">
                  <PhoneCall className="mr-2 h-4 w-4" />
                  Request a Demo
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
