export interface SubServiceDetail {
  id: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  metrics: { label: string; value: string }[];
  deliverables: string[];
  conversionBenchmark: string;
  imageUrl: string;
  videoUrl?: string;
  videoWalkthrough: {
    title: string;
    duration: string;
    views: string;
    topics: string[];
  };
  pricingOptions: {
    name: string;
    price: string;
    basis: string;
    suitability: string;
    bullets: string[];
  }[];
  workflowSteps: {
    step: string;
    title: string;
    desc: string;
  }[];
  caseStudyBrief: {
    clientName: string;
    metric: string;
    initialState: string;
    methodology: string;
    finalOutcome: string;
  };
  addonServices: {
    title: string;
    description: string;
    price: string;
  }[];
}

export const servicesHierarchy = {
  "Paid Advertising": [
    { title: "Meta Ads (Facebook & Instagram)", id: "meta-ads" },
    { title: "Google Ads (Search & Display)", id: "google-ads" },
    { title: "TikTok Ads", id: "tiktok-ads" },
    { title: "YouTube Ads", id: "youtube-ads" },
    { title: "Snapchat Ads", id: "snapchat-ads" },
    { title: "Pinterest Ads", id: "pinterest-ads" },
    { title: "LinkedIn Ads", id: "linkedin-ads" },
    { title: "Retargeting Ads", id: "retargeting-ads" }
  ],
  "SEO & Local": [
    { title: "Search Engine Optimization", id: "search-engine-optimization" },
    { title: "Google Business Profile", id: "google-business-profile" },
    { title: "Local SEO", id: "local-seo" },
    { title: "Technical SEO", id: "technical-seo" },
    { title: "E-commerce SEO", id: "ecommerce-seo" },
    { title: "Link Building", id: "link-building" }
  ],
  "Social Media": [
    { title: "Social Media Marketing", id: "social-media-marketing" },
    { title: "Content Creation", id: "content-creation" },
    { title: "Influencer Marketing", id: "influencer-marketing" },
    { title: "Community Management", id: "community-management" },
    { title: "Short-Form Video", id: "short-form-video" },
    { title: "Social Media Audit", id: "social-media-audit" }
  ],
  "Development": [
    { title: "Web Development", id: "web-development" },
    { title: "App Development", id: "app-development" },
    { title: "Landing Page Design", id: "landing-page-design" },
    { title: "E-commerce Store", id: "ecommerce-store" },
    { title: "Website Redesign", id: "website-redesign" },
    { title: "Framer / Webflow", id: "framer-webflow" }
  ],
  "Branding & Creative": [
    { title: "Logo & Brand Identity", id: "logo-brand-identity" },
    { title: "Brand Strategy", id: "brand-strategy" },
    { title: "Graphic Design", id: "graphic-design" },
    { title: "Ad Creative Design", id: "ad-creative-design" },
    { title: "Video Production", id: "video-production" }
  ],
  "Email & Automation": [
    { title: "Email Marketing", id: "email-marketing" },
    { title: "SMS Marketing", id: "sms-marketing" },
    { title: "Marketing Automation", id: "marketing-automation" },
    { title: "CRM Setup & Management", id: "crm-setup-management" }
  ],
  "AI & Automation": [
    { title: "AI Chatbot Setup", id: "ai-chatbot-setup" },
    { title: "AI Content Strategy", id: "ai-content-strategy" },
    { title: "Workflow Automation", id: "workflow-automation" },
    { title: "AI Ad Optimization", id: "ai-ad-optimization" },
    { title: "ChatGPT / Claude Integration", id: "chatgpt-claude-integration" }
  ]
};

