export interface WebPackage {
  id: string;
  name: string;
  price: number;
  priceDisplay: string;
  billing: string;
  summary: string;
  flagship?: boolean;
  timeline: string;
  milestoneLabel: string;
  features: string[];
}

export interface AgencyDiscipline {
  id: string;
  index: string;
  slug: string;
  title: string;
  tagline: string;
  pricingNote: string;
  startingEstimate: number;
  description: string;
  deliverables: string[];
  timeline: string;
}

export interface CaseStudy {
  id: string;
  index: string;
  client: string;
  title: string;
  category: "Web Dev" | "App Dev" | "Branding & Logo";
  year: string;
  location: string;
  image: string;
  summary: string;
  challenge: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  deliverables: string[];
}

export interface PolicyClause {
  number: string;
  id: string;
  title: string;
  items: { lead: string; body: string; subItems?: string[] }[];
}

export const SITE = {
  brand: "The CodeForgers",
  shortBrand: "CodeForgers",
  tagline: "Web Development, App Engineering & Brand Foundry",
  location: "Ludhiana, Punjab, India",
  email: "hello@thecodeforgers.in",
  websiteUrl: "https://thecodeforgers.vercel.app",
  websiteDisplay: "thecodeforgers.vercel.app",
  phoneDisplay: "+91 97810 102823",
  whatsappNumber: "9197810102823",
  instagram: "https://instagram.com/thecodeforgers",
  linkedin: "https://linkedin.com/company/thecodeforgers",
  managedHostingMonthly: 699,
};

export const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/policies", label: "Policies" },
] as const;

export const WEB_PACKAGES: WebPackage[] = [
  {
    id: "normal-landing",
    name: "Normal Landing Page",
    price: 5999,
    priceDisplay: "₹5,999",
    billing: "One-time",
    summary: "Perfect for local businesses, portfolios, and service showcases.",
    timeline: "5–7 working days",
    milestoneLabel: "50% advance / 50% pre-launch",
    features: [
      "Single-page responsive design (up to 5 sections)",
      "Mobile-first UI",
      "Contact/inquiry form & WhatsApp chat button",
      "Basic SEO setup",
      "Free Custom Admin Panel (edit text, banners, leads)",
    ],
  },
  {
    id: "animated-landing",
    name: "Animated Landing Page",
    price: 10999,
    priceDisplay: "₹10,999",
    billing: "One-time",
    summary: "High-impact, premium presentation with cinematic motion.",
    timeline: "8–12 working days",
    milestoneLabel: "50% advance / 50% pre-launch",
    features: [
      "Everything in Normal Landing Page",
      "Custom scroll animations & smooth transitions",
      "Interactive UI micro-interactions",
      "Fast mobile performance optimization",
      "Free Custom Admin Panel",
    ],
  },
  {
    id: "ecommerce-normal",
    name: "E-Commerce (Normal)",
    price: 17999,
    priceDisplay: "₹17,999",
    billing: "One-time",
    summary: "Full-featured online store ready to accept orders and payments.",
    timeline: "14–20 working days",
    milestoneLabel: "40% / 30% / 30% milestones",
    features: [
      "Multi-page online store",
      "Product catalog with categories & filters",
      "Cart, checkout & payment gateway (Razorpay / UPI + COD)",
      "Order confirmation emails",
      "Free Custom Admin Panel (manage products, stock, orders)",
    ],
  },
  {
    id: "animated-ecommerce",
    name: "Animated E-Commerce",
    price: 24999,
    priceDisplay: "₹24,999",
    billing: "One-time",
    flagship: true,
    summary: "The ultimate digital storefront with immersive animations and premium polish.",
    timeline: "20–28 working days",
    milestoneLabel: "40% / 30% / 30% milestones",
    features: [
      "Everything in E-Commerce (Normal)",
      "Scroll-driven product showcases & animations",
      "Custom dark/light UI polish",
      "Coupon & promotional banner management",
      "Free Custom Admin Panel",
    ],
  },
];

