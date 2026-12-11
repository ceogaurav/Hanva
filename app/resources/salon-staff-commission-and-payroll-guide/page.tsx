import Link from "next/link";
import { ArticleLayout } from "@/components/shared/article-layout";
import { buildSaasDemoWhatsAppUrl } from "@/lib/config";

export const metadata = {
  title: "Salon Staff Commission & Payroll Software Guide for Indian Salons",
  description:
    "How salon management software tracks stylist commissions, service splits, retail incentives, and monthly payroll summaries for Indian salons and spas.",
  alternates: {
    canonical: "https://www.hanva.in/resources/salon-staff-commission-and-payroll-guide/",
  },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.hanva.in/resources/salon-staff-commission-and-payroll-guide/",
    siteName: "Hanva Technologies",
    title: "Salon Staff Commission & Payroll Software Guide | Hanva Technologies",
    description:
      "Automate stylist attribution, tiered commission slabs, retail sales incentives, and monthly payroll calculations in your salon.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "Salon Staff Commission & Payroll Guide" }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Salon Staff Commission & Payroll Software Guide for Indian Salons",
  description:
    "Practical guide to automating salon stylist commissions, multi-staff service splits, and payroll summaries using salon management software.",
  author: {
    "@type": "Organization",
    name: "Hanva Engineering & Editorial Board",
    url: "https://www.hanva.in/company/about/",
  },
  publisher: {
    "@type": "Organization",
    name: "Hanva Technologies Private Limited",
    logo: { "@type": "ImageObject", url: "https://www.hanva.in/icon.png" },
  },
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  mainEntityOfPage: "https://www.hanva.in/resources/salon-staff-commission-and-payroll-guide/",
};

const faqs = [
  {
    question: "How does salon software calculate staff commissions accurately?",
    answer:
      "At billing checkout, each service and retail product is tagged to the stylist or therapist who performed the work. The software applies configured percentage or flat commission rules automatically and compiles monthly payout reports.",
  },
  {
    question: "What if two stylists work on the same client visit?",
    answer:
      "Line-item staff attribution lets the front desk assign a hairstylist to the haircut line item and a technician to the colour or spa treatment on the same invoice, keeping credit split cleanly.",
  },
  {
    question: "Does Hanva Salon Software support payroll summaries?",
    answer:
      "Yes. Hanva Salon Software tracks staff commissions, service revenue attribution, and payroll summaries alongside GST billing, appointments, and inventory. Contact us for pricing.",
  },
];

export default function SalonCommissionPayrollGuidePage() {
  return (
    <ArticleLayout
      pillarBadge="Salon Software"
      pillarHref="/products/salon-software/"
      title="Salon Staff Commission & Payroll Software Guide for Indian Salons"
      subtitle="Eliminate end-of-month spreadsheet disputes with line-item stylist attribution, transparent commission rules, and automated payroll summaries."
      readTime="7 min read"
      publishDate="December 2026"
      whatsappRef="/resources/salon-staff-commission-and-payroll-guide/"
      customWhatsappUrl={buildSaasDemoWhatsAppUrl("salon")}
      ctaButtonLabel="Request a Salon Software Demo"
      ctaBannerTitle="Automate Salon Commissions & Billing with Hanva"
      ctaBannerDescription="See how Hanva Salon Software tracks stylist attribution, GST invoices, appointments, and inventory auto-consumption. Contact us for pricing."
      relatedHeading="Explore Salon Software Guides"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Resources", href: "/resources/" },
        { label: "Salon Staff Commission & Payroll Guide" },
      ]}
      executiveSummary="Calculating stylist commissions manually from paper job cards is error-prone and consumes hours every month. Integrating staff attribution directly into your salon POS checkout ensures every haircut, colour treatment, and retail bottle sale feeds cleanly into monthly commission and payroll reports."
      tableOfContents={[
        { id: "commission-models", title: "1. Common Salon Commission Models in India" },
        { id: "checkout-attribution", title: "2. Line-Item Stylist Attribution at Checkout" },
        { id: "payroll-transparency", title: "3. Transparent Monthly Payroll Summaries" },
        { id: "hanva-fit", title: "4. Hanva Salon Software Capabilities" },
      ]}
      schemaData={articleSchema}
      relatedProducts={[
        {
          title: "Hanva Salon Software",
          description: "GST billing, appointments, staff commissions, payroll & inventory.",
          href: "/products/salon-software/",
        },
        {
          title: "Hair Salon Billing & GST Guide",
          description: "Fast checkout, GST invoicing, and back-bar stock tracking.",
          href: "/resources/hair-salon-billing-and-gst-software/",
        },
      ]}
      relatedIndustries={[
        {
          title: "Salons, Spas & Beauty Studios",
          description: "Front-desk scheduling, retention, and staff management.",
          href: "/industry/salons-and-spas/",
        },
      ]}
      faqs={faqs}
    >
      <section id="commission-models" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">1. Common Salon Commission Models in India</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
          <li><strong>Flat Service Percentage:</strong> A fixed percentage of net service revenue (excluding GST) credited per completed appointment.</li>
          <li><strong>Service vs. Retail Split:</strong> Separate commission rates for high-margin hair/skin services versus retail take-home products.</li>
          <li><strong>Base Salary + Incentive Threshold:</strong> Monthly salary paired with performance commissions once a stylist crosses a target revenue slab.</li>
        </ul>
      </section>

      <section id="checkout-attribution" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">2. Line-Item Stylist Attribution at Checkout</h2>
        <p>
          Assigning a staff member per invoice line item rather than per entire bill is essential when clients combine hair, nail, and spa services in one visit. It also ties back-bar product consumption accurately to the performing stylist.
        </p>
      </section>

      <section id="payroll-transparency" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">3. Transparent Monthly Payroll Summaries</h2>
        <p>
          When commission logs update automatically on every paid bill, salon owners can review daily and monthly staff revenue reports in real time and export clean payroll summaries without manual register audits.
        </p>
      </section>

      <section id="hanva-fit" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">4. Verified Hanva Salon Software Scope</h2>
        <p>
          Explore{" "}
          <Link href="/products/salon-software/" className="text-blue-600 font-semibold hover:underline">
            Hanva Salon Software
          </Link>{" "}
          for GST billing, appointments, online booking mini-sites, staff commissions, payroll, inventory auto-consumption, and loyalty tracking. Contact us for pricing.
        </p>
      </section>
    </ArticleLayout>
  );
}