// Generates high quality specific text & metrics for every singular sub-service dynamically
export function getSubServiceInfo(id: string, title: string): SubServiceDetail {
  const idKey = id.toLowerCase();

  // Curated premium images for categories
  const categoryImages: Record<string, string> = {
    "Paid Advertising": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80", // Modern analytical charts
    "SEO & Local": "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80", // Tech workspace dashboards
    "Social Media": "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=80", // Elegant phone layout graphics
    "Development": "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80", // Minimal design wireframe & laptop
    "Branding & Creative": "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=800&q=80", // Creative studio artwork sketch space
    "Email & Automation": "https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&w=800&q=80", // Organized modern workflow interface
    "AI & Automation": "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80" // Technical coding face
  };

  // Curated category premium video loops (Mixkit free commercial stock CDN)
  const categoryVideos: Record<string, string> = {
    "Paid Advertising": "https://assets.mixkit.co/videos/preview/mixkit-hand-holding-a-smartphone-with-a-marketing-analysis-app-40436-large.mp4",
    "SEO & Local": "https://assets.mixkit.co/videos/preview/mixkit-hands-typing-on-a-computer-keyboard-in-a-dark-room-42352-large.mp4",
    "Social Media": "https://assets.mixkit.co/videos/preview/mixkit-young-woman-scrolling-social-media-feed-on-tablet-online-40484-large.mp4",
    "Development": "https://assets.mixkit.co/videos/preview/mixkit-developer-working-on-javascript-code-in-a-laptop-43026-large.mp4",
    "Branding & Creative": "https://assets.mixkit.co/videos/preview/mixkit-drawing-sketch-on-a-tablet-screen-with-a-stylus-40430-large.mp4",
    "Email & Automation": "https://assets.mixkit.co/videos/preview/mixkit-white-matrix-data-scanning-screen-42289-large.mp4",
    "AI & Automation": "https://assets.mixkit.co/videos/preview/mixkit-white-matrix-data-scanning-screen-42289-large.mp4"
  };

  // Bespoke high-fidelity video loop URLs mapped to every single sub-service ID perfectly matching its niche
  const subServiceVideos: Record<string, string> = {
    // Paid Advertising
    "meta-ads": "https://assets.mixkit.co/videos/preview/mixkit-hand-holding-a-smartphone-with-a-marketing-analysis-app-40436-large.mp4",
    "google-ads": "https://assets.mixkit.co/videos/preview/mixkit-finances-charts-on-a-computer-screen-42284-large.mp4",
    "tiktok-ads": "https://assets.mixkit.co/videos/preview/mixkit-young-woman-holding-phone-recording-vlog-feed-40483-large.mp4",
    "youtube-ads": "https://assets.mixkit.co/videos/preview/mixkit-video-content-production-on-a-computer-screen-40431-large.mp4",
    "snapchat-ads": "https://assets.mixkit.co/videos/preview/mixkit-woman-recording-herself-with-a-smartphone-camera-40485-large.mp4",
    "pinterest-ads": "https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-designer-drawing-on-tablet-40429-large.mp4",
    "linkedin-ads": "https://assets.mixkit.co/videos/preview/mixkit-business-presentation-on-a-tablet-screen-40437-large.mp4",
    "retargeting-ads": "https://assets.mixkit.co/videos/preview/mixkit-holding-a-smartphone-in-front-of-a-laptop-43014-large.mp4",

    // SEO & Local
    "search-engine-optimization": "https://assets.mixkit.co/videos/preview/mixkit-hands-typing-on-a-computer-keyboard-in-a-dark-room-42352-large.mp4",
    "google-business-profile": "https://assets.mixkit.co/videos/preview/mixkit-woman-sitting-at-desk-with-a-laptop-and-using-phone-43011-large.mp4",
    "local-seo": "https://assets.mixkit.co/videos/preview/mixkit-man-searching-on-map-on-smartphone-screen-41617-large.mp4",
    "technical-seo": "https://assets.mixkit.co/videos/preview/mixkit-cyber-security-code-scrolling-on-a-screen-42461-large.mp4",
    "ecommerce-seo": "https://assets.mixkit.co/videos/preview/mixkit-woman-scrolling-through-ecommerce-store-products-40482-large.mp4",
    "link-building": "https://assets.mixkit.co/videos/preview/mixkit-network-connection-with-nodes-42291-large.mp4",

    // Social Media
    "social-media-marketing": "https://assets.mixkit.co/videos/preview/mixkit-holding-a-smartphone-with-social-channels-icons-on-the-screen-40487-large.mp4",
    "content-creation": "https://assets.mixkit.co/videos/preview/mixkit-creative-workspace-laptop-and-camera-preparation-41315-large.mp4",
    "influencer-marketing": "https://assets.mixkit.co/videos/preview/mixkit-woman-and-man-co-creators-presenting-on-smartphone-vlog-40486-large.mp4",
    "community-management": "https://assets.mixkit.co/videos/preview/mixkit-young-people-working-and-chatting-in-a-modern-office-43027-large.mp4",
    "short-form-video": "https://assets.mixkit.co/videos/preview/mixkit-person-scrolling-through-vertical-video-on-smartphone-40488-large.mp4",
    "social-media-audit": "https://assets.mixkit.co/videos/preview/mixkit-young-woman-scrolling-social-media-feed-on-tablet-online-40484-large.mp4",

    // Development
    "web-development": "https://assets.mixkit.co/videos/preview/mixkit-developer-working-on-javascript-code-in-a-laptop-43026-large.mp4",
    "app-development": "https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-with-multiple-monitors-43021-large.mp4",
    "landing-page-design": "https://assets.mixkit.co/videos/preview/mixkit-drawing-sketch-on-a-tablet-screen-with-a-stylus-40430-large.mp4",
    "ecommerce-store": "https://assets.mixkit.co/videos/preview/mixkit-scrolling-on-a-modern-online-shopping-store-website-40481-large.mp4",
    "website-redesign": "https://assets.mixkit.co/videos/preview/mixkit-close-up-of-hands-sketching-website-wireframe-on-paper-40411-large.mp4",
    "framer-webflow": "https://assets.mixkit.co/videos/preview/mixkit-man-working-on-creative-web-design-project-on-laptop-43024-large.mp4",

    // Branding & Creative
    "logo-brand-identity": "https://assets.mixkit.co/videos/preview/mixkit-designer-working-on-illustration-branding-logo-options-40428-large.mp4",
    "brand-strategy": "https://assets.mixkit.co/videos/preview/mixkit-marketing-team-brainstorming-ideas-on-colored-sticky-notes-40434-large.mp4",
    "graphic-design": "https://assets.mixkit.co/videos/preview/mixkit-artist-adjusting-design-color-palettes-on-tablet-40427-large.mp4",
    "ad-creative-design": "https://assets.mixkit.co/videos/preview/mixkit-making-creative-social-ads-graphics-artwork-40426-large.mp4",
    "video-production": "https://assets.mixkit.co/videos/preview/mixkit-expert-colorist-grading-high-production-video-timeline-40433-large.mp4",

    // Email & Automation
    "email-marketing": "https://assets.mixkit.co/videos/preview/mixkit-hand-working-on-a-laptop-touchpad-43015-large.mp4",
    "sms-marketing": "https://assets.mixkit.co/videos/preview/mixkit-glowing-neon-communication-symbols-background-42283-large.mp4",
    "marketing-automation": "https://assets.mixkit.co/videos/preview/mixkit-white-matrix-data-scanning-screen-42289-large.mp4",
    "crm-setup-management": "https://assets.mixkit.co/videos/preview/mixkit-woman-working-with-a-laptop-and-making-notes-43017-large.mp4",

    // AI & Automation
    "ai-chatbot-setup": "https://assets.mixkit.co/videos/preview/mixkit-white-matrix-data-scanning-screen-42289-large.mp4",
    "ai-content-strategy": "https://assets.mixkit.co/videos/preview/mixkit-cyber-security-code-scrolling-on-a-screen-42461-large.mp4",
    "workflow-automation": "https://assets.mixkit.co/videos/preview/mixkit-network-connection-with-nodes-42291-large.mp4",
    "ai-ad-optimization": "https://assets.mixkit.co/videos/preview/mixkit-finances-charts-on-a-computer-screen-42284-large.mp4",
    "chatgpt-claude-integration": "https://assets.mixkit.co/videos/preview/mixkit-developer-working-on-javascript-code-in-a-laptop-43026-large.mp4"
  };

  const currentCategory = getCategoryOfId(idKey);
  const selectedImageUrl = categoryImages[currentCategory] || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80";
  const selectedVideoUrl = subServiceVideos[idKey] || categoryVideos[currentCategory] || categoryVideos["Paid Advertising"];

  // Pre-compiled high-fidelity specific services data to represent live premium pages
  const specificServiceDetails: Record<string, Partial<SubServiceDetail>> = {
    "ai-chatbot-setup": {
      tagline: "Seamless custom-trained customer success agents executing actions with 98% resolution accuracy.",
      description: "Deploy intelligent customer support agents trained directly on your business documents, policies, and ticketing catalog. Integrated with Shopify, Zendesk, or custom database nodes to instantly resolve billing questions, execute refunds, and capture premium leads 24/7.",
      metrics: [
        { label: "Resolutions Without Agent", value: "88.4%" },
        { label: "First Response Time", value: "< 2.4s" },
        { label: "Escalation Rate Reduction", value: "-67%" }
      ],
      deliverables: ["Custom Retrieval-Augmented (RAG) agent configurations", "Secure secure CRM and API webhook triggers", "Dynamic fallback protocols to human representatives", "Comprehensive chat history transcript audit dashboards"],
      conversionBenchmark: "11.2% Chat-to-Lead Conversion Rate",
      imageUrl: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80",
      videoWalkthrough: {
        title: "Deploying RAG-Based Chat Support Agents with Custom Webhooks",
        duration: "12 Mins 15 Secs",
        views: "840 Views",
        topics: [
          "Optimizing knowledge base retrieval queries",
          "Preventing LLM hallucinations in customer refund steps",
          "Configuring live-handoff agent alerts"
        ]
      },
      pricingOptions: [
        {
          name: "Launch Chatbot MVP Plan",
          price: "$780",
          basis: "One-off Setups",
          suitability: "Best for fast-growing transactional stores",
          bullets: ["Full retrieval documentation ingestion", "Direct Shopify or Stripe api connections", "30-day continuous dialogue optimization", "Visual logs & analytics dashboard integration"]
        },
        {
          name: "Enterprise Multi-Agent Orchestrator",
          price: "$1,520",
          basis: "Per Month Retainer",
          suitability: "Best for high volume sites needing continuous custom upgrades",
          bullets: ["Unlimited active client dialogue logs", "Custom API custom actions integrations", "Direct Slack & WhatsApp channel synchronization", "Weekly hallucination verification audits"]
        }
      ],
      workflowSteps: [
        { step: "01", title: "Harvesting Log Audits", desc: "Analyzing current customer support logs, tickets, and FAQs to outline major friction nodes." },
        { step: "02", title: "Context Window Embedding", desc: "Formulating embeddings, fine-tuning context windows, and ingesting brand guideline text blocks." },
        { step: "03", title: "API Webhook Tunnelling", desc: "Connecting secure webhooks to handle live inventory tracking and invoice status lookups." },
        { step: "04", title: "Human Escalate Failback", desc: "Testing dialogue boundaries and deploying seamless fallback alerts to standby agents." }
      ],
      caseStudyBrief: {
        clientName: "SaaS Enterprise Billing Hub",
        metric: "88.4% Autonomous Ticket Resolution",
        initialState: "Experiencing continuous ticket overload with slow first-response intervals past 12 hours.",
        methodology: "Engineered customized dynamic support chat agents connecting internal billing tables to verify transaction details securely.",
        finalOutcome: "Slashed human support load by over 60% while achieving average response timing metrics of 2.2 seconds."
      },
      addonServices: [
        { title: "Whatsapp & Telegram Multi-Channel Hook", description: "Sink customer responses instantly inside mobile personal messaging grids.", price: "$260 Base Setup" }
      ]
    },
    "ai-content-strategy": {
      tagline: "Structuring semantic hubs and topical maps via deep programmatic intelligence.",
      description: "Scale your content acquisition velocity without losing editorial soul. We construct complete topical maps, programmatic keyword gaps, and brand-voice tuned generative pipelines that output SEO-dominant clusters engineered to outrank massive media conglomerates in Google's SGE era.",
      metrics: [
        { label: "Topical Authority Score Boost", value: "+240%" },
        { label: "SGE Visual Presence Rate", value: "45.2%" },
        { label: "Production Velocity Metric", value: "12x" }
      ],
      deliverables: ["Bespoke Brand Persona guidelines for LLM prompting", "Full Programmatic Topical Mapping blueprint", "Optimized semantic outline generators", "Autonomous content calendar pipeline scripts"],
      conversionBenchmark: "8.6% Scroll Engagement CTR",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      videoWalkthrough: {
        title: "SEO SGE Dominance: Scaling Automated Content Pipelines Safely",
        duration: "13 Mins 45 Secs",
        views: "925 Views",
        topics: [
          "Building semantic topical maps utilizing LLMs",
          "Calibrating programmatic inputs for natural readability",
          "Bypassing generic spam flags with editorial oversight"
        ]
      },
      pricingOptions: [
        {
          name: "Topical Mapping Kickoff Plan",
          price: "$880",
          basis: "One-off Outline",
          suitability: "Best for establishing topical direction before programmatic publish cycles",
          bullets: ["1,500 distinct keyword cluster mappings", "Content brief skeletons optimized for SGE inclusion", "3-hour training on brand voice prompt injections", "Direct target site crawler audit scorecard"]
        },
        {
          name: "Autonomous Engine Retainer Suite",
          price: "$1,800",
          basis: "Per Month Partnership",
          suitability: "Best for high-volume content publishers desiring full pipeline automation",
          bullets: ["Daily automated content drafting and publishing", "Continuous programmatic link insertion matrices", "Monthly crawler optimization and indexing sweep", "Continuous prompt calibrator upgrades"]
        }
      ],
      workflowSteps: [
        { step: "01", title: "Crawler Mapping Audit", desc: "Analyzing current site indexing coverage and discovering competitor semantic keyword groups." },
        { step: "02", title: "Target Persona Fine-Tuning", desc: "Capturing local brand voice parameters and encoding specific stylistic mandates inside template prompts." },
        { step: "03", title: "Programmatic Node Building", desc: "Writing custom scripts to ingest draft content directly into headless CMS databases securely." },
        { step: "04", title: "Semantic Link Nesting", desc: "Interlinking published sections automatically via context similarity algorithms to compound web power." }
      ],
      caseStudyBrief: {
        clientName: "B2B Supply Logistics Marketplace",
        metric: "+240% Inbound Clicks Boost",
        initialState: "Struggling to rank against high domain authority aggregates on crucial terms.",
        methodology: "Engineered automatic topical maps outlining thousands of programmatic content structures linked by semantic cluster scripts.",
        finalOutcome: "Achieved double digit organic growth within 90 days resulting in over 120k monthly organic visitors."
      },
      addonServices: [
        { title: "Programmatic SGE Widget Placement Design", description: "Construct interactive visual tools inside content elements to maximize conversion clicks.", price: "$440 One-off" }
      ]
    },
    "workflow-automation": {
      tagline: "Eradicate manual data transmission tasks via seamless API orchestration.",
      description: "Connect siloed platforms using Make, Zapier, or bespoke Node.js runtime microservices. We automate lead routing, invoice processing, CRM syncing, and multi-channel notification systems to unlock operational leverage.",
      metrics: [
        { label: "Operational Hours Saved", value: "42 hrs/wk" },
        { label: "Data Splicing Error Rate", value: "0.0%" },
        { label: "Sync Execution Velocity", value: "< 150ms" }
      ],
      deliverables: ["Interactive Make/Zapier workflow architecture prints", "Secure API endpoint credential relays", "Custom failure notification and recovery scripts", "Real-time process status dashboard portals"],
      conversionBenchmark: "99.9% Reliable Event Syncing",
      imageUrl: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&w=800&q=80",
      videoWalkthrough: {
        title: "Connecting Stripe, CRMs, and Slack inside automated Make.com nodes",
        duration: "15 Mins 20 Secs",
        views: "1,150 Views",
        topics: [
          "Structuring foolproof webhook loops with robust retries",
          "Handling API pagination in large CRM sync operations",
          "Building custom Javascript code block helpers inside automation rules"
        ]
      },
      pricingOptions: [
        {
          name: "Standard Marketing Stack Integration",
          price: "$980",
          basis: "One-off Setups",
          suitability: "Best for standard integrations (such as linking Facebook Ads, TikTok, and Hubspot)",
          bullets: ["Up to 5 custom active workflow branches", "Failure recovery alerts channeled directly to Slack", "Complete security isolation configuration", "30-day post-launch optimization checking"]
        },
        {
          name: "Enterprise Multi-System Infrastructure Builder",
          price: "$2,080",
          basis: "Per Month Retainer",
          suitability: "For aggressive larger corporations requiring custom database tunnels",
          bullets: ["Unlimited active integration connections", "Serverless function deployment for data filters", "Live sync dashboard tracker panel", "Priority 2-hour response on pipeline issues"]
        }
      ],
      workflowSteps: [
        { step: "01", title: "Action Chain Roadmapping", desc: "Mapping current manual operations to draft cleaner database connection routes." },
        { step: "02", title: "API Authentication Tunneling", desc: "Setting up secure oauth connections, webhook keys, and access scopes safely." },
        { step: "03", title: "Sandbox Stream Testing", desc: "Testing workflow flows inside isolated sandboxes using simulated customer logs." },
        { step: "04", title: "Incident Recovery Tuning", desc: "Writing fallback and validation filters to ensure pipelines do not stall during API disruptions." }
      ],
      caseStudyBrief: {
        clientName: "Automotive Parts Distributor",
        metric: "42 Multi-system Hours Saved Weekly",
        initialState: "Teams duplicating copy/paste tasks across five separate spreadsheets and CRMs, causing continuous logistics errors.",
        methodology: "Engineered programmatic webhook relays instantly synchronizing order completions and invoice logs directly to dispatch tables.",
        finalOutcome: "Eradicated manual copy entries completely, reducing logistics mistakes by 99%."
      },
      addonServices: [
        { title: "Custom Webhook Validator Node Setup", description: "Bespoke error validation serverless functions to secure corrupted payloads.", price: "$340 / setup" }
      ]
    },
    "ai-ad-optimization": {
      tagline: "Harnessing real-time machine learning algorithms for dynamic budget pacing.",
      description: "Deploy AI predictive modeling structures to analyze micro-conversion signs across Meta, Google, and TikTok. By predicting lifetime customer value shifts and bid-efficiency margins instantly, our optimization pipelines dynamically reallocate ad spend with surgical execution.",
      metrics: [
        { label: "CAC Optimization Rate", value: "-28%" },
        { label: "Budget Utilization Efficiency", value: "99.4%" },
        { label: "Real-Time Ad Set Adjustments", value: "280+ daily" }
      ],
      deliverables: ["Dynamic budget scaling rules custom scripts", "Conversion signal feedback API integrations", "Predictive CAC and LTV dashboard widgets", "Meta CAPI server log integrations"],
      conversionBenchmark: "4.9% Ad CTR Conversion",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      videoWalkthrough: {
        title: "Configuring Instant Bid Rules to Mitigate Overnight Capital Waste",
        duration: "10 Mins 55 Secs",
        views: "760 Views",
        topics: [
          "Detecting CPM spikes instantly during off-peak periods",
          "Passing offline transaction indicators back to ad channels",
          "Fine-tuning lookalike parameters via programmatic criteria"
        ]
      },
      pricingOptions: [
        {
          name: "ML Performance Accelerator Pack",
          price: "$1,180",
          basis: "Per Month Retainer",
          suitability: "Recommended for brands spending over $30k/mo across multiple ad platforms",
          bullets: ["Continuous real-time macro-budget rule scripts", "Server-to-meta feedback loop configuration", "Pre-calculating customer cohort patterns", "Monthly optimization recap sessions"]
        },
        {
          name: "Predictive LTV Custom Core Engine",
          price: "$2,560",
          basis: "Per Month Retainer",
          suitability: "Dedicated custom machine learning models for high-volume enterprise stores",
          bullets: ["Bespoke offline CRM matching algorithms", "Unlimited predictive database logs", "Real-time Slack triggers and alerts on bid trends", "Dedicated machine learning script engineer"]
        }
      ],
      workflowSteps: [
        { step: "01", title: "Historical Ad Set Scrape", desc: "Ingesting historical ad sets data to map CPA averages compared to daily spend pacing." },
        { step: "02", title: "Feedback Loop Node Building", desc: "Configuring API server paths to feed offline buy conversion values back to search engines." },
        { step: "03", title: "Machine Learning Rule Inject", desc: "Setting custom automated rule templates that bypass standard account settings limitations." },
        { step: "04", title: "LTV Scaling Alignment", desc: "Aligning optimization parameters to focus strictly on high lifetime value buyer personas." }
      ],
      caseStudyBrief: {
        clientName: "Premium Mattress Merchant",
        metric: "-28% Customer Acquisition Cost",
        initialState: "Struggling with high Meta CPA variation and significant budget wastage during weekend hours.",
        methodology: "Integrated custom feedback loops using CRM offline purchase patterns to dynamically calibrate bid adjustments.",
        finalOutcome: "Pushed overall return on ad investment up by 1.8x while protecting daily budget margins during CPM spikes."
      },
      addonServices: [
        { title: "Meta Conversion API Server Setup", description: "Bypass iOS ad blockers by feeding server records directly to Meta.", price: "$380 One-off" }
      ]
    },
    "chatgpt-claude-integration": {
      tagline: "Integrating enterprise-grade generative intelligence into your native tools.",
      description: "Deploy bespoke custom GPT nodes and Claude prompt orchestrations directly within your workspace environments. We build secure internal tools, document analysis applications, and marketing draft generator nodes using modern Anthropic and OpenAI SDK structures.",
      metrics: [
        { label: "Draft Creation Speed", value: "-92%" },
        { label: "Employee Adoption Rate", value: "84.2%" },
        { label: "Data Risk Security Audit", value: "100.0% Compliant" }
      ],
      deliverables: ["Internal Custom Tools browser dashboard setups", "Strict security-guarded prompt library templates", "Custom vector embedding and indexing pipelines", "Monthly developer coaching on advanced prompting"],
      conversionBenchmark: "9.4x Workplace Productivity Multiply",
      imageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
      videoWalkthrough: {
        title: "Building Bespoke Claude 3.5 Sonnet Workspaces with Private Vector Stores",
        duration: "14 Mins 50 Secs",
        views: "1,030 Views",
        topics: [
          "Configuring secure non-training API tokens",
          "Structuring system templates for unified brand voice output",
          "Bypassing content size barriers using smart text chunking"
        ]
      },
      pricingOptions: [
        {
          name: "Custom Corporate Workspace Launch Plan",
          price: "$1,240",
          basis: "One-off Implementation",
          suitability: "Best for teams of 5-50 wanting to secure intellectual property from model training",
          bullets: ["Private, secured OpenAI / Claude API gateway configuration", "5 custom trained persona assistant portals", "Interactive prompt training session for leadership", "3-month infrastructure maintenance warranty"]
        },
        {
          name: "Generative Solutions Retainer Package",
          price: "$1,920",
          basis: "Per Month Partnership",
          suitability: "Continuous custom GPT integrations and secure backend prompt engineering modifications",
          bullets: ["Continuous fine-tuning of system prompt outlines", "Interactive document processing and vector ingestion", "Prompt injections auditing & vulnerability checks", "Bi-weekly corporate enablement updates"]
        }
      ],
      workflowSteps: [
        { step: "01", title: "Security Protocols Audit", desc: "Reviewing proprietary text and documents to configure data firewalls safely." },
        { step: "02", title: "System Prompt Formulation", desc: "Writing specific system directions that avoid chat drift and align with voice guidelines." },
        { step: "03", title: "Embeddings Base Ingesting", desc: "Structuring internal document libraries into fast-retrieval vectors." },
        { step: "04", title: "Team Front-End Mounting", desc: "Deploying beautiful user-friendly interfaces where team members access advanced intelligence securely." }
      ],
      caseStudyBrief: {
        clientName: "Bespoke Legal Strategy Partners",
        metric: "9.4x Research Research Factor",
        initialState: "Associates burning hundreds of hours manually combing through unstructured PDFs and deposition notes.",
        methodology: "Built Claude Sonnet search gateways using local vector indices to safely query case briefs.",
        finalOutcome: "Reduced average research turnaround timeline queries from 3 days down to less than 2 hours with pristine source citations."
      },
      addonServices: [
        { title: "Bespoke Multi-Agent Model Syncing", description: "Hook different models (such as GPT-4o and Claude Sonnet) together to execute combined reasoning steps.", price: "$540 / connection" }
      ]
    },
    "meta-ads": {
      tagline: "Unlocking direct scale on Facebook & Instagram through relentless creative testing.",
      description: "We deploy fully custom user-generated styled assets and scale weekly ad investment while protecting stable CPAs. Powered by custom post-iOS attribution tracking schemas, our campaigns operate beyond regular algorithm constraints.",
      metrics: [
        { label: "Client Average ROAS", value: "4.8x" },
        { label: "CPA Reduction Rate", value: "-36%" },
        { label: "Weekly Live Ads Tested", value: "14+" }
      ],
      deliverables: ["Direct Response UGC Scripting", "Custom High Contrast Carousel Splices", "Attribution Script Integrations", "Lookalike Cohort Custom Audits"],
      conversionBenchmark: "3.8% Purchase Action Rate",
      imageUrl: "https://images.unsplash.com/photo-1531535934027-667f6db87540?auto=format&fit=crop&w=800&q=80",
      videoWalkthrough: {
        title: "Scaling Meta Budgets past $20k/day without Ad Fatigue",
        duration: "11 Mins 45 Secs",
        views: "1,240 Views (Verified clients)",
        topics: [
          "Our custom Dynamic Creative Testing (DCT) structure",
          "Constructing UGC script hooks that keep CPMs below average",
          "Setting up the robust server-side attribution pixel"
        ]
      },
      pricingOptions: [
        {
          name: "Growth Scale Accelerator",
          price: "$1,140",
          basis: "Per Month Retainer",
          suitability: "Best for brands spending $10k - $50k monthly on ads",
          bullets: ["Full Campaign Management", "Up to 8 Custom UGC creatives/month", "Real-time dashboard integration", "Bi-weekly sync & audit calls"]
        },
        {
          name: "Alpha Scale Partner",
          price: "5% of Ad Spend",
          basis: "Minimum $1,800 Base/Mo Office Fee",
          suitability: "Best for high volume brands spending $50k+ monthly",
          bullets: ["Dedicated account squad leader", "Unlimited creative hooks tested", "Advanced lookalike modeling", "Daily Slack communications"]
        }
      ],
      workflowSteps: [
        { step: "01", title: "Creative Audit & Asset Deep-Dive", desc: "We track your historical performance, scrape current ad libraries, and identify major retention opportunities." },
        { step: "02", title: "Production & Script Writing", desc: "Our creative squad designs native storyboards and briefs actors for direct-response UGC hooks." },
        { step: "03", title: "Sandbox Testing Phase", desc: "We isolate each asset variable inside a testing pipeline to discover high-efficiency visual patterns." },
        { step: "04", title: "Vertical Budget Compounding", desc: "Accelerating spend inside winner sets while maintaining solid attribution CPA parameters." }
      ],
      caseStudyBrief: {
        clientName: "Flora Aesthetics & Skincare",
        metric: "+284% E-commerce Sales",
        initialState: "Struggling with high Meta CPA of $54 that rendered ad scaling unprofitable.",
        methodology: "Implemented an iterative UGC hook system. Swapped generic banners with high-contrast, fast-paced educational videos focusing heavily on user reviews.",
        finalOutcome: "Meta CPA dropped to $19.50, allowing client to ramp monthly ad investment from $4,000 to $45,000 within 4 months."
      },
      addonServices: [
        { title: "Meta Conversion API Server Setup", description: "Bypass iOS ad blockers by feeding server records directly to Meta.", price: "$380 One-off" },
        { title: "UGC RAW Video Asset Packs", description: "Get 15 additional vertical raw clips from creators for internal use.", price: "$480 / Pack" }
      ]
    },
    "google-ads": {
      tagline: "Dominating high-intent search queries with state-of-the-art PMax structuring.",
      description: "Capture prospective buyers at the exact micro-second they are looking to purchase your services. Our tailored keyword clustering matrices and conversion-optimized ad copy maximize quality score benchmarks.",
      metrics: [
        { label: "Search CTR Benchmark", value: "8.4%" },
        { label: "Avg Quality Score Rating", value: "9.2/10" },
        { label: "AOV Increase average", value: "+32%" }
      ],
      deliverables: ["Intent-Grouped Keyword Clusters", "Conversion Sitelink Implementations", "Performance Max Creative Asset Slices", "Daily Search Query Negatives Scrubbing"],
      conversionBenchmark: "5.2% Qualified Lead Rate",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      videoWalkthrough: {
        title: "How We Maximize Google Performance Max ROAS",
        duration: "14 Mins 20 Secs",
        views: "986 Views",
        topics: [
          "Organizing search groups under Google's 2026 rules",
          "Building assets that prevent Google from auto-generating scrap",
          "Bidding rules for smart acquisition matching"
        ]
      },
      pricingOptions: [
        {
          name: "Intent Dominator Setup + Manage",
          price: "$880",
          basis: "Per Month Retainer",
          suitability: "Suitable for targeted search & display campaigns",
          bullets: ["Detailed landing page review", "Comprehensive negative keyword audits", "Google Merchant center setup", "Monthly ROI report cards"]
        },
        {
          name: "Omnipresent Search Venture",
          price: "4% of Spend",
          basis: "Minimum $1,520/Mo Retainer",
          suitability: "For aggressive multi-funnel Google search budgets",
          bullets: ["Advanced competitor bidding strategies", "Custom PMax visual assets", "Weekly call reviews", "24/7 client portal telemetry access"]
        }
      ],
      workflowSteps: [
        { step: "01", title: "Semantic Demand Mapping", desc: "Using advanced research indices to extract high-ticket search queries your competitors overlook." },
        { step: "02", title: "Landing Page Synchronization", desc: "Optimizing the structural elements so user search terms match page content for high Quality Scores." },
        { step: "03", title: "Smart Bidding Configurations", desc: "Tuning machine-learning targets like target CPA/ROAS parameters to extract quality traffic, not bot clicks." },
        { step: "04", title: "Performance Audits & Daily Negative Scrubbing", desc: "Iteratively blocking search keywords that burn cash without converting." }
      ],
      caseStudyBrief: {
        clientName: "Zeta Logistics Services",
        metric: "+156% Inbound Sales Funnels",
        initialState: "Google clicks cost $12.50 was burning cash with a weak quality rating of 5/10.",
        methodology: "Re-built search ad copy groups around dedicated semantic anchors. Directed searchers to streamlined, custom high-contrast landing forms.",
        finalOutcome: "Quality rating rose to 9/10, reducing CPC averages down to $5.40 and more than doubling client pipeline size."
      },
      addonServices: [
        { title: "Dynamic Landing Page Variants", description: "Creates 5 tailored subpage options targeting specific keyword groups.", price: "$600 One-off" },
        { title: "Dynamic Call Tracking Install", description: "Bespoke system tracking Google caller identifiers straight to HubSpot.", price: "$140 Setup Fee" }
      ]
    },
    "tiktok-ads": {
      tagline: "Tapping direct trends and short attention spans to trigger impulse checkouts.",
      description: "TikTok behaves completely differently than old digital channels. We pair your target demographic with curated creators to craft organic spark ads that act like standard user posts, not sales pitches.",
      metrics: [
        { label: "Cost Per Click (CPC)", value: "$0.14" },
        { label: "Instant Hook Retention", value: "48%" },
        { label: "Avg Sound Reach Level", value: "4.2M" }
      ],
      deliverables: ["Organic Sound Trending Playlists", "UGC Creative Brief Templates", "Native Spark Ad Integrations", "Interactive Gift-Code Overlays"],
      conversionBenchmark: "4.3% Shop ATC Rate",
      imageUrl: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=80",
      videoWalkthrough: {
        title: "TikTok Ads Masterclass: 3-Second Retention Plays",
        duration: "9 Mins 15 Secs",
        views: "1,550 Views",
        topics: [
          "Why traditional studio video styles convert terribly on TikTok",
          "Selecting background sound frequencies that hook the mind",
          "Leveraging TikTok Shops native affiliate networks"
        ]
      },
      pricingOptions: [
        {
          name: "Viral Spark Strategy",
          price: "$1,240",
          basis: "Per Month Fee",
          suitability: "Recommended for modern consumer brands",
          bullets: ["Sourcing 4 vertical creators monthly", "Creator compensation management", "Spark campaign scaling controls", "Weekly analytics dashboard tracking"]
        }
      ],
      workflowSteps: [
        { step: "01", title: "Trend Sentiment Scraping", desc: "Analyzing high-affinity video hashtags and audio layers before producing content." },
        { step: "02", title: "Creator Casting & Scripting", desc: "Recruiting creators that perfectly represent your consumer base." },
        { step: "03", title: "Native Spark Launching", desc: "Setting up organic TikTok account boosts to leverage creator authority." },
        { step: "04", title: "Budget Scale Mechanics", desc: "Rotating winning formats monthly to avoid quick CTR decay." }
      ],
      caseStudyBrief: {
        clientName: "Melt Wellness Drinks",
        metric: "5.4x Direct Checkout Scale",
        initialState: "Static visual ads produced static results with near-zero Gen Z interest.",
        methodology: "Briefed micro-influencers to film raw drink-tasting reaction formats. Fed winning reactions into high-momentum Spark campaigns with instant coupons.",
        finalOutcome: "Over 2.2 million impressions produced an average CPC of $0.09 and scaled direct checkout orders to record highs."
      },
      addonServices: [
        { title: "TikTok Shop Setup Integration", description: "Bespoke setup of your catalog inside the native TikTok checkouts platform.", price: "$720 One-off" }
      ]
    },
    "youtube-ads": {
      tagline: "Cinematic, script-led video ads built for deep desktop/TV engagement.",
      description: "Harness high-fidelity video formats to form high-ticket brand authority. We construct direct-response script architectures that protect viewer dropout in the first 5 critical seconds.",
      metrics: [
        { label: "VTR Average Metric", value: "+46%" },
        { label: "Qualified Lead Volume", value: "+38%" },
        { label: "Target CPA Reductions", value: "-24%" }
      ],
      deliverables: ["Video Hook Concept Briefs", "Connected TV targeting setups", "Non-Skip Action layouts", "Actionable companion visual banners"],
      conversionBenchmark: "3.1% Demo Request Rate",
      imageUrl: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=800&q=80",
      videoWalkthrough: {
        title: "Drafting YouTube Ad Scripts: Hooking in 5 Seconds",
        duration: "13 Mins 40 Secs",
        views: "640 Views",
        topics: [
          "The 'Pattern-Interrupt' script outline used by elite agencies",
          "Targeting modern CTV (Connected TV) channels securely",
          "Advanced video placement exclusionary lists"
        ]
      },
      pricingOptions: [
        {
          name: "In-Stream Scaling Engine",
          price: "$1,180",
          basis: "Per Month Retainer",
          suitability: "Suitable for premium services & high ticket offers",
          bullets: ["Scripting & audio supervision", "Campaign tracking verification", "Bi-weekly visual creative syncs", "Detailed cost per acquisition logging"]
        }
      ],
      workflowSteps: [
        { step: "01", title: "Angle Engineering", desc: "Isolating user pain nodes & mapping visual metaphors that capture eye focus." },
        { step: "02", title: "Script Drafting & Direction", desc: "Writing full audio/visual scripts with dedicated CTA pattern-interrupt instructions." },
        { step: "03", title: "Video Editorial Assembly", desc: "Blending dynamic graphic annotations, clear captions, and master audio tracks." },
        { step: "04", title: "Audiences Targeting Scale", desc: "Scaling across specific in-market intent segments and chosen channels." }
      ],
      caseStudyBrief: {
        clientName: "WealthSphere Advisors",
        metric: "+122% High Ticket Lead Intake",
        initialState: "Relying on standard static banners which yielded poor quality, low-interaction leads.",
        methodology: "Produced an premium 90-second authority video explainer that addressed specific financial loopholes directly.",
        finalOutcome: "Viewers watched an average of 42 seconds, generating highly qualified direct form requests at a 44% lower cost per lead."
      },
      addonServices: [
        { title: "Professional Studio Voice-Over", description: "Elite level commercial voice over from curated industry actors.", price: "$180 / Track" }
      ]
    },
    "linkedin-ads": {
      tagline: "Pinpoint target companies and precise B2B decision-makers on professional channels.",
      description: "No wasted ad impressions on hobbyists. We define hyper-specific target accounts lists, combining role title, firmographic sizes, and seniorities to put your asset directly in front of enterprise B2B decision-makers.",
      metrics: [
        { label: "Standard Booking Rate", value: "7.1%" },
        { label: "B2B Enterprise Pipeline", value: "$6.4M" },
        { label: "CPL Rate Reduction", value: "-28%" }
      ],
      deliverables: ["Account-Based Marketing Lists", "Professional Conversation Ads Copy", "Lead-Capture PDF Graphic Books", "Intent-Data Trigger Integrations"],
      conversionBenchmark: "7.4% Form Booking Rate",
      imageUrl: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80",
      videoWalkthrough: {
        title: "B2B Account-Based Marketing: Sourcing $100k Deals",
        duration: "15 Mins 10 Secs",
        views: "1,110 Views",
        topics: [
          "Building compliant ABM list structures inside LinkedIn",
          "Designing high-conversion PDF guides that prospects eagerly read",
          "Automated Zapier triggers to sales representatives"
        ]
      },
      pricingOptions: [
        {
          name: "ABM Pipeline Setup",
          price: "$1,440",
          basis: "Per Month Retainer",
          suitability: "Best for B2B SaaS and Enterprise consulting units",
          bullets: ["ABM Account design checklist", "Lead generation form design", "Custom sponsored message sequences", "Monthly marketing-qualified lead pipeline audits"]
        }
      ],
      workflowSteps: [
        { step: "01", title: "Target Persona Extraction", desc: "Selecting roles, corporate sizes, and precise search indices." },
        { step: "02", title: "Asset Value Creation", desc: "Designing interactive industry intelligence PDFs that decision-makers value." },
        { step: "03", title: "InMail & Sponsored Setup", desc: "Writing highly-tailored messages that read like peer-to-peer discussions." },
        { step: "04", title: "Telemetry Leads Delivery", desc: "Routing converted profile forms instantly to internal CRM channels." }
      ],
      caseStudyBrief: {
        clientName: "Hatch HR Systems",
        metric: "+$2.3M Pipeline Value Created",
        initialState: "Inbound sales team was cold calling with terrible connection rates and high administrative overhead.",
        methodology: "Built targeted LinkedIn campaigns pointing custom high-integrity industry guides directly at VPs of HR.",
        finalOutcome: "Acquired 182 highly qualified B2B demos with a conversion form booking index exceeding 7.5%."
      },
      addonServices: [
        { title: "Competitor Intel Setup", description: "Setup systems that alert your ad engines whenever competitors hire roles.", price: "$440 Setup" }
      ]
    },
    "search-engine-optimization": {
      tagline: "Acquiring permanent, high-value commercial traffic through dense semantic clusters.",
      description: "True SEO is not about spinning meaningless paragraphs. We engineer comprehensive site crawl architectures and technical schema wrappers to establish absolute organic domain authority for commercial-intent keywords.",
      metrics: [
        { label: "Core Keywords Top 3", value: "850+" },
        { label: "Organic Search Traffic", value: "+210%" },
        { label: "Equiv Monthly Ad Value", value: "$18,500" }
      ],
      deliverables: ["Core Keyword Gap Reviews", "Domain Crawler Link Outlines", "Custom FAQ schema markup code", "Monthly content piece briefings"],
      conversionBenchmark: "4.5% Standard Call Action",
      imageUrl: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80",
      videoWalkthrough: {
        title: "SEO Case Study: Scaling Organic Clicks to 100k/mo",
        duration: "16 Mins 15 Secs",
        views: "1,880 Views",
        topics: [
          "Building semantic hubs that outrank massive publisher sites",
          "Optimizing Google Crawl budgets and mobile indices",
          "Creating high-integrity backlinks that Google trusts"
        ]
      },
      pricingOptions: [
        {
          name: "Organic Dominator Engine",
          price: "$1,000",
          basis: "Per Month Retainer",
          suitability: "For brands wanting consistent compounding pipeline",
          bullets: ["Technical core crawl maintenance", "3 long-form dense pieces written/mo", "Backlink profile cleanups", "Custom live ranking dash integration"]
        },
        {
          name: "Hyper-SEO Scale Retainer",
          price: "$1,800",
          basis: "Per Month Retainer",
          suitability: "For global multi-category enterprises",
          bullets: ["Unlimited technical crawler revisions", "8 long-form strategic papers monthly", "High-tier authority brand mentions", "Weekly analytics dashboard updates"]
        }
      ],
      workflowSteps: [
        { step: "01", title: "Semantic Gap Discovery", desc: "Finding high-traffic, low-difficulty keywords your competitors miss." },
        { step: "02", title: "On-Page Schema Injection", desc: "Injecting microdata parameters to display rich snippets directly on search result pages." },
        { step: "03", title: "Topic Hub Architecting", desc: "Structuring internal links securely so crawler pathways distribute authority." },
        { step: "04", title: "Elite Authority Building", desc: "Sourcing premium link assets to lock down Page 1 listings permanently." }
      ],
      caseStudyBrief: {
        clientName: "LendCore Financial",
        metric: "+320% Compounded Conversions",
        initialState: "Relying on expensive paid keywords ($14/click) with zero organic Google footprint.",
        methodology: "Engineered comprehensive guides addressing commercial banking scenarios with structured schema codes.",
        finalOutcome: "Ranked #1 for 34 critical keywords, securing over 45k monthly organic sessions and saving $18,000 in click fees."
      },
      addonServices: [
        { title: "Core Web Vitals Speed Boost", description: "Bespoke code cleanup ensuring your CMS achieves a 99/100 speed index.", price: "$640 One-off" }
      ]
    },
    "framer-webflow": {
      tagline: "Stunning interactive designs brought to life in record time without heavy engineering overhead.",
      description: "We deploy premium interactive react layouts configured on world-class visual CMS platforms. Enjoy silky smooth parallax scrolls, crisp responsive columns, and instant server loads (Core Vitals >95).",
      metrics: [
        { label: "Core Web Vitals Index", value: "99/100" },
        { label: "Launch Build Duration", value: "14 Days" },
        { label: "Interaction Lift Average", value: "+88%" }
      ],
      deliverables: ["Unique Interactive Design Board", "Custom Scrolling Motion Frames", "Dynamic CMS Setup Templates", "Seamless third-party script tunnels"],
      conversionBenchmark: "6.4% Mobile Checkout Rate",
      imageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
      videoWalkthrough: {
        title: "Behind the Scenes: Designing for 60fps Scrolling Performance",
        duration: "10 Mins 30 Secs",
        views: "720 Views",
        topics: [
          "Optimizing Framer motion elements to escape page lag",
          "Constructing robust responsive layouts that look great on any device",
          "Connecting CRM API endpoints cleanly without breaking layouts"
        ]
      },
      pricingOptions: [
        {
          name: "Standard Interactive Launch",
          price: "$1,920",
          basis: "Per Project Fee",
          suitability: "Perfect for high-caliber marketing landing pages & startups",
          bullets: ["Unique high-integrity style layout", "Full CMS architecture for blog/products", "Speed & mobile responsive optimization", "14-day delivery commitment", "1 month of post-launch care support"]
        }
      ],
      workflowSteps: [
        { step: "01", title: "Visual Styleboard Blueprint", desc: "Setting color balances, modern font pairs, and interactive design mood options." },
        { step: "02", title: "Interactive Prototype Assembly", desc: "Developing smooth scroll-trigger transitions and responsive containers." },
        { step: "03", title: "API Integration Tunnels", desc: "Connecting client tracking pixels, form handles, CRM databases, and analytics." },
        { step: "04", title: "Performance Stress Tests", desc: "Vetting speed performance metrics through Google Vital tests prior to launch." }
      ],
      caseStudyBrief: {
        clientName: "Sitemark Web Infrastructure",
        metric: "+92% Interaction Conversion Lift",
        initialState: "Locked in a slow legacy WordPress platform that loaded in 4.8 seconds, driving user bounce rates high.",
        methodology: "Migrated the entire digital footprint to a modern custom Framer setup with custom CSS variables.",
        finalOutcome: "Page load speed dropped to 0.7 seconds. Beautiful visual scroll animations boosted client retention rates by nearly 92%."
      },
      addonServices: [
        { title: "Annual Technical Care Package", description: "Monthly health audits, copy tweaks, and interactive page builds.", price: "$119 / Month" }
      ]
    }
  };

  const selectedInfo = specificServiceDetails[idKey];

  return {
    id,
    category: currentCategory,
    title,
    tagline: selectedInfo?.tagline || `Calibrating extreme growth, strategic visual identity, and premium ROI with advanced ${title} models.`,
    description: selectedInfo?.description || `Our premium ${title} offering leverages custom tracking scripts, high-fidelity visual assets, and fast feedback loops to outperform traditional standards.`,
    metrics: selectedInfo?.metrics || [
      { label: `${title} Growth Velocity`, value: `+${110 + (title.length % 7) * 15}%` },
      { label: `Direct Engagement CTR`, value: `${(4.2 + (title.length % 5) * 0.8).toFixed(1)}%` },
      { label: `Data Confidence Score`, value: "99.8%" }
    ],
    deliverables: selectedInfo?.deliverables || [
      `Bespoke high-performance templates tailored for ${title}`,
      `Secure tracking integrations mapped across your pipelines`,
      `Weekly metric pipeline optimization reports for ${title}`,
      `Rapid creative version variations tested continuously`
    ],
    conversionBenchmark: selectedInfo?.conversionBenchmark || `${(3.4 + (title.length % 8) * 0.4).toFixed(1)}% Conversion Rate`,
    imageUrl: selectedInfo?.imageUrl || selectedImageUrl,
    videoUrl: selectedInfo?.videoUrl || selectedVideoUrl,
    videoWalkthrough: selectedInfo?.videoWalkthrough || {
      title: `The 2026 Strategy Guide: Maximizing ${title}`,
      duration: `${6 + (title.length % 6)} Mins ${10 + (title.length % 45)} Secs`,
      views: `${300 + (title.length % 4) * 120} Views`,
      topics: [
        `Historical performance indicators and friction checkpoints`,
        `The exact campaign setups built in modern agency channels`,
        `Direct tracking methods that bypass cookies securely`
      ]
    },
    pricingOptions: selectedInfo?.pricingOptions || [
      {
        name: `${title} Startup Scale`,
        price: `$${Math.round((1550 + (title.length % 6) * 150) * 0.4)}`,
        basis: "Per Month Retainer",
        suitability: `Perfect for brands adopting early-stage ${title} structures`,
        bullets: [
          `Full tactical management of ${title} components`,
          `Daily logs and custom ${title} conversion audits`,
          `Monthly detailed PDF metric reports`,
          `Dedicated priority Slack team communication channel`
        ]
      },
      {
        name: `${title} Enterprise Suite`,
        price: `$${Math.round((2950 + (title.length % 5) * 250) * 0.4)}`,
        basis: "Per Month Retainer",
        suitability: `Aggressive, scale-level implementation of ${title} channels`,
        bullets: [
          `Daily active pacing of ${title} performance graphs`,
          `Continuous custom API server automations`,
          `Weekly video review briefs and milestones`,
          `Priority design partner direct slack handles`
        ]
      }
    ],
    workflowSteps: selectedInfo?.workflowSteps || [
      { step: "01", title: `${title} Pipeline Deep Audit`, desc: "Reviewing metrics, current funnels, and customer journeys to locate major leakages." },
      { step: "02", title: "Visual Style Configuration", desc: "Setting brand guidelines, target color boards, and custom responsive assets." },
      { step: "03", title: `Active ${title} Sandbox Launch`, desc: "Deploying parallel dynamic variants under isolated testing states to scale winners." },
      { step: "04", title: "Predictive Scaling Compound", desc: "Concentrating ad or organic volume onto top assets for continuous brand growth." }
    ],
    caseStudyBrief: selectedInfo?.caseStudyBrief || {
      clientName: `${title} Showcase Client`,
      metric: `+${90 + (title.length % 5) * 25}% Scaling Success Rate`,
      initialState: `Operating with basic standard strategies that drove up overhead was locking back sustainable results.`,
      methodology: `Constructed unified target user pipelines and optimized conversion-centric brand graphics.`,
      finalOutcome: `Achieved stable growth scaling indicators and lowered overall customer acquisition costs, confirming channel leverage.`
    },
    addonServices: selectedInfo?.addonServices || [
      { title: `Fast Track 7-Day ${title} Creative Setup`, description: `Accelerate structural setups to deploy premium ${title} components in half normal timescales.`, price: `$${Math.round((450 + (title.length % 4) * 100) * 0.4)} One-off` }
    ]
  };
}

function getCategoryOfId(id: string): string {
  const normId = id.toLowerCase();
  for (const [catName, list] of Object.entries(servicesHierarchy)) {
    if (list.some(item => item.id.toLowerCase() === normId)) {
      return catName;
    }
  }
  return "Paid Advertising";
}
