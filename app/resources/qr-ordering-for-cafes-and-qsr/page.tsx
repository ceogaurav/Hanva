import Link from "next/link";
import { ArticleLayout } from "@/components/shared/article-layout";
import { buildSaasDemoWhatsAppUrl } from "@/lib/config";

export const metadata = {
  title: "QR Ordering for Cafes, QSRs & Restaurants: POS & KOT Guide",
  description:
    "How QR table ordering connects directly to restaurant POS billing, station-split KOT/KDS kitchen queues, and UPI QR payments for Indian cafes and restaurants.",
  alternates: {
    canonical: "https://www.hanva.in/resources/qr-ordering-for-cafes-and-qsr/",
  },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "https://www.hanva.in/resources/qr-ordering-for-cafes-and-qsr/",
    siteName: "Hanva Technologies",
    title: "QR Ordering for Cafes, QSRs & Restaurants | Hanva Technologies",
    description:
      "Speed up table turns and reduce counter queues with scan-to-order QR menus synced directly to KOT/KDS and GST billing.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "QR Ordering for Cafes & QSRs" }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "QR Ordering for Cafes, QSRs & Restaurants: POS & KOT Guide",
  description:
    "Operational guide to implementing QR table ordering connected to restaurant POS, KOT/KDS kitchens, and dynamic UPI QR payments in India.",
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
  mainEntityOfPage: "https://www.hanva.in/resources/qr-ordering-for-cafes-and-qsr/",
};

const faqs = [
  {
    question: "How does QR table ordering work with restaurant POS?",
    answer:
      "Diners scan a table-specific QR code on their phone, browse the live menu with modifiers, and submit their order. The POS links the order to that table and routes items to the kitchen KOT/KDS automatically.",
  },
  {
    question: "Does QR ordering require customers to download an app?",
    answer:
      "No. QR ordering runs directly in standard mobile browsers so guests can browse and order in seconds without installing anything.",
  },
  {
    question: "How is Hanva Restaurant POS priced?",
    answer:
      "Contact us for pricing and a live demonstration via WhatsApp (+91 8423711043).",
  },
];

export default function QrOrderingCafesQsrGuidePage() {
  return (
    <ArticleLayout
      pillarBadge="Restaurant POS"
      pillarHref="/products/restaurant-pos/"
      title="QR Ordering for Cafes, QSRs &amp; Restaurants: POS &amp; KOT Guide"
      subtitle="Let guests scan, customize, and order from their table while orders flow directly into your POS billing queue and kitchen KDS."
      readTime="7 min read"
      publishDate="December 2026"
      whatsappRef="/resources/qr-ordering-for-cafes-and-qsr/"
      customWhatsappUrl={buildSaasDemoWhatsAppUrl("pos")}
      ctaButtonLabel="Request a Restaurant POS Demo"
      ctaBannerTitle="See QR Ordering & KOT Sync in Hanva Restaurant POS"
      ctaBannerDescription="Explore table QR ordering, station-split KOT/KDS, recipe inventory, and GST billing with our team. Contact us for pricing."
      relatedHeading="Explore Restaurant POS Guides"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Resources", href: "/resources/" },
        { label: "QR Ordering for Cafes & QSRs" },
      ]}
      executiveSummary="During weekend cafe rushes and busy lunch hours, waiting for a captain to take an order slows table turnover. Connecting table QR ordering directly to your restaurant POS eliminates manual order re-entry, speeds up add-on orders like desserts or coffees, and keeps every item synchronized with kitchen KOTs and GST billing."
      tableOfContents={[
        { id: "qr-workflow", title: "1. End-to-End QR Table Ordering Workflow" },
        { id: "kitchen-sync", title: "2. Syncing QR Orders with KOT & KDS" },
        { id: "payments-gst", title: "3. UPI QR Settlement & GST Compliance" },
        { id: "hanva-fit", title: "4. Hanva Restaurant POS Capabilities" },
      ]}
      schemaData={articleSchema}
      relatedProducts={[
        {
          title: "Hanva Restaurant POS",
          description: "POS billing, QR ordering, KOT/KDS, inventory & GST.",
          href: "/products/restaurant-pos/",
        },
        {
          title: "Restaurant KOT Software Guide",
          description: "Station-split KOT routing and duplicate-print protection.",
          href: "/resources/restaurant-kot-software-guide/",
        },
      ]}
      relatedIndustries={[
        {
          title: "Restaurants, Cafes & QSRs",
          description: "Dine-in, takeaway, and kitchen workflow automation.",
          href: "/industry/restaurants-and-cafes/",
        },
      ]}
      faqs={faqs}
    >
      <section id="qr-workflow" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">1. End-to-End QR Table Ordering Workflow</h2>
        <p>
          Each table displays a unique QR code mapped to its table number in the POS. When guests scan the code, they view live item availability, modifiers, and add-ons directly in their mobile browser—freeing front-of-house staff to focus on hospitality and food running.
        </p>
      </section>

      <section id="kitchen-sync" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">2. Syncing QR Orders with KOT &amp; KDS</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
          <li><strong>Zero Manual Re-Punching:</strong> Orders flow directly from QR submission to the active table check and kitchen station printers or KDS.</li>
          <li><strong>Easy Mid-Meal Add-Ons:</strong> Guests can order a second beverage or dessert in two taps without flagging down a server.</li>
          <li><strong>Menu Sync:</strong> Marking an item out of stock in the POS updates the QR menu immediately.</li>
        </ul>
      </section>

      <section id="payments-gst" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">3. UPI QR Settlement &amp; GST Compliance</h2>
        <p>
          When guests are ready to leave, the cashier settles the consolidated table check via dynamic UPI QR, card, or cash with Indian GST splits printed cleanly on the final bill.
        </p>
      </section>

      <section id="hanva-fit" className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">4. Verified Hanva Restaurant POS Scope</h2>
        <p>
          Explore{" "}
          <Link href="/products/restaurant-pos/" className="text-blue-600 font-semibold hover:underline">
            Hanva Restaurant POS
          </Link>{" "}
          for QR table ordering, station-split KOT/KDS, GST billing, inventory, and sales reporting. Note that Hanva Restaurant POS does not include native Swiggy/Zomato UI connectors. Contact us for pricing.
        </p>
      </section>
    </ArticleLayout>
  );
}