export const AGENCY_DISCIPLINES: AgencyDiscipline[] = [
  {
    id: "web-dev",
    index: "01",
    slug: "web-development",
    title: "Web Development",
    tagline: "Fixed-scope flagships & high-converting storefronts",
    pricingNote: "Fixed tiers from ₹5,999 to ₹24,999",
    startingEstimate: 5999,
    description:
      "Bespoke Next.js, React, and e-commerce builds engineered for instant first paint, fluid 60fps choreography, and complete self-service control through a free custom admin panel.",
    deliverables: [
      "Bespoke responsive architecture & custom admin panel",
      "Scroll choreography, WebGL backdrops & tactile micro-interactions",
      "Razorpay / UPI / COD checkout & transactional email flows",
      "Technical SEO, Core Web Vitals tuning & 1-year security maintenance",
    ],
    timeline: "1–4 weeks",
  },
  {
    id: "app-dev",
    index: "02",
    slug: "app-development",
    title: "App Development",
    tagline: "iOS, Android & cross-platform product engineering",
    pricingNote: "Custom scope · Est. from ₹29,999",
    startingEstimate: 29999,
    description:
      "Native-grade mobile applications built for commerce, bookings, customer loyalty, and internal operations—complete with API backends, push notifications, and store publishing.",
    deliverables: [
      "React Native / Flutter cross-platform iOS & Android builds",
      "REST / GraphQL backend, auth & cloud database architecture",
      "Payment gateway, live order tracking & push notifications",
      "App Store & Google Play compliance, submission & handover",
    ],
    timeline: "4–8 weeks",
  },
  {
    id: "logo-making",
    index: "03",
    slug: "logo-making",
    title: "Logo Making",
    tagline: "Distinctive geometric marks built to scale forever",
    pricingNote: "Custom scope · Est. from ₹3,999",
    startingEstimate: 3999,
    description:
      "Original wordmarks, monograms, and symbol systems crafted on optical grids—tested from 16px favicons to physical storefront signage with zero generic stock icons.",
    deliverables: [
      "3 distinct strategic concepts with optical grid rationale",
      "Primary lockup, stacked variant & minimal icon/favicon mark",
      "Monochrome, reversed & full-color production masters",
      "Complete vector source kit (SVG, EPS, PDF, high-res PNG)",
    ],
    timeline: "4–6 working days",
  },
  {
    id: "branding",
    index: "04",
    slug: "branding",
    title: "Branding & Identity",
    tagline: "Cohesive visual worlds across print, packaging & web",
    pricingNote: "Custom scope · Est. from ₹8,999",
    startingEstimate: 8999,
    description:
      "Complete visual identity systems uniting typography, color palettes, packaging direction, social kits, and brand rulebooks so every customer touchpoint looks unmistakable.",
    deliverables: [
      "Full logo suite, typography hierarchy & color system",
      "Stationery, business cards, packaging & label templates",
      "Social media art direction & launch visual kit",
      "Structured PDF Brand Guidelines monograph",
    ],
    timeline: "10–14 working days",
  },
  {
    id: "hosting",
    index: "05",
    slug: "managed-hosting",
    title: "Managed Hosting",
    tagline: "Zero-headache uptime, SSL, backups & routine updates",
    pricingNote: "₹699 / month for 1st year",
    startingEstimate: 699,
    description:
      "Dedicated cloud deployment, automated SSL renewal, continuous uptime monitoring, monthly encrypted backups, and ongoing content/image updates within your monthly allowance.",
    deliverables: [
      "High-speed edge server hosting & DNS configuration",
      "Automated SSL certificate & security header hardening",
      "24/7 uptime monitoring & scheduled monthly backups",
      "Ongoing text/banner/image updates beyond the initial 30-day window",
    ],
    timeline: "Active within 24 hours",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "verve-atelier",
    index: "01",
    client: "Verve Loom Atelier",
    title: "Scroll-Choreographed Heritage Commerce Flagship",
    category: "Web Dev",
    year: "2026",
    location: "Ludhiana & New Delhi",
    image: "/images/work-ecommerce.jpg",
    summary:
      "An animated multi-page e-commerce storefront with editorial lookbook transitions, Razorpay + UPI checkout, and a bespoke inventory/coupon admin panel.",
    challenge:
      "Their previous template storefront suffered 68% mobile cart drop-off and looked identical to discount marketplaces despite selling hand-loomed luxury textiles.",
    outcome:
      "Re-engineered on Next.js with scroll-linked fabric chapters, sub-1.2s mobile LCP, instant UPI checkout, and a zero-training custom admin panel for daily catalog drops.",
    metrics: [
      { label: "Checkout Conversion", value: "+44%" },
      { label: "Mobile LCP", value: "1.1s" },
      { label: "Admin Time Saved", value: "6 hrs/wk" },
    ],
    deliverables: ["Animated E-Commerce", "Custom Admin Panel", "Razorpay + UPI", "Managed Hosting"],
  },
  {
    id: "kinetix-pay",
    index: "02",
    client: "Kinetix Wealth",
    title: "Cross-Platform Personal Finance & Loyalty App",
    category: "App Dev",
    year: "2026",
    location: "Chandigarh",
    image: "/images/work-mobile-app.jpg",
    summary:
      "A fluid light-mode iOS & Android app unifying automated savings goals, tactile spend ledgers, and instant biometric onboarding.",
    challenge:
      "First-time mobile investors found existing wealth apps cluttered with dark charts and dense jargon, causing poor Day-7 retention.",
    outcome:
      "Crafted a calm, Swiss-grid mobile experience with crisp tactile feedback, real-time portfolio sync, and unified cloud backend powering both stores.",
    metrics: [
      { label: "Onboarding Completion", value: "91%" },
      { label: "App Store Rating", value: "4.9★" },
      { label: "Frame Rate", value: "60fps" },
    ],
    deliverables: ["iOS & Android App", "Cloud API Backend", "UI Motion System", "Store Deployment"],
  },
  {
    id: "solis-roastery",
    index: "03",
    client: "Solis Craft Roasters",
    title: "Geometric Monogram, Packaging & Visual Monograph",
    category: "Branding & Logo",
    year: "2026",
    location: "Ludhiana",
    image: "/images/work-branding.jpg",
    summary:
      "A tactile brand identity system—blind-debossed cotton stationery, geometric foundry mark, retail coffee tins, and a 36-page brand rulebook.",
    challenge:
      "Expanding from a single café into nationwide D2C retail required an identity that felt architectural on shelf and legible at tiny mobile avatar sizes.",
    outcome:
      "Built an optical-grid monogram paired with warm mineral paper stock and deep cobalt accents across print, packaging, and digital storefront.",
    metrics: [
      { label: "Retail Stockists", value: "14+" },
      { label: "Repeat Orders", value: "+38%" },
      { label: "Identity Assets", value: "48 files" },
    ],
    deliverables: ["Logo System", "Brand Guidelines", "Packaging Suite", "Social Launch Kit"],
  },
  {
    id: "monolith-arch",
    index: "04",
    client: "Monolith Architects",
    title: "Interactive WebGL Architectural Portfolio & Ledger",
    category: "Web Dev",
    year: "2025",
    location: "Gurgaon & Mumbai",
    image: "/images/work-web-flagship.svg",
    summary:
      "An ultra-fast architectural monograph with subtle WebGL daylight shaders, pinned project chapters, and a custom CMS for publishing spatial dossiers.",
    challenge:
      "High-resolution architectural photography slowed their legacy site to 7+ seconds while rigid CMS templates flattened the studio's craftsmanship.",
    outcome:
      "Delivered a Swiss hairline editorial site with progressive image pipelines, masked typography reveals, and custom project publishing controls.",
    metrics: [
      { label: "Inbound RFPs", value: "3.1×" },
      { label: "Lighthouse Score", value: "99/100" },
      { label: "Bounce Rate", value: "-41%" },
    ],
    deliverables: ["Animated Landing + CMS", "WebGL Hero", "SEO Architecture", "Managed Hosting"],
  },
];

