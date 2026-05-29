export interface CaseStudy {
  id: string;
  client: string;
  year: string;
  title: string;
  category: string;
  image: string;
  tagline: string;
  overview: string;
  challenge: string;
  strategy: string;
  metrics: {
    label: string;
    value: string;
  }[];
  deliverables: string[];
}

export const projectsData: CaseStudy[] = [
  {
    id: "ecosolutions",
    client: "EcoSolutions",
    year: "2023",
    title: "Raising Awareness for a Sustainable Living Brand",
    category: "Sustainability",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800",
    tagline: "Empowering communities to reduce environmental footprints through digital mobilization.",
    overview: "EcoSolutions approached us to construct a robust digital campaign focusing on waste mitigation, plastic replacement adoption, and community compost modeling. Our strategy centered around localized, eye-opening digital narratives driven by high-impact visual design and conversion-optimized hubs.",
    challenge: "Traditional eco-campaigning often fails due to abstract signaling. The primary goal was converting generic audience empathy into active local green compost Sign-ups.",
    strategy: "We built custom geolocation campaign routing, optimized high intensity local conversion funnels, and deployed user-friendly interactive tools calculating individual carbon offsets in real-time.",
    metrics: [
      { label: "Sign-up Conversions", value: "+148%" },
      { label: "Active Contributors", value: "45,000+" },
      { label: "Organic Content Reach", value: "2.4M" }
    ],
    deliverables: ["Product Launch Strategy", "Localized Geo-Funnels", "Interactive Offset Tool", "Meta & TikTok Campaigns"]
  },
  {
    id: "travelista",
    client: "Travelista",
    year: "2023",
    title: "Building an Inspiring Travel Community Online",
    category: "Travel & E-commerce",
    image: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&q=80&w=800",
    tagline: "Connecting off-grid explorers with sustainable local guides through beautiful narrative platforms.",
    overview: "Travelista wanted to build the premier digital space for slow, immersive travel experiences. We worked from the ground up to establish their community portals, mobile-responsive maps, and custom storytelling hubs that encourage peer-to-peer recommendation loops.",
    challenge: "Competing in a saturated OTA (Online Travel Agency) space where users default to giant platforms. The goal was to establish a high-trust boutique micro-community.",
    strategy: "Reinvigorated Travelista's identity with organic, travel-log styled Web experiences. We integrated maps and implemented user journals that transformed trip logs into beautiful search-indexed content pages.",
    metrics: [
      { label: "Community Growth Rate", value: "+340%" },
      { label: "Monthly Active Travelogs", value: "85K" },
      { label: "Referral Booking Lift", value: "4.8x" }
    ],
    deliverables: ["Sub-Brand Identity", "Interactive Mapping UI", "User-Generated SEO Pipeline", "Search Ads & Partnerships"]
  },
  {
    id: "fitlife-studios",
    client: "FitLife Studios",
    year: "2022",
    title: "Transforming Online Engagement for a Fitness Brand",
    category: "Fitness & Wellness",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800",
    tagline: "Fusing premium high-energy athletic aesthetics with virtual trainer streaming tech.",
    overview: "FitLife Studios is a leading network of premium wellness gyms. We collaborated to bring their energetic group atmosphere online through high performance live streams, interactive custom performance dashboards, and sleek onboarding funnels.",
    challenge: "Overcoming digital zoom-fatigue to deliver immersive virtual fitness training with actual accountability and retention.",
    strategy: "Concocted a sleek, fast-loading visual player that feeds directly on user progression, integrated Spotify workout playlists, and set up smart push-re-engagement systems.",
    metrics: [
      { label: "Streaming Attendance", value: "+190%" },
      { label: "Average Session Retention", value: "82%" },
      { label: "LTV (Lifetime Value) Increase", value: "+35%" }
    ],
    deliverables: ["Streaming Onboarding Flow", "Athlete Metric Trackers", "Custom Web Player", "Performance Analytics"]
  },
  {
    id: "freshnest",
    client: "FreshNest",
    year: "2023",
    title: "Digital Strategy for a Leading Home Décor Brand",
    category: "Design & E-commerce",
    image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=800",
    tagline: "Crafting minimalist high-end spatial visualization software for premium homeowners.",
    overview: "FreshNest's high-aesthetic sustainable furniture lines deserved an equally luxurious digital ecosystem. We designed custom interactive 3D layout assistants, modular color palettes tools, and beautiful digital styling booklets with fast checkout triggers.",
    challenge: "High cart-abandonment rates due to layout size uncertainty and complex item pairing workflows on client screens.",
    strategy: "Deployed light, browser-native 2D/3D visualizers. Implemented an expert curation checkout model where clients can submit room renders directly to certified decorators.",
    metrics: [
      { label: "AOV (Average Order Value)", value: "+46%" },
      { label: "Checkout Drop-off Reduction", value: "32%" },
      { label: "Social Ad Click-Through (CTR)", value: "5.4%" }
    ],
    deliverables: ["3D Decorator Hub", "Direct-to-Consultation Checkout", "Interactive Style Guides", "SEO Keyword Matrix"]
  },
  {
    id: "luxefit",
    client: "LuxeFit",
    year: "2022",
    title: "Enhancing Brand Engagement for a Premium Fitness Brand",
    category: "Luxury Athletics",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
    tagline: "Redefining luxury athletic apparel styling with premium editorial digital experiences.",
    overview: "LuxeFit bridges the gap between high-end couture design and technical athletic apparel. We engineered an ultra-premium editorial shopping format, combining fluid responsive layouts, cinematic video lookbooks and rich transitions.",
    challenge: "Successfully shifting retail consumer perception from simple activewear to investment luxury style pieces.",
    strategy: "Developed an elegant Web editorial approach using minimal Space Grotesk typography, immersive auto-playing video frames, and an invitation-only membership portal.",
    metrics: [
      { label: "Digital Sales Revenue", value: "+210%" },
      { label: "Membership Conversion", value: "12%" },
      { label: "Mobile Bounce Rate Drop", value: "24%" }
    ],
    deliverables: ["Cinematic Web Lookbook", "VVIP Membership Experience", "Tailwind Theme Overhaul", "Search Engine Dominance"]
  },
  {
    id: "tech-innovators",
    client: "Tech Innovators",
    year: "2023",
    title: "Building a Digital Presence to Drive Product Adoption",
    category: "SaaS Enterprise",
    image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&q=80&w=800",
    tagline: "Translating sophisticated multi-threaded computing tech into a compelling visual hierarchy.",
    overview: "Tech Innovators launched an advanced virtualization framework for server telemetry. We built an engaging interactive dashboard preview, clear multi-tier landing architecture, and high converting developer-centric playground.",
    challenge: "High technological complexity which left non-developer product decision makers confused and hesitant.",
    strategy: "Created an interactive graphical playground directly inside the hero row where users can adjust variables and visually witness the impact on container performance metrics in real-time.",
    metrics: [
      { label: "Free Trial sign-ups", value: "+175%" },
      { label: "Developer SDK downloads", value: "14,000" },
      { label: "Churn Rate Decreased", value: "18%" }
    ],
    deliverables: ["Product Telemetry Sandbox", "Pricing Calculator UI", "Technical Documentation Theme", "Developer Ads Campaign"]
  },
  {
    id: "greenleaf-organics",
    client: "GreenLeaf Organics",
    year: "2022",
    title: "Growing Brand Awareness Through Content and Social Media",
    category: "FMCG / Agriculture",
    image: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&q=80&w=800",
    tagline: "Placing authentic farm-to-table traceability campaigns into millions of daily feeds.",
    overview: "GreenLeaf Organics produces pure tea, raw juices, and sustainably harvested greens. We built and managed their organic digital story system. By using QR codes on consumer bottles, we linked users to the direct geographic origins of their ingredients.",
    challenge: "Differentiating the brand in grocery lanes flooded with vague claims of being 'healthy' or 'pure'.",
    strategy: "Created the 'Story Behind Your Bottle' tracking engine, paired with energetic visual content on Instagram and TikTok showing raw farmers behind each crop sector.",
    metrics: [
      { label: "Brand Recall Rate", value: "+82%" },
      { label: "Bottle QR Scan Interaction", value: "480K" },
      { label: "Retail Distributor Inquiries", value: "+114%" }
    ],
    deliverables: ["Ingredient Traceability UI", "Organic Social Content Program", "Brand Guideline Redefinition", "Package UX consulting"]
  },
  {
    id: "bright-horizons",
    client: "Bright Horizons",
    year: "2023",
    title: "Elevating Education Through Digital Marketing",
    category: "EdTech & Education",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800",
    tagline: "Reimagining interactive virtual classrooms for collaborative early childhood education.",
    overview: "Bright Horizons pioneered digital child enrichment platforms. We constructed an interactive interface for educational activities, configured a parent's developmental progress feedback graph, and targeted regional campaigns to family-focused audiences.",
    challenge: "Parents are wary of unstructured passive screen time. The applet and brand needed to prove high active learning engagement value.",
    strategy: "Created simple, colorful real-time performance trackers for fine motor skills and creative output, proving positive educational screen time outcomes directly on clean parents' portals.",
    metrics: [
      { label: "Active Parent Checkins", value: "12,000/day" },
      { label: "Demo Booking Conversions", value: "+155%" },
      { label: "Regional Ads CTR", value: "6.8%" }
    ],
    deliverables: ["Parent Portal Dashboard", "Creative Activity Canvas Design", "Targeted Regional Brand Launch", "High Intensity Email Retargeting"]
  },
  {
    id: "omniscent-global",
    client: "OmniScent Global",
    year: "2024",
    title: "Conversion Optimization for a Premium Scent Boutique",
    category: "Luxury E-Commerce",
    image: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=800",
    tagline: "Unlocking double-digit organic scale through high-fidelity visual storytelling.",
    overview: "OmniScent designs custom home scent systems. They wanted to transition from high ad-spend reliance to an organic retention model. We crafted rich sensory landing pages utilizing custom Framer transitions, 3D bottle layouts, and a server-side cartridge subscription configurator.",
    challenge: "Overcoming the lack of scent interaction online and reducing high acquisition costs (CAC) for recurring premium subscription items.",
    strategy: "Introduced an intelligent, interactive discovery quiz matching scent categories with personal spatial aesthetics, combined with server-to-server Conversions API pixel tracking for clean attribution.",
    metrics: [
      { label: "Conversion Rate Improvement", value: "+245%" },
      { label: "Cart Abandonment Drop", value: "-38%" },
      { label: "Meta Ad Attribution Score", value: "9.6/10" }
    ],
    deliverables: ["Scent Discovery AI Assistant", "Headless Shopify Theme", "Pixel Tracking Audit", "UGC Video Strategy"]
  },
  {
    id: "quantum-fintech",
    client: "Quantum FinTech",
    year: "2024",
    title: "Reimagining High-Frequency Telemetry Dashboards",
    category: "Enterprise FinTech",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=800",
    tagline: "Delivering microsecond-precision layout architectures for rapid volume trades.",
    overview: "Quantum Fintech is a leading developer of high-frequency trading terminals. We built their promotional landing site and product sandbox, simplifying their highly-dense telemetry data down to visual bento grids that convert institutional allocators.",
    challenge: "Translating sophisticated multi-threaded computing technology into a compelling visual layout that converts non-technical stakeholders.",
    strategy: "Constructed an interactive sandbox simulator showing memory-safety and latency metrics dynamically. Powered with clean Inter typography and strict grid alignments.",
    metrics: [
      { label: "Enterprise Demo Books", value: "+112%" },
      { label: "Average Session Duration", value: "4m 12s" },
      { label: "Institutional Lead Value", value: "+68%" }
    ],
    deliverables: ["Interactive Sandbox Preview", "Bento Layout Architecture", "Enterprise HubSpot Integration", "Framer Deployed Hub"]
  },
  {
    id: "aerocargo-logistics",
    client: "AeroCargo",
    year: "2023",
    title: "Redesigning Freight Intake Portals to Maximize conversions",
    category: "Logistics & Supply Chain",
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=800",
    tagline: "Ditching checkout friction roadblocks to accelerate global air carrier requests.",
    overview: "AeroCargo coordinates high-priority trans-oceanic freight flights. We overhauled their corporate site and cargo weight calculator portal, utilizing direct SMS reminders, automated quote books, and real-time custom airline capacity trackers.",
    challenge: "Excessive drop-off rates on shipping intake forms due to convoluted field layouts and slow volumetric calculation scripts.",
    strategy: "Refactored the freight intake forms into a smart, multi-step progressive questionnaire that dynamically calculates space requirements instantly in the browser.",
    metrics: [
      { label: "Intake form Conversions", value: "+178%" },
      { label: "Form Completion Time", value: "-55%" },
      { label: "Customer Acquisition Reduction", value: "-44%" }
    ],
    deliverables: ["Volumetric Calculator UI", "Progressive Lead Funnel", "Twilio Automated Intake Alerts", "High-Intent Google Search SEO"]
  },
  {
    id: "theracloud-health",
    client: "TheraCloud Health",
    year: "2024",
    title: "Deploying HIPPA-Secure Interactive Onboarding Solutions",
    category: "Healthcare & MedTech",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800",
    tagline: "Connecting clinical psychology services with patients via smooth, empathetic workflows.",
    overview: "TheraCloud coordinates secure psychiatric matchings. We developed a highly-aesthetic, completely peaceful onboarding gateway that reduces clinic entry anxiety while securing 100% compliant medical dossiers.",
    challenge: "Balancing strict patient information safeguarding with a friendly, inviting layout format to keep conversions high.",
    strategy: "Implemented warm, eye-safe twilight color palettes, microsecond-fast React input loops, and a clear developmental progress track map for active patient assurance.",
    metrics: [
      { label: "Patient Match Completion", value: "94%" },
      { label: "Form Abandonment Drop", value: "-52%" },
      { label: "SEO Authority Reach Index", value: "+160%" }
    ],
    deliverables: ["Compliance Portal UI", "Empathetic Intake Experience", "Email Sequencing Workflows", "Retardation Ad Safeguarding"]
  }
];
