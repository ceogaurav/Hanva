import { ServiceLayout } from "@/components/shared/service-layout";

export const metadata = {
  title: "Social Media Marketing Services India — Brand Growth & Campaigns",
  description:
    "Social media marketing and Meta Ads campaign support by Hanva Technologies: structured content calendars, brand storytelling, and qualified enquiry funnels.",
  alternates: {
    canonical: "https://www.hanva.in/social-media-marketing/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.hanva.in/social-media-marketing/",
    siteName: "Hanva Technologies",
    title: "Social Media Marketing Services India | Hanva Technologies",
    description: "Consistent brand presence, editorial calendars, Meta campaigns, and creative direction.",
    images: [{ url: "https://www.hanva.in/og-image.png", width: 1200, height: 630, alt: "Hanva Social Media Marketing" }],
  },
};

export default function SocialMediaMarketingPage() {
  return (
    <ServiceLayout
      categoryBadge="Digital Marketing • Social Media & Meta"
      title="Social Media Marketing That Reinforces Brand Credibility and Demand"
      subtitle="Build a recognizable, trustworthy brand presence across Instagram, LinkedIn, and Facebook with consistent editorial calendars, refined creatives, and clean WhatsApp enquiry routing."
      problemStatement="Sporadic posting and disconnected graphics dilute buyer confidence when prospective customers research your brand after seeing an ad or hearing a referral."
      solutionOverview="Hanva plans and executes cohesive social media calendars and Meta campaign creatives tightly aligned with your website messaging, portfolio proof, and conversion channels."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Digital Marketing", href: "/digital-marketing/" },
        { label: "Social Media Marketing" },
      ]}
      whatsappMessage="Hello Hanva Team, I would like to enquire about Social Media Marketing services."
      contextRef="/social-media-marketing/"
      serviceType="Social Media Marketing Services India"
      canonicalUrl="https://www.hanva.in/social-media-marketing/"
      deliverables={[
        { tag: "Content Strategy", title: "Monthly Editorial Calendars", description: "Structured monthly schedules balancing product education, project showcases, and brand credibility." },
        { tag: "Creative Design", title: "On-Brand Visuals & Carousels", description: "Clean typography, cohesive visual layouts, and practical copywriting built around your brand identity." },
        { tag: "Meta Campaigns", title: "Paid Social & Retargeting Coordination", description: "Launch structured Instagram and Facebook campaigns linked directly to dedicated landing pages or WhatsApp." },
        { tag: "Channel Hygiene", title: "Profile Optimization & Link Architecture", description: "Align bios, highlights, and enquiry links so social visitors reach the right destination in one tap." },
        { tag: "Publishing Ops", title: "Scheduled Rollout & Approval Workflow", description: "Every monthly batch of creatives and captions is shared for stakeholder sign-off prior to publishing." },
        { tag: "Reporting", title: "Clear Monthly Summaries", description: "Straightforward reviews of content consistency, audience interactions, and next-month themes." },
      ]}
      stages={[
        { step: "01. BRAND VOICE", title: "Audience & Positioning Audit", description: "Review your brand identity, ideal buyer objections, and visual tone." },
        { step: "02. CALENDAR", title: "Monthly Concept & Approval", description: "Present topic pillars, post formats, and creative drafts for approval." },
        { step: "03. PUBLISH", title: "Consistent Execution", description: "Publish approved posts across LinkedIn, Instagram, and Facebook cleanly." },
        { step: "04. OPTIMIZE", title: "Creative & Topic Iteration", description: "Evaluate engagement patterns and sharpen topics for the following month." },
      ]}
      suitableCustomers={[
        { audience: "Retail, Textiles & Lifestyle", title: "Visual Consumer Brands", description: "Showcasing craftsmanship, seasonal drops, and storefront trust." },
        { audience: "Hospitality & Salons", title: "Experience-Driven Venues", description: "Building local city awareness and direct WhatsApp booking enquiries." },
        { audience: "B2B & Technology", title: "Corporate Brand Authority", description: "Maintaining executive credibility across LinkedIn for service and SaaS teams." },
      ]}
      portfolioExamples={[
        {
          slug: "notequal",
          name: "Not Equal",
          industry: "D2C Heritage Menswear",
          domain: "notequal.store",
          description: "Refined visual storytelling language pairing editorial menswear photography with collection messaging.",
          image: "/images/portfolio/notequal-desktop.webp",
        },
        {
          slug: "bhramis",
          name: "Bhramis Fabrics Pvt. Ltd.",
          industry: "Handloom Textiles",
          domain: "bhramis.com",
          description: "Brand positioning and WhatsApp wholesale communication across curated silk and cotton collections.",
          image: "/images/portfolio/bhramis-desktop.webp",
        },
        {
          slug: "g7-hotels",
          name: "G7 Hotels",
          industry: "Luxury Hospitality",
          domain: "g7hotels.in",
          description: "Cohesive hospitality presentation uniting luxury suite aesthetics, fine dining, and direct inquiries.",
          image: "/images/portfolio/g7-hotels-desktop.webp",
        },
      ]}
      relatedLinks={[
        { title: "Digital Marketing Hub", description: "See full-funnel SEO, Google Ads, and Meta coordination.", href: "/digital-marketing/" },
        { title: "Google Ads Management", description: "Pair social awareness with high-intent Google Search acquisition.", href: "/google-ads-management/" },
        { title: "SEO Services India", description: "Strengthen organic discovery alongside brand social profiles.", href: "/seo-services/" },
      ]}
      faqs={[
        {
          question: "Do we approve all creatives and captions before publishing?",
          answer: "Yes. All content calendars, visual assets, and copy are submitted for your team's approval before any post is scheduled.",
        },
        {
          question: "Which social platforms do you manage for Indian businesses?",
          answer: "We manage business presence and paid campaigns across Instagram, Facebook (Meta), and LinkedIn, tailored to whether your audience is B2C or B2B.",
        },
        {
          question: "Can social campaigns send enquiries directly to WhatsApp or CRM?",
          answer: "Yes. We configure click-to-WhatsApp ads and UTM-tagged landing pages so enquiries flow cleanly to your sales desk.",
        },
        {
          question: "How do you measure social media campaign performance?",
          answer: "We report on actual platform metrics—impressions, reach, engagement, ad clicks, and enquiry handoffs—without fabricating vanity projections.",
        },
        {
          question: "Can Social Media Marketing be bundled with SEO or Google Ads?",
          answer: "Yes. Many businesses combine Social Media Marketing with SEO and Google Ads under one digital growth scope. Contact us for pricing.",
        },
      ]}
    />
  );
}
