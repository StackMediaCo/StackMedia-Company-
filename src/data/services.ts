export interface ServiceDetail {
  id: string;
  title: string;
  shortDesc: string;
  image: string;
  tagline: string;
  overview: string;
  challengeSolved: string;
  growthStrategy: string;
  metrics: {
    label: string;
    value: string;
  }[];
  pillars: string[];
}

export const servicesData: ServiceDetail[] = [
  {
    id: "branding-and-strategy",
    title: "Branding and Strategy",
    shortDesc: "Our Branding and Strategy services are designed to help you build a strong, cohesive brand identity and create effective strategies to connect with your target audience.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800",
    tagline: "Carving distinct identities that win market share and captivate audiences.",
    overview: "A brand is not merely a logo; it is the gut feeling your customer has about your business. We engineer full brand systems from core value alignment, custom voice parameters, and high fidelity color structures to strategic market entry plans.",
    challengeSolved: "Overcoming commoditization where businesses look exactly like competitors and lack pricing power.",
    growthStrategy: "Through intensive demographic mapping and competitor auditing, we position your agency as the unique vertical absolute option.",
    metrics: [
      { label: "Identity Recognition Lift", value: "92%" },
      { label: "Target Market Penetration", value: "4.5x" },
      { label: "Customer Loyalty Index", value: "+84%" }
    ],
    pillars: ["Visual Identity & Logo Suite", "Voice & Tone Guidelines", "Competitive Differentiation Blueprints", "Go-To-Market Execution Plans"]
  },
  {
    id: "analytics-and-reporting",
    title: "Analytics and Reporting",
    shortDesc: "Our Analytics and Reporting services help you make data-driven decisions by providing in-depth insights into your website's performance, user behavior, and overall business metrics.",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800",
    tagline: "Transforming vague marketing data points into crystal-clear revenue decisions.",
    overview: "Raw telemetry code is useless without strategic direction. Our engine organizes complex multi-touch customer paths, attribution parameters, and event triggers into actionable weekly reports that direct your budget exactly where returns are optimized.",
    challengeSolved: "Lack of clarity around where customer acquisition actually originates, resulting in wasted ad budget.",
    growthStrategy: "Implementation of advanced cross-domain telemetry triggers and unified dashboard feeds that display direct ROI paths.",
    metrics: [
      { label: "Attribution Precision", value: "99.4%" },
      { label: "Unallocated Spend Reduction", value: "-45%" },
      { label: "Strategic Decision Pace", value: "3.2x Faster" }
    ],
    pillars: ["Multi-Touch Attribution Setup", "Real-Time Custom Dashboards", "Funnel Drop-Off Audit Systems", "Automated ROI Reports"]
  },
  {
    id: "website-development",
    title: "Website Development",
    shortDesc: "Our Website Development services are designed to create fast, responsive, and user-friendly websites that are optimized for both performance and conversion.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800",
    tagline: "Engineering beautiful, lightening-fast pipelines built purely to convert attention.",
    overview: "Web design is not art; it is digital real-estate crafted with high-precision architecture. We build responsive, highly optimized web layouts with flawless typographic scale, lightning-fast Core Web Vitals performance, and conversion pathways.",
    challengeSolved: "High bounce rates, poor mobile layout scaling, and sluggish loading speeds killing organic sales.",
    growthStrategy: "Constructing modular React components dressed in optimized utility frameworks resulting in near-instant paint metrics.",
    metrics: [
      { label: "Mobile Speed Score", value: "98/100" },
      { label: "Conversion Rate Increase", value: "+174%" },
      { label: "Average Session Length", value: "4m 12s" }
    ],
    pillars: ["Custom Interactive Web Design", "React & Modern Script Optimization", "E-commerce Checkout Architecture", "Continuous Deployment Pipeline"]
  },
  {
    id: "email-marketing",
    title: "Email Marketing",
    shortDesc: "Our Email Marketing services are crafted to help you nurture relationships with your audience, promote your products or services, and drive conversions.",
    image: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&q=80&w=800",
    tagline: "Nurturing cold databases into thriving, high-LTV digital communities.",
    overview: "Social channels are borrowed land; your email list is owned digital territory. We construct deep automation flows, custom demographic splits, and high premium newsletters that consistently convert leads without discounting brand value.",
    challengeSolved: "Stagnant or decaying subscriber engagement, high spam placement, and flat single-digit email open rates.",
    growthStrategy: "Deploying behaviour-based automation funnels, interactive triggers, and predictive list segmentation schemas.",
    metrics: [
      { label: "Average Email Open Rate", value: "42.8%" },
      { label: "Automated Flow Sales", value: "+210%" },
      { label: "Subscriber Churn Rate", value: "-18%" }
    ],
    pillars: ["Behavior-Driven Automation Flows", "Advanced Subscriber Segmentation", "A/B Subject Line Optimizations", "High-Value Newsletter Copywriting"]
  },
  {
    id: "pay-per-click-advertising",
    title: "Pay-Per-Click Advertising",
    shortDesc: "Our Pay-Per-Click (PPC) Advertising services are designed to drive immediate traffic to your website and increase conversions through targeted ad campaigns.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    tagline: "Directing high-intent searchers right into your high-conversion checkouts.",
    overview: "We don't buy unqualified traffic; we capture high-intent buyers exactly when hunger is highest. Our paid acquisition methods fuse systematic visual bidding, negative-keyword auditing, and highly focused landing cards.",
    challengeSolved: "Absurdly high Customer Acquisition Costs (CAC) rendering basic search campaigns unprofitable.",
    growthStrategy: "Designing strict target segment criteria, intent-matched lead loops, and hyper-targeted ad-creative variations.",
    metrics: [
      { label: "Average ROAS (Ad Return)", value: "5.4x CTR" },
      { label: "Lead Capture Conversion", value: "18.2%" },
      { label: "Ad-Spend Efficiency Gain", value: "+38%" }
    ],
    pillars: ["Google Search & Performance Max", "Meta & TikTok Dynamic Ads", "Ad Creative & Landing Copy", "Continuous Bid Optimization"]
  },
  {
    id: "content-marketing",
    title: "Content Marketing",
    shortDesc: "Our Content Marketing services are designed to create compelling content that resonates with your audience and drives long-term engagement.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800",
    tagline: "Fostering long-term market influence with brilliant editorial leadership.",
    overview: "True market leaders don't just broadcast promotions; they dictate trends. We coordinate high-fidelity written posts, industry reports, visual assets, and audio programs that build real authority with search crawlers and human executives alike.",
    challengeSolved: "Inability to hold prospect mindshare, and dependency on rented performance ads for continuous sales.",
    growthStrategy: "Cultivating proprietary channels of expert-level information that target long-tail customer challenges natively.",
    metrics: [
      { label: "Inbound Lead Volume Increase", value: "+145%" },
      { label: "Brand Equity Index", value: "9.2/10" },
      { label: "Domain Search Authority", value: "82%" }
    ],
    pillars: ["Thought Leadership Articles", "White Papers & Research Logs", "Dynamic Video/Audio Visual Guides", "Multi-Channel Distribution Strategy"]
  },
  {
    id: "social-media-marketing",
    title: "Social Media Marketing",
    shortDesc: "Our Social Media Marketing services are designed to build brand awareness, foster engagement, and drive conversions across key platforms.",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800",
    tagline: "Injecting your brand into raw social algorithms with perfect visual rhythm.",
    overview: "Our social systems are not about posting random pictures. We construct dynamic content programs on Instagram, TikTok, and LinkedIn that utilize organic formatting hooks, visual styles, and community engagement lines to drive genuine buyer conversations.",
    challengeSolved: "Invisible feeds generating zero organic engagement, failing to appeal to modern online platforms.",
    growthStrategy: "Formulating cohesive content calendar beats, utilizing dynamic high-retention video formats, and starting community dialogue loops.",
    metrics: [
      { label: "Audience Viral Reach", value: "4.8M Weekly" },
      { label: "Social Conversion Rate", value: "+160%" },
      { label: "Community Inbound Chats", value: "+340%" }
    ],
    pillars: ["Short-Form Video Production", "Unified Visual Feed Blueprinting", "Executive Presence Mapping", "Daily Community Management Systems"]
  },
  {
    id: "search-engine-optimization",
    title: "Search Engine Optimization",
    shortDesc: "Our SEO service is crafted to improve your website’s search engine rankings, increase organic traffic, and help your brand gain visibility in competitive online markets.",
    image: "https://images.unsplash.com/photo-1471897488648-5eae4ac6686b?auto=format&fit=crop&q=80&w=800",
    tagline: "Dominating Google searches for high-revenue transaction terms on autopilot.",
    overview: "We don't pursue superficial vanity ranking items. We implement high-ROI programmatic SEO structures, semantic link-earning maps, and robust technical site architectures that capture active buyers on the brink of transaction.",
    challengeSolved: "Struggling to generate predictable high-volume organic search queries and passive traffic streams.",
    growthStrategy: "Intensively optimizing site structural speed, mapping out authoritative knowledge trees, and cleaning crawl pathways.",
    metrics: [
      { label: "Google Rank Position #1-3", value: "450 keywords" },
      { label: "Organic Search Visits", value: "1.2M/yr" },
      { label: "SEO Acquisition Value", value: "$320K/mo" }
    ],
    pillars: ["Comprehensive Technical SEO Audits", "Core Knowledge Hub Matrix", "High-Authority Digital PR & Backlinks", "Continuous Search Console Updates"]
  }
];