export const POLICY_SUMMARY = [
  {
    area: "Payment Structure",
    terms:
      "50% non-refundable advance to start; 50% upon staging approval prior to live launch (or 40% / 30% / 30% for larger e-commerce projects).",
  },
  {
    area: "Included Revisions",
    terms: "Up to 2 rounds of minor revisions during design and staging phases.",
  },
  {
    area: "Post-Payment Tweaks",
    terms: "1 month (30 days) of free minor website tweaks after final payment.",
  },
  {
    area: "Security Maintenance",
    terms:
      "1 year (12 months) of free essential maintenance for security patches and upstream update compatibility.",
  },
  {
    area: "Ownership Handover",
    terms: "Full ownership and live credentials transfer upon 100% payment clearance.",
  },
];

export const SERVICE_POLICY_CLAUSES: PolicyClause[] = [
  {
    number: "01",
    id: "scope-of-work",
    title: "Scope of Work & Deliverables",
    items: [
      {
        lead: "Quotation as the Baseline",
        body: "Only the pages, features, design tier (Normal Landing Page, Animated Landing Page, E-Commerce, or Animated E-Commerce), and integrations explicitly listed in the approved quotation are included in the project fee.",
      },
      {
        lead: "Custom Admin Panel",
        body: "Where included in your package, the custom admin panel covers the management features specified in your quotation (such as updating content, products, or orders). Additional modules or custom analytics added later are billed separately.",
      },
      {
        lead: "Out-of-Scope Requests",
        body: "Any extra pages, new features, third-party integrations, or structural changes requested after quotation approval will be quoted separately as a paid add-on and will extend the delivery timeline.",
      },
      {
        lead: "Animated & Media-Heavy Sections",
        body: "Scroll-animated sections are built according to the approved concept and media assets. Re-editing or re-rendering animation sequences after visual approval is billed as additional work.",
      },
    ],
  },
  {
    number: "02",
    id: "payment-terms",
    title: "Payment Terms & Third-Party Costs",
    items: [
      {
        lead: "Payment Schedule",
        body: "Projects follow a standard milestone split—50% non-refundable advance to confirm the booking and start work, and the remaining 50% upon staging approval before final live deployment. For larger e-commerce builds, a 40% / 30% / 30% milestone split may be specified in the quotation.",
      },
      {
        lead: "Zero-Balance Handover Rule",
        body: "Live domain connection, final deployment, admin credentials, and source files are released only after 100% of invoiced payments are cleared.",
      },
      {
        lead: "Third-Party Expenses",
        body: "Costs for domain names, paid SSL certificates, third-party hosting, payment gateway transaction fees, SMS/WhatsApp APIs, shipping aggregators, paid fonts, or stock media are borne directly by the client or billed at actuals.",
      },
      {
        lead: "Late Payments",
        body: "Invoices overdue by more than 7 days may result in work being paused until the balance is cleared.",
      },
    ],
  },
  {
    number: "03",
    id: "revisions",
    title: "Revisions & Stage Approvals",
    items: [
      {
        lead: "Included Revisions",
        body: "Each project includes up to 2 rounds of minor revisions (adjustments to text, colors, spacing, or minor layout tweaks) during the design and staging phases.",
      },
      {
        lead: "Redesigns vs. Revisions",
        body: "Changing the overall layout direction, switching themes after approval, or requesting new sections counts as a redesign and will be billed at an additional rate.",
      },
      {
        lead: "Stage Sign-Off",
        body: "Once you approve a milestone (design, staging, or final build), that stage is considered locked. Rolling back approved work later incurs extra charges and extends the timeline.",
      },
    ],
  },
  {
    number: "04",
    id: "client-content",
    title: "Client Content & Project Delays",
    items: [
      {
        lead: "Timely Inputs",
        body: "Project timelines begin only after we receive both the advance payment and all required initial assets (logo, text, high-resolution product photos, business/GST details, and third-party account credentials).",
      },
      {
        lead: "Client Delays & Dormancy",
        body: "Delays in providing content, feedback, or third-party KYC approvals shift the final delivery date by at least the same duration. If a project remains inactive due to missing client input for more than 15 days, it will be placed on hold. Reactivating a project paused for over 30 days may require a reactivation fee and a revised schedule.",
      },
    ],
  },
  {
    number: "05",
    id: "hosting-domains",
    title: "Hosting, Domains & Optional Monthly Management",
    items: [
      {
        lead: "Managed Monthly Hosting Plan",
        body: "If you opt for our optional monthly managed hosting add-on (₹699/month for the 1st year), it covers server hosting, uptime monitoring, routine backups, and ongoing content or image updates beyond the initial 1-month window within the agreed monthly allowance. Monthly fees are due in advance; non-payment beyond a 7-day grace period may result in temporary suspension of the website until dues are cleared.",
      },
      {
        lead: "Self-Hosted Websites",
        body: "If you choose to host the site on your own server, our deployment responsibility ends once the site is verified live. We are not responsible for hosting outages, server misconfigurations, or data loss caused by your hosting provider.",
      },
    ],
  },
  {
    number: "06",
    id: "post-launch-support",
    title: "Post-Launch Support, Minor Tweaks & 1-Year Free Maintenance",
    items: [
      {
        lead: "1-Month Free Minor Tweaks (Post-Payment)",
        body: "For 30 days after final payment, we provide free minor tweaks to the live website—such as small text edits, image swaps, contact detail updates, and minor color or spacing adjustments. This does not include adding new pages, building new features, bulk product uploads, or redesigning approved layouts.",
      },
      {
        lead: "1-Year Free Essential Maintenance",
        body: "For 12 months after final payment, we provide free technical maintenance covering security patches, vulnerability fixes, and compatibility breakages caused by external or upstream software updates (such as framework, dependency, or browser security updates) that are outside your control.",
      },
      {
        lead: "Maintenance Exclusions",
        body: "The 1-year free maintenance window covers stability and security only. It does not cover:",
        subItems: [
          "New features, new pages, layout redesigns, or routine content updates after the first 30 days.",
          "Issues or breakages caused by edits, plugins, or server changes made by the client or a third-party developer.",
          "Third-party subscription costs, domain/hosting/SSL renewals, or outages caused by external hosting providers, payment gateways, or shipping services.",
          "Rebuilding integrations from scratch if a third-party provider completely discontinues an API or if you switch to a different service provider.",
        ],
      },
    ],
  },
  {
    number: "07",
    id: "ecommerce-third-party",
    title: "E-Commerce & Third-Party Services",
    items: [
      {
        lead: "External Approvals & Uptime",
        body: "Payment gateways, courier APIs, and domain registrars are independent third-party providers. Their verification timelines, policy changes, fees, and service outages are outside our control.",
      },
      {
        lead: "Merchant Compliance",
        body: "For e-commerce websites, the client is solely responsible for product accuracy, pricing, GST billing, order fulfillment, customer refunds or returns, and legal compliance of all goods sold.",
      },
    ],
  },
  {
    number: "08",
    id: "intellectual-property",
    title: "Intellectual Property & Portfolio Rights",
    items: [
      {
        lead: "Ownership Transfer",
        body: "Full ownership of the custom website deliverables transfers to the client upon receipt of 100% full payment. Until then, all code, designs, and staging previews remain the property of The CodeForgers.",
      },
      {
        lead: "Client-Supplied Media",
        body: "The client confirms they own or have legal rights to all logos, photos, videos, and copy provided to us and indemnifies The CodeForgers against copyright claims arising from client-supplied materials.",
      },
      {
        lead: "Portfolio & Credit",
        body: "Unless a separate NDA or white-label agreement is signed, The CodeForgers reserves the right to display the completed project in its portfolio, social media, and client pitches, and to retain a subtle footer credit.",
      },
    ],
  },
  {
    number: "09",
    id: "cancellations-refunds",
    title: "Cancellations & Refunds",
    items: [
      {
        lead: "Non-Refundable Advance",
        body: "The initial advance covers slot reservation, planning, and initial setup and is non-refundable once work has commenced.",
      },
      {
        lead: "Mid-Project Cancellation",
        body: "If the client cancels the project midway, fees are payable for all work completed up to the cancellation date. Unpaid drafts, staging links, and source code will not be handed over.",
      },
    ],
  },
  {
    number: "10",
    id: "liability-jurisdiction",
    title: "Limitation of Liability & Jurisdiction",
    items: [
      {
        lead: "Liability Cap",
        body: "The CodeForgers is not liable for indirect or consequential losses, including lost revenue, ad spend, third-party outages, or data loss on unmanaged hosting. Total liability under any claim is strictly capped at the project fee paid by the client.",
      },
      {
        lead: "Governing Law",
        body: "These terms are governed by the laws of India, and any disputes shall be subject to the exclusive jurisdiction of the courts in Ludhiana, Punjab.",
      },
    ],
  },
];

