# Hanva Technologies — External SEO, Directory & Subdomain Playbook

Use this playbook for external off-page authority, Google Search Console indexing, and subdomain crawl hygiene. All product copy is aligned to verified capabilities (`Contact us for pricing`).

---

## 1. Stop Subdomain Crawl Noise (`clerk.hanva.in` & `biz.hanva.in`)

In GSC `Pages.csv`, `clerk.hanva.in` recorded `521` impressions (`0` clicks) and `biz.hanva.in` appeared in search results. Add `X-Robots-Tag: noindex, nofollow` to those separate deployments so Google focuses crawl equity on `https://www.hanva.in/`.

### Option A — Vercel (`vercel.json` on `clerk.hanva.in` / `biz.hanva.in`)
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Robots-Tag", "value": "noindex, nofollow" }
      ]
    }
  ]
}
```

### Option B — Next.js (`next.config.mjs` on those subdomains)
```js
async headers() {
  return [
    {
      source: "/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    },
  ];
}
```

### Option C — `robots.txt` Fallback (if headers cannot be edited)
```txt
User-agent: *
Disallow: /
```

---

## 2. Google Search Console Action Checklist

1. Open Google Search Console for `https://www.hanva.in/`.
2. Go to **Sitemaps** → Submit `https://www.hanva.in/sitemap.xml`.
3. Use **URL Inspection → Request Indexing** for newly added high-intent URLs:
   - `https://www.hanva.in/compare/interakt-alternative/`
   - `https://www.hanva.in/compare/myoperator-alternative/`
   - `https://www.hanva.in/compare/ozonetel-alternative/`
   - `https://www.hanva.in/compare/mcube-alternative/`
   - `https://www.hanva.in/compare/kaleyra-alternative/`
   - `https://www.hanva.in/compare/servertel-alternative/`
   - `https://www.hanva.in/compare/sparktg-alternative/`
   - `https://www.hanva.in/compare/telecrm-alternative/`
   - `https://www.hanva.in/compare/`
   - `https://www.hanva.in/resources/restaurant-kot-software-guide/`
   - `https://www.hanva.in/resources/hair-salon-billing-and-gst-software/`
   - `https://www.hanva.in/resources/ivr-call-flow-mapping-guide/`
   - `https://www.hanva.in/resources/salon-staff-commission-and-payroll-guide/`
   - `https://www.hanva.in/resources/qr-ordering-for-cafes-and-qsr/`
   - `https://www.hanva.in/resources/progressive-dialer-for-outbound-sales/`
   - `https://www.hanva.in/resources/1800-toll-free-number-setup-india/`
   - `https://www.hanva.in/resources/virtual-mobile-number-vs-landline-did/`
   - `https://www.hanva.in/resources/whatsapp-business-api-pricing-india/`
   - `https://www.hanva.in/resources/crm-lead-assignment-and-attendance-guide/`
   - `https://www.hanva.in/resources/ecommerce-seo-checklist-india/`
   - `https://www.hanva.in/resources/custom-website-vs-template-for-indian-smbs/`
   - `https://www.hanva.in/resources/seo-checklist-for-indian-service-businesses/`
   - `https://www.hanva.in/resources/clinic-and-hospital-ivr-appointment-guide/`
4. Also request indexing for the `20` existing URLs currently marked **Discovered – currently not indexed** (`hanva-7/Table.csv`):
   - `https://www.hanva.in/website-development/`
   - `https://www.hanva.in/custom-software-development/`
   - `https://www.hanva.in/ecommerce-development/`
   - `https://www.hanva.in/seo-services/`
   - `https://www.hanva.in/google-ads-management/`
   - `https://www.hanva.in/social-media-marketing/`
   - `https://www.hanva.in/cloud-telephony/`
   - `https://www.hanva.in/crm-development/`
   - `https://www.hanva.in/saas-product-development/`
   - `https://www.hanva.in/industry/`
   - `https://www.hanva.in/locations/delhi-ncr/`
   - `https://www.hanva.in/portfolio/bankscart/`
   - `https://www.hanva.in/portfolio/bhramis/`
   - `https://www.hanva.in/portfolio/g7-hotels/`
   - `https://www.hanva.in/portfolio/g7-travels/`
   - `https://www.hanva.in/portfolio/kankoni-finsol/`
   - `https://www.hanva.in/portfolio/notequal/`
   - `https://www.hanva.in/portfolio/vertex-it-technologies/`
   - `https://www.hanva.in/resources/restaurant-billing-software-guide/`
   - `https://www.hanva.in/resources/software-development-cost-factors/`

---

## 3. Ready-to-Paste B2B Directory & Google Business Profile Copy

**Primary Website:** `https://www.hanva.in/`  
**Primary Contact / WhatsApp:** `+91 8423711043` (`https://wa.me/918423711043`)  
**Pricing Policy:** `Contact us for pricing`

### A. Company Profile (Google Business Profile, Clutch)
- **Company Name:** Hanva Technologies Private Limited
- **Tagline:** Technology, Software Development & Digital Growth Partner for Modern Businesses
- **Description:** Hanva Technologies builds business software, websites, e-commerce platforms, SEO/digital marketing campaigns, and cloud telephony solutions for Indian and global businesses. Flagship products include Hanva CRM (lead management, C2C calling, IVR, WhatsApp Business integration, and attendance), Hanva Salon Software, and Hanva Restaurant POS.

### B. Hanva CRM (G2, Capterra, SoftwareSuggest, TechJockey)
- **Categories:** CRM Software, Telecalling Software, Cloud Telephony / IVR
- **Target URL:** `https://www.hanva.in/products/crm/`
- **Short Summary:** Unified lead management, cloud calling, multi-level IVR, WhatsApp Business integration, and sales-team reporting for Indian businesses.
- **Verified Capabilities:**
  - Lead capture, CSV import, deduplication, and pipeline stages
  - Cloud C2C calling integrations and progressive auto-dialer workflows
  - Multi-level IVR routing and 5,000-row campaign scheduling
  - Authorized WhatsApp Business API (BSP) workflows
  - Call recording browser playback, attendance, and executive reporting

### C. Hanva Salon Software (G2, Capterra, SoftwareSuggest, TechJockey)
- **Categories:** Salon Management Software, Salon Billing Software, Appointment Scheduling
- **Target URL:** `https://www.hanva.in/products/salon-software/`
- **Short Summary:** Salon billing, GST invoicing, appointments, online booking mini-site, staff commissions, payroll, inventory auto-consumption, and loyalty software for Indian salons and spas.
- **Verified Capabilities:**
  - Fast checkout and GST-compliant billing
  - Appointment calendar and online booking mini-site
  - Customer visit history and loyalty tracking
  - Line-item stylist commission tracking and payroll summaries
  - Inventory auto-consumption and business reporting

### D. Hanva Restaurant POS (G2, Capterra, SoftwareSuggest, TechJockey)
- **Categories:** Restaurant POS Software, Restaurant Billing Software, KOT / Kitchen Management
- **Target URL:** `https://www.hanva.in/products/restaurant-pos/`
- **Short Summary:** Restaurant billing, GST invoicing, station-split KOT/KDS, QR table ordering, recipe BOM inventory, and dynamic UPI QR payments for Indian restaurants, cafes, QSRs, and cloud kitchens.
- **Verified Capabilities:**
  - Fast POS billing with Indian GST splits
  - Station-split KOT printing and Kitchen Display System (KDS) with duplicate-print lock
  - Browser-based QR table ordering
  - Recipe BOM inventory (FIFO/WAC) and offline IndexedDB queuing
  - Dynamic UPI QR payments and sales reporting (Partner REST APIs available; no native Swiggy/Zomato UI connectors)
