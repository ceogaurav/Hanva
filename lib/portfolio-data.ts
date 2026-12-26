export type PortfolioCategoryFilter =
  | "All Projects"
  | "Finance"
  | "E-commerce"
  | "Technology"
  | "Hospitality"
  | "Travel"
  | "Real Estate";

export interface PortfolioScreenshotSet {
  desktop: string;
  section?: string;
  mobile?: string;
  desktopAlt: string;
  sectionAlt?: string;
  mobileAlt?: string;
}

export interface PortfolioProject {
  slug: string;
  name: string;
  categoryFilter: Exclude<PortfolioCategoryFilter, "All Projects">;
  industryLabel: string;
  liveUrl?: string;
  displayDomain: string;
  liveStatus: "live" | "deployment_paused" | "pre_hosting";
  liveStatusNote?: string;
  shortDescription: string;
  clientIntroduction: string;
  projectOverview: string;
  businessRequirements: string[];
  challengesAddressed: string[];
  websiteStrategy: string;
  designAndDevApproach: string[];
  seoWorkPerformed: string[];
  deliverables: string[];
  relatedServiceLinks: Array<{ label: string; href: string; description: string }>;
  screenshots?: PortfolioScreenshotSet;
  authorizationNotice: string;
}

export const PORTFOLIO_FILTER_CATEGORIES: PortfolioCategoryFilter[] = [
  "All Projects",
  "Finance",
  "E-commerce",
  "Technology",
  "Hospitality",
  "Travel",
  "Real Estate",
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "bankscart",
    name: "BanksCart",
    categoryFilter: "Finance",
    industryLabel: "Finance / Financial Technology",
    liveUrl: "https://www.bankscart.com/",
    displayDomain: "bankscart.com",
    liveStatus: "live",
    shortDescription:
      "Multi-bank financial comparison website enabling visitors to evaluate loan rates, credit cards, EMI calculators, and credit score checks across Indian banks.",
    clientIntroduction:
      "BanksCart is an Indian financial comparison platform helping borrowers and applicants compare personal, home, and business loan interest rates, credit cards, and free credit score checks across Indian commercial banks.",
    projectOverview:
      "Hanva Technologies partnered on website development, clear product-comparison information architecture, and financial-intent SEO foundations so borrowers can move seamlessly from rate discovery to eligibility enquiry.",
    businessRequirements: [
      "Present multiple financial verticals—Personal Loans, Home Loans, Business Loans, Credit Cards, CIBIL Score, and EMI Calculators—within an intuitive navigation hierarchy.",
      "Design an immediate interactive hero comparison experience so visitors can evaluate loan amounts, tenures, and indicative interest rates without page clutter.",
      "Establish high visual trust and institutional clarity suitable for regulated financial comparisons.",
      "Ensure fast, mobile-first browsing across Indian mobile networks and screen sizes.",
    ],
    challengesAddressed: [
      "Simplifying dense financial comparison parameters (interest rates, tenure horizons, fee disclosures) into scannable product cards.",
      "Structuring numerous financial categories without creating confusing menus or overwhelming mobile screens.",
      "Organizing service hubs for Loans, Cards, Calculators, and Credit Health with clean canonical URLs and crawlable internal links.",
    ],
    websiteStrategy:
      "Built an authoritative dark-and-light visual contrast hero anchored around a transparent eligibility calculator, followed by categorized lending partner grids and structured loan product showcases.",
    designAndDevApproach: [
      "Engineered a high-contrast navigation system grouping Credit Score, Loans, Cards, Calculators, and Resources cleanly.",
      "Designed modular product comparison cards for Personal, Business, Home Loans, and Credit Cards with clear disclosure badges.",
      "Built responsive mobile layouts preserving clear call-to-action accessibility above the fold.",
    ],
    seoWorkPerformed: [
      "Structured page titles and meta descriptions around commercial loan comparison, credit card, and credit score search intent.",
      "Organized logical H1–H3 heading hierarchy across primary loan comparison sections and borrower FAQ blocks.",
      "Aligned category navigation and contextual cross-links between loan hubs, credit score resources, and EMI calculators.",
      "Applied clean metadata and crawl-friendly page rendering hygiene for high-value financial pages.",
    ],
    deliverables: [
      "Full Website UI/UX & Responsive Architecture",
      "Multi-Product Financial Navigation & Hero Interface",
      "Loan, Credit Card & Bank Partner Showcase Sections",
      "Technical & On-Page Financial SEO Structuring",
      "Conversion & Eligibility Enquiry Pathways",
    ],
    relatedServiceLinks: [
      {
        label: "Website Development Services",
        href: "/website-development/",
        description: "High-trust corporate and fintech web platforms built for conversion and clarity.",
      },
      {
        label: "SEO Services India",
        href: "/seo-services/",
        description: "Commercial search architecture, schema structuring, and category optimization.",
      },
      {
        label: "Hanva CRM for Financial Teams",
        href: "/products/crm/",
        description: "Manage inbound loan enquiries, document verification, and follow-up calling.",
      },
    ],
    screenshots: {
      desktop: "/images/portfolio/bankscart-desktop.webp",
      section: "/images/portfolio/bankscart-section.webp",
      mobile: "/images/portfolio/bankscart-mobile.webp",
      desktopAlt: "BanksCart desktop website homepage showing loan rate comparison hero and calculator",
      sectionAlt: "BanksCart financial products grid and scheduled commercial bank comparison section",
      mobileAlt: "BanksCart responsive mobile layout view",
    },
    authorizationNotice:
      "Public website screenshot captured for portfolio showcase reference. Official client brand logo usage, internal performance metrics, and written testimonials remain subject to formal client authorization.",
  },
  {
    slug: "kankoni-finsol",
    name: "Kankoni FinSol",
    categoryFilter: "Finance",
    industryLabel: "Financial Services",
    liveUrl: "https://kankonifinsol.com/",
    displayDomain: "kankonifinsol.com",
    liveStatus: "live",
    shortDescription:
      "Modern financial services website presenting multi-bank loan assistance, EMI tools, and multi-channel WhatsApp and telephone lead generation.",
    clientIntroduction:
      "Kankoni FinSol is a financial solutions partner assisting individuals and businesses with personal loans, business loans, home loans, loans against property, working capital, machinery loans, and insurance products across India.",
    projectOverview:
      "Hanva Technologies delivered a bright, approachable financial advisory website connecting visitors directly to eligibility checks, EMI calculators, loan comparisons, and instant WhatsApp advisor support.",
    businessRequirements: [
      "Communicate multi-bank lending reach clearly while keeping application pathways simple for first-time borrowers.",
      "Provide direct utility access to an EMI Calculator, Loan Comparison module, and consultation booking.",
      "Enable rapid phone and WhatsApp enquiry initiation for relationship-driven loan processing.",
    ],
    challengesAddressed: [
      "Making a wide portfolio (7+ loan categories plus life, health, and motor insurance) easy to navigate without overwhelming visitors.",
      "Balancing institutional credibility with approachable doorstep advisory messaging and mobile usability.",
    ],
    websiteStrategy:
      "Centered the experience on a clean light aesthetic with strong primary CTAs (Apply Now, Check Eligibility, WhatsApp Expert, Book Consultation) and clear partner institution visibility.",
    designAndDevApproach: [
      "Crafted a clean top navigation bar integrating direct phone contact alongside product dropdowns, EMI Calculator, and Compare tools.",
      "Structured multi-category lending and insurance service cards for quick scanning across desktop and mobile viewports.",
      "Integrated persistent WhatsApp and quick-action pathways for high-intent borrowers.",
    ],
    seoWorkPerformed: [
      "Aligned page titles, metadata, and service headings with core Indian lending keywords (personal, business, home, and mortgage loans).",
      "Created clear URL organization separating utility tools (EMI Calculator, Compare) from advisory service information.",
      "Implemented clean HTML semantics and mobile viewport optimization for local financial search visibility.",
    ],
    deliverables: [
      "Financial Advisory Website Design & Development",
      "EMI Calculator & Loan Comparison Journey Structuring",
      "WhatsApp & Direct Call Conversion Architecture",
      "On-Page SEO & Metadata Implementation",
    ],
    relatedServiceLinks: [
      {
        label: "Website Development Services",
        href: "/website-development/",
        description: "Conversion-oriented business websites designed for Indian service firms.",
      },
      {
        label: "Google Ads Management",
        href: "/google-ads-management/",
        description: "Capture active loan and advisory search demand with structured landing pages.",
      },
      {
        label: "Custom Software & CRM Development",
        href: "/crm-development/",
        description: "Tailored lead workflows and document tracking for financial distributors.",
      },
    ],
    screenshots: {
      desktop: "/images/portfolio/kankoni-finsol-desktop.webp",
      section: "/images/portfolio/kankoni-finsol-section.webp",
      mobile: "/images/portfolio/kankoni-finsol-mobile.webp",
      desktopAlt: "Kankoni FinSol desktop homepage showing hero headline and WhatsApp consultation CTAs",
      sectionAlt: "Kankoni FinSol partner bank grid and lending categories section",
      mobileAlt: "Kankoni FinSol mobile homepage showing responsive buttons and navigation",
    },
    authorizationNotice:
      "Public website screenshot captured for portfolio showcase reference. Official client brand logo usage, internal performance metrics, and written testimonials remain subject to formal client authorization.",
  },
  {
    slug: "notequal",
    name: "Not Equal",
    categoryFilter: "E-commerce",
    industryLabel: "E-commerce / Online Retail",
    liveUrl: "https://notequal.store/",
    displayDomain: "notequal.store",
    liveStatus: "live",
    shortDescription:
      "Luxury heritage menswear e-commerce storefront blending editorial visual storytelling with structured category discovery and appointment booking.",
    clientIntroduction:
      "Not Equal (notequal.store) is a heritage menswear brand focused on ceremonial attire, shirts, trousers, blazers, waistcoats, and artisanal menswear accessories in India.",
    projectOverview:
      "Hanva Technologies supported the digital storefront presentation, editorial brand positioning, collection navigation, and online retail user experience across desktop and mobile shoppers.",
    businessRequirements: [
      "Deliver an editorial, luxury retail atmosphere worthy of artisanal menswear rather than a generic marketplace template.",
      "Showcase distinct collections (Wedding Royale, Permapress Shirts, The Gentleman's Club, Heritage Collection) cleanly.",
      "Combine seamless online shopping (search, account, bag, order tracking) with concierge appointment booking.",
    ],
    challengesAddressed: [
      "Maintaining refined serif/editorial typography and full-bleed campaign imagery without sacrificing mobile navigation simplicity.",
      "Organizing both online product browsing and ceremonial appointment journeys under a single cohesive storefront.",
    ],
    websiteStrategy:
      "Paired full-bleed campaign sliders with restrained luxury typography, clear collection pathways (Shirts, Trousers, Blazers, Waistcoats, Accessories), and dedicated Concierge and Privilege Club touchpoints.",
    designAndDevApproach: [
      "Structured minimalist luxury header combining collection menus, editorial links (The House, Craftsmanship), search, account, Book Appointment, and bag.",
      "Crafted responsive carousel and category storytelling blocks tailored for high-resolution menswear imagery on mobile and desktop.",
      "Maintained clean footer governance links including Track Order, Returns & Exchange, and customer support navigation.",
    ],
    seoWorkPerformed: [
      "Structured descriptive collection headings and metadata aligned with heritage menswear and ceremonial apparel categories.",
      "Organized clean category and product navigation hierarchies supporting search engine crawling of core apparel lines.",
      "Optimized image alt descriptions and responsive semantic markup across editorial showcase blocks.",
    ],
    deliverables: [
      "Luxury D2C E-commerce Storefront UI & Structure",
      "Collection Showcase & Editorial Storytelling Sections",
      "Concierge & Appointment Journey Integration",
      "Responsive Mobile Storefront & Retail SEO Foundation",
    ],
    relatedServiceLinks: [
      {
        label: "E-commerce Development",
        href: "/ecommerce-development/",
        description: "Custom online storefronts engineered for D2C retail and brand differentiation.",
      },
      {
        label: "SEO Services India",
        href: "/seo-services/",
        description: "E-commerce category SEO, schema hygiene, and search architecture.",
      },
      {
        label: "Social Media Marketing",
        href: "/social-media-marketing/",
        description: "Consistent visual storytelling and campaign direction for consumer brands.",
      },
    ],
    screenshots: {
      desktop: "/images/portfolio/notequal-desktop.webp",
      section: "/images/portfolio/notequal-section.webp",
      mobile: "/images/portfolio/notequal-mobile.webp",
      desktopAlt: "Not Equal online retail storefront desktop hero for Wedding Royale collection",
      sectionAlt: "Not Equal Heritage Luxury editorial section and collection links",
      mobileAlt: "Not Equal responsive mobile storefront layout",
    },
    authorizationNotice:
      "Public storefront screenshot captured for portfolio showcase reference. Official client brand logo usage, sales metrics, and written testimonials remain subject to formal client authorization.",
  },
  {
    slug: "vertex-it-technologies",
    name: "Vertex IT Technologies",
    categoryFilter: "Technology",
    industryLabel: "IT / Career Technology & Training",
    liveUrl: "https://www.vertexittechnologies.com/",
    displayDomain: "vertexittechnologies.com",
    liveStatus: "live",
    shortDescription:
      "Clean, outcome-oriented corporate web presence for a Bengaluru technical career training and placement institute featuring interactive learning paths.",
    clientIntroduction:
      "Vertex IT Technologies is a Bengaluru-based professional career training institute offering practical, job-oriented training programs—including specialized financial/mortgage technology domains—with mentorship and placement assistance.",
    projectOverview:
      "Hanva Technologies designed and structured a crisp, high-trust digital platform highlighting curriculum depth, hybrid learning workflows, open opportunities, and instant WhatsApp/counsellor enquiry conversion.",
    businessRequirements: [
      "Position the institute professionally for serious graduates and career switchers seeking structured skills and placement readiness.",
      "Clearly explain specialized domain training tracks, curriculum phases, and practical case-study methodology.",
      "Offer immediate WhatsApp, telephone, and counsellor inquiry pathways on both desktop and mobile.",
    ],
    challengesAddressed: [
      "Differentiating a practical, career-focused training platform from generic coaching websites.",
      "Making multi-step career progression (Foundations -> Skills -> Practice -> Career) immediately understandable above the fold.",
    ],
    websiteStrategy:
      "Designed an executive light interface accented by a deep navy-to-teal interactive career-path visual widget in the hero, reinforced by structured curriculum cards and sticky mobile counsellor actions.",
    designAndDevApproach: [
      "Built a structured navigation bar connecting Home, Courses, Placement, Jobs, Success Stories, Blog, and Contact.",
      "Engineered a sticky top utility strip and dedicated mobile action bar (WhatsApp, Call, Counsellor) for friction-free student enquiries.",
      "Created scannable feature cards highlighting Hybrid Learning, Industry-Oriented Curriculum, and Placement Assistance.",
    ],
    seoWorkPerformed: [
      "Structured page titles, meta descriptions, and Bengaluru regional signals for professional career training searches.",
      "Built clean internal architecture separating course catalogs, job boards, placement resources, and editorial blog articles.",
      "Ensured accessible semantic headings and responsive mobile layout compliance.",
    ],
    deliverables: [
      "Corporate Website Design & Development",
      "Structured Course & Career-Path Visual Components",
      "Multi-Channel Enquiry Flows (WhatsApp, Call, Counsellor)",
      "Bengaluru Local & Educational SEO Structuring",
    ],
    relatedServiceLinks: [
      {
        label: "Website Development Services",
        href: "/website-development/",
        description: "Credibility-driven corporate and institutional websites.",
      },
      {
        label: "SEO Services India",
        href: "/seo-services/",
        description: "Local and commercial SEO architecture for regional institutes and B2B firms.",
      },
      {
        label: "Custom Software Development",
        href: "/custom-software-development/",
        description: "Custom portals, student LMS dashboards, and operational tools.",
      },
    ],
    screenshots: {
      desktop: "/images/portfolio/vertex-it-desktop.webp",
      section: "/images/portfolio/vertex-it-section.webp",
      mobile: "/images/portfolio/vertex-it-mobile.webp",
      desktopAlt: "Vertex IT Technologies desktop homepage showing skill-building hero and career path panel",
      sectionAlt: "Vertex IT Technologies feature cards covering practical learning and curriculum",
      mobileAlt: "Vertex IT Technologies mobile layout with WhatsApp, Call, and Counsellor action bar",
    },
    authorizationNotice:
      "Public website screenshot captured for portfolio showcase reference. Official client brand logo usage, internal placement metrics, and written testimonials remain subject to formal client authorization.",
  },
  {
    slug: "bhramis",
    name: "Bhramis",
    categoryFilter: "E-commerce",
    industryLabel: "Handloom Textiles & Online Catalog (Verified via Live Site; Formal Tag Pending)",
    liveUrl: "https://www.bhramis.com/",
    displayDomain: "bhramis.com",
    liveStatus: "live",
    shortDescription:
      "Digital storefront and wholesale enquiry website built for Bhramis Fabrics Pvt. Ltd. in Bengaluru, showcasing handloom silk and cotton saree collections.",
    clientIntroduction:
      "Bhramis Fabrics Pvt. Ltd. (bhramis.com) is a Bengaluru-based textile business offering handloom silk and cotton sarees—including Kanjivaram, Mysore, Pochampally, and Konrad silks—to retailers, boutiques, and wholesale buyers.",
    projectOverview:
      "Hanva Technologies delivered the website architecture, visual catalog showcase, and dual retail/wholesale enquiry flows (WhatsApp pre-booking and direct contact) while supporting their phased full-catalog rollout.",
    businessRequirements: [
      "Create a refined digital presence honoring authentic Indian handloom craftsmanship while clearly serving retail and B2B boutique/wholesale buyers.",
      "Organize distinct handloom weave collections (Kanjivaram, Mysore, Pochampally, Konrad, Handloom Cotton, and Handloom Silk) cleanly.",
      "Capture wholesale and advance booking enquiries directly on WhatsApp and telephone during catalog expansion.",
    ],
    challengesAddressed: [
      "Translating the texture, color, and craft heritage of traditional handloom textiles into a clean, modern commercial web interface.",
      "Communicating clear wholesale readiness alongside launching-soon catalog notifications without confusing visitors.",
    ],
    websiteStrategy:
      "Combined editorial typography and craft-focused storytelling with prominent collection browsing links and high-visibility WhatsApp/telephone wholesale enquiry buttons.",
    designAndDevApproach: [
      "Designed a crisp light layout contrasting navy and warm gold tones with rich product photography.",
      "Built collection preview cards, new arrival product highlights, and structured About Us and Wholesale Enquiry pathways.",
      "Ensured seamless mobile responsiveness with quick navigation across Collections, All Products, and Contact Us.",
    ],
    seoWorkPerformed: [
      "Aligned metadata, page titles, and heading tags around handloom silk and cotton saree terminology verified on the business's catalog.",
      "Created descriptive collection links and alt attributes supporting search discovery across specific handloom categories.",
      "Maintained clean canonical and semantic page structure ready for ongoing catalog expansion.",
    ],
    deliverables: [
      "Digital Catalog & Storefront UI Design",
      "Collection Taxonomy & Product Showcase Layouts",
      "Wholesale WhatsApp & Direct Enquiry Integration",
      "Responsive Mobile View & Foundational On-Page SEO",
    ],
    relatedServiceLinks: [
      {
        label: "E-commerce Development",
        href: "/ecommerce-development/",
        description: "Online catalogs and custom D2C/B2B ordering portals.",
      },
      {
        label: "Website Development Services",
        href: "/website-development/",
        description: "Business websites built for speed, visual craft, and mobile buyers.",
      },
      {
        label: "SEO Services India",
        href: "/seo-services/",
        description: "Catalog taxonomy and organic product search structure.",
      },
    ],
    screenshots: {
      desktop: "/images/portfolio/bhramis-desktop.webp",
      section: "/images/portfolio/bhramis-section.webp",
      mobile: "/images/portfolio/bhramis-mobile.webp",
      desktopAlt: "Bhramis Fabrics Pvt. Ltd. desktop homepage showcasing handloom silk sarees and wholesale enquiry CTAs",
      sectionAlt: "Bhramis textile heritage story section and weave craft imagery",
      mobileAlt: "Bhramis responsive mobile storefront view",
    },
    authorizationNotice:
      "Public storefront screenshot captured for portfolio showcase reference. Business category details reflect publicly visible copy on bhramis.com; formal category sign-off, logo permissions, and commercial metrics remain subject to client authorization.",
  },
  {
    slug: "g7-hotels",
    name: "G7 Hotels",
    categoryFilter: "Hospitality",
    industryLabel: "Hospitality / Hotels & Fine Dining",
    liveUrl: "https://g7hotels.in/",
    displayDomain: "g7hotels.in",
    liveStatus: "live",
    shortDescription:
      "Luxury hospitality website featuring curated room and suite showcases, fine-dining experiences, stay availability search, and direct booking CTAs.",
    clientIntroduction:
      "G7 Hotels (g7hotels.in) is a hospitality brand presenting luxury hotel accommodations, suites, fine dining restaurants, spa and wellness amenities, and event hosting.",
    projectOverview:
      "Hanva Technologies crafted an atmospheric, hospitality-driven digital experience centered on immediate room availability checking, suite discovery, dining highlights, and direct reservation enquiries.",
    businessRequirements: [
      "Convey luxury hospitality aesthetics above the fold with immersive property photography and refined serif headings.",
      "Provide an intuitive check-in/check-out and guest availability search bar directly on the hero screen.",
      "Highlight distinct revenue pillars—Rooms & Suites, Fine Dining, Spa & Wellness, Events, and Direct Booking Offers.",
    ],
    challengesAddressed: [
      "Ensuring contrast and readability of booking controls, navigation menus, and reservation buttons over rich hospitality imagery.",
      "Presenting privacy controls cleanly alongside clear booking actions on both desktop and mobile screens.",
    ],
    websiteStrategy:
      "Designed a dark-and-gold luxury visual system paired with clean white content sections highlighting service pillars, suite tiers, and dining venues.",
    designAndDevApproach: [
      "Engineered top reservation navigation (Rooms & Suites, Dining, Experiences, Spa & Wellness, Events, Offers, Book Now) with direct contact access.",
      "Integrated an interactive Check-in / Check-out / Guests search bar in the hero alongside curated Presidential and Royal Suite previews.",
      "Implemented responsive mobile hospitality layouts keeping direct phone and booking controls accessible.",
    ],
    seoWorkPerformed: [
      "Structured hospitality metadata and headings around luxury accommodations, suites, dining, and stay reservations.",
      "Organized logical navigation hierarchies connecting room discovery, dining concepts, offers, and contact details.",
      "Implemented descriptive image attributes and clean canonical hospitality page structure.",
    ],
    deliverables: [
      "Luxury Hospitality Website Design & UI Architecture",
      "Room Availability Search Widget & Suite Showcases",
      "Fine Dining, Wellness & Events Presentation Sections",
      "Responsive Mobile UX & Hospitality SEO Hygiene",
    ],
    relatedServiceLinks: [
      {
        label: "Website Development Services",
        href: "/website-development/",
        description: "Brand-differentiated websites for hospitality, lifestyle, and service businesses.",
      },
      {
        label: "Hanva Restaurant POS",
        href: "/products/restaurant-pos/",
        description: "Explore Hanva's F&B POS, KDS, and dining operations software.",
      },
      {
        label: "Digital Marketing Services",
        href: "/digital-marketing/",
        description: "SEO, Google Ads, and social campaigns for direct customer bookings.",
      },
    ],
    screenshots: {
      desktop: "/images/portfolio/g7-hotels-desktop.webp",
      section: "/images/portfolio/g7-hotels-section.webp",
      mobile: "/images/portfolio/g7-hotels-mobile.webp",
      desktopAlt: "G7 Hotels desktop homepage showing luxury property hero and room availability widget",
      sectionAlt: "G7 Hotels hospitality service pillars section",
      mobileAlt: "G7 Hotels responsive mobile layout view",
    },
    authorizationNotice:
      "Public website screenshot captured for portfolio showcase reference. Official client brand logo usage, occupancy metrics, and written testimonials remain subject to formal client authorization.",
  },
  {
    slug: "g7-travels",
    name: "G7 Travels",
    categoryFilter: "Travel",
    industryLabel: "Travel / Car Rental & Tourism",
    liveUrl: "https://www.g7travels.in/",
    displayDomain: "g7travels.in",
    liveStatus: "live",
    shortDescription:
      "Car rental and taxi booking website in Tirupati featuring vehicle fleet selection, per-km transparent rates, direct WhatsApp quotes, and Tirupati travel guides.",
    clientIntroduction:
      "G7 Travels (g7travels.in) is a Tirupati-based car rental and taxi service offering local and outstation cabs, Renigunta/Tirupati airport transfers, tempo travellers, buses, and Tirumala pilgrimage tour packages.",
    projectOverview:
      "Hanva Technologies built a conversion-focused travel platform designed to simplify fleet comparison, quick vehicle inquiries via WhatsApp, and local sightseeing discovery across Tirupati and surrounding pilgrimage destinations.",
    businessRequirements: [
      "Present a clear vehicle fleet selector (Etios, Dzire, Ertiga, Innova, Innova Crysta, Tempo Travellers, and 22–50 seat buses) with passenger, luggage, and per-km rate details.",
      "Provide instant WhatsApp estimate handoff alongside tabbed booking tools (Quick Book, Advanced, Track Ride, History, Compare).",
      "Build destination-focused Tirupati and Tirumala travel guides to capture organic pilgrimage and sightseeing search intent.",
    ],
    challengesAddressed: [
      "Organizing diverse vehicle options, service areas, and 11+ Tirupati travel guides cleanly within one intuitive navigation structure.",
      "Keeping enquiry initiation friction-free so pilgrims and tourists can request instant cab estimates via WhatsApp.",
    ],
    websiteStrategy:
      "Centered the hero on a tabbed Quick Vehicle Inquiry module with direct WhatsApp estimate CTAs, backed by feature highlight cards, service-area coverage, and local SEO travel guides.",
    designAndDevApproach: [
      "Implemented responsive Next.js layouts featuring top navigation across Home, Book Ride, Rental Cars, Services, and a dropdown of 11 Tirupati Guides.",
      "Built the Quick Vehicle Inquiry card displaying passenger capacity, luggage space, AC features, per-km pricing, and one-click WhatsApp quote action.",
      "Added structured sections for Advanced Features (Schedule Rides, Multiple Stops, Promo Codes, Real-time Tracking, Ride History, Compare Vehicles, Loyalty Rewards) and Service Areas covering Tirupati City, Tirumala, Chandragiri, Sricity, Srikalahasti, Renigunta Airport, and Tirupati Railway Station.",
    ],
    seoWorkPerformed: [
      "Targeted local commercial intent metadata and headings around car rental and taxi service in Tirupati.",
      "Structured 11 dedicated Tirupati travel and temple guide links (Tirumala Darshan, Footpath Guide, Talakona Waterfalls, Srikalahasti, Kanipakam & Vellore, Chandragiri Fort, Room Booking, and TTD Sevas).",
      "Organized clean internal linking connecting destination guides, rental fleet options, and booking enquiry paths.",
    ],
    deliverables: [
      "Travel & Car Rental Website Design & Next.js Build",
      "Interactive Quick Vehicle Inquiry & WhatsApp Quote Flow",
      "Fleet Showcase, Advanced Features & Service Areas Sections",
      "11+ Tirupati Travel Guide Navigation & Local SEO Structure",
    ],
    relatedServiceLinks: [
      {
        label: "Website Development Services",
        href: "/website-development/",
        description: "Fast, responsive websites for travel agencies, cab operators, and hospitality.",
      },
      {
        label: "SEO Services India",
        href: "/seo-services/",
        description: "Destination and local service-intent search architecture.",
      },
      {
        label: "Cloud Telephony & IVR",
        href: "/cloud-telephony/",
        description: "Route and track inbound travel inquiry calls cleanly.",
      },
    ],
    screenshots: {
      desktop: "/images/portfolio/g7-travels-desktop.webp",
      section: "/images/portfolio/g7-travels-section.webp",
      desktopAlt: "G7 Travels desktop homepage showing Tirupati car rental hero and Quick Vehicle Inquiry fleet selector",
      sectionAlt: "G7 Travels advanced booking features and service areas section",
    },
    authorizationNotice:
      "Public website screenshots captured for portfolio showcase reference. Official client brand logo usage, booking metrics, and written testimonials remain subject to formal client authorization.",
  },
];

export const UPCOMING_REAL_ESTATE_PROJECT = {
  title: "Real Estate Web Platform",
  categoryFilter: "Real Estate" as const,
  industryLabel: "Real Estate",
  statusLabel: "Developed • Pre-Hosting & Client Approval Pending",
  summary:
    "Full responsive real estate website architecture developed by Hanva Technologies, featuring property showcasing, project inquiry workflows, and SEO-ready structural templates. Domain details and visuals remain unpublished until client hosting go-live and formal portfolio approval.",
};