export const PRIVACY_POLICY_CLAUSES: PolicyClause[] = [
  {
    number: "01",
    id: "privacy-collection",
    title: "Information We Collect",
    items: [
      {
        lead: "Project & Contact Details",
        body: "When you submit an inquiry, request an estimate, or onboard as a client, we collect only the details you provide—such as your name, business/brand name, email address, phone/WhatsApp number, GST billing details, and project requirements.",
      },
      {
        lead: "Technical Diagnostics",
        body: "Standard server logs (IP address, browser type, and page timing) may be recorded temporarily by our hosting infrastructure solely to protect uptime and prevent abuse.",
      },
    ],
  },
  {
    number: "02",
    id: "privacy-use",
    title: "How We Use Your Information",
    items: [
      {
        lead: "Project Delivery & Communication",
        body: "We use your contact and business details strictly to prepare quotations, communicate project milestones, issue invoices, deploy your deliverables, and provide post-launch support.",
      },
      {
        lead: "Zero Data Selling",
        body: "The CodeForgers never sells, rents, or trades client contact details, brand assets, or admin credentials to third-party marketers or data brokers.",
      },
    ],
  },
  {
    number: "03",
    id: "privacy-third-party",
    title: "Third-Party Processors & Client Credentials",
    items: [
      {
        lead: "Infrastructure & Payments",
        body: "Projects may integrate independent providers such as cloud hosting hosts, domain registrars, Razorpay / UPI payment gateways, and email or WhatsApp messaging services, each governed by their own privacy standards.",
      },
      {
        lead: "Credential Hygiene",
        body: "Temporary access credentials shared during onboarding are used exclusively for setup and deployment; we recommend rotating passwords upon final 100% ownership handover.",
      },
    ],
  },
  {
    number: "04",
    id: "privacy-retention",
    title: "Data Retention, Deletion & Contact",
    items: [
      {
        lead: "Retention & Access Rights",
        body: "We retain project records and invoices as required for accounting and the 1-year free essential maintenance window. You may request correction or deletion of your inquiry data at any time by writing to hello@thecodeforgers.in.",
      },
      {
        lead: "Governing Jurisdiction",
        body: "This Privacy Policy is governed by applicable Indian data protection laws with jurisdiction in Ludhiana, Punjab, India.",
      },
    ],
  },
];
