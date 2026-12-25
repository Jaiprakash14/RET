export const PORTFOLIO_PDF_URL =
  '/assets/aistudio/Revenue_Engine_Technology_Final_Company_Portfolio_7993725f.pdf';

export const HERO_IMAGE = '/src/assets/images/hero_gtm_workspace_1798193738173.jpg';
export const ARCHITECTURE_IMAGE = '/src/assets/images/capability_signal_architecture_1798193737071.jpg';
export const EXECUTIVE_ROOM_IMAGE = '/src/assets/images/case_study_cybersecurity_1798193739287.jpg';

export interface AudienceSegment {
  id: string;
  title: string;
  description: string;
  focus: string;
}

export interface LifecycleStep {
  index: string;
  name: string;
  summary: string;
  activities: string[];
  output: string;
}

export interface ServiceModule {
  id: string;
  index: string;
  title: string;
  shortDesc: string;
  deliverables: string[];
  tools: string[];
}

export interface PlatformConcept {
  id: string;
  index: string;
  title: string;
  description: string;
  workspaceTab?: 'accounts' | 'pipeline' | 'sequences' | 'scorecard' | 'roadmap';
  status: 'Interactive Prototype' | 'Roadmap Concept';
}

export interface TechStackGroup {
  category: string;
  tools: string;
}

export interface MarketRegion {
  id: string;
  region: string;
  segments: string;
  motion: string;
  compliance: string;
  focusNote: string;
}

export interface EngagementFormat {
  id: string;
  name: string;
  summary: string;
  bestFor: string;
  structure: string;
  includes: string[];
}

export interface DeliveryPlaybook {
  id: string;
  title: string;
  category: string;
  summary: string;
  flow: string[];
  controls: string;
}

export interface GlossaryEntry {
  term: string;
  category: string;
  definition: string;
}

// Interactive Workspace Types
export interface TargetAccount {
  id: string;
  company: string;
  region:
    | 'North America'
    | 'Europe & UK'
    | 'Middle East & Africa'
    | 'Asia-Pacific'
    | 'India'
    | 'Latin America';
  segment: 'Startup' | 'Mid-Market' | 'Enterprise';
  icpFit: 'High' | 'Medium' | 'Review';
  trigger: string;
  contactRole: string;
  stage:
    | '01 Target'
    | '02 Research'
    | '03 Engage'
    | '04 Discover'
    | '05 Propose'
    | '06 Close & Onboard'
    | '07 Deliver & Expand';
  notes: string;
}

export interface BuyingSignal {
  id: string;
  name: string;
  category: 'Funding' | 'Hiring' | 'Tech Stack' | 'Product' | 'Leadership';
  priority: 'High' | 'Medium' | 'Low';
  source: string;
  triggerRule: string;
  active: boolean;
}

export interface SequenceStep {
  id: string;
  day: number;
  channel: 'Email' | 'LinkedIn' | 'Discovery Note';
  subject?: string;
  body: string;
}

export interface RoadmapTask {
  id: string;
  phase: 'Days 1–30: Establish' | 'Days 31–60: Prove Delivery' | 'Days 61–90: Repeat & Validate';
  weekLabel: string;
  track: 'Foundation' | 'Sales Readiness' | 'Market Conversations' | 'Delivery & Legal' | 'SaaS Validation';
  title: string;
  owner: string;
  done: boolean;
}

export interface ScorecardRow {
  id: string;
  area: 'Market' | 'Outreach' | 'Sales' | 'Delivery' | 'Cash' | 'Product';
  measure: string;
  reviewQuestion: string;
  currentNote: string;
  status: 'On Track' | 'Needs Focus' | 'Baseline';
}

export interface FunnelModel {
  currency: 'INR' | 'USD';
  monthlyRevenueTarget: number;
  avgRetainerValue: number;
  leadToDiscoveryRate: number;
  discoveryToProposalRate: number;
  proposalToCloseRate: number;
  positiveReplyRate: number;
}

export interface WorkspaceState {
  companyName: string;
  founderName: string;
  primaryMarket: string;
  icpSummary: string;
  firstOffer: string;
  funnel: FunnelModel;
  accounts: TargetAccount[];
  signals: BuyingSignal[];
  sequence: SequenceStep[];
  roadmap: RoadmapTask[];
  scorecard: ScorecardRow[];
}

export const BRAND_PROMISE = [
  {
    title: 'Believe Your Vision',
    description: 'We learn your product deeply, identify its strongest commercial edge, and represent your vision like a trusted partner—never generic templates.',
  },
  {
    title: 'Pinpoint Target Markets',
    description: 'We map exact global regions, industries, and buying committees with urgent demand—eliminating wasted outreach and guesswork.',
  },
  {
    title: 'Built for 2× Revenue Growth',
    description: 'Disciplined lead-to-close execution engineered to double qualified pipeline velocity and revenue momentum without fixed SDR/BDR payroll.',
  },
];

export const PRODUCT_TO_REVENUE_STEPS = [
  {
    index: '01',
    title: 'Believe in your vision',
    detail: 'Before writing a single campaign, we sit with founders and product leaders to understand why you built the product and where your biggest long-term opportunity lies.',
  },
  {
    index: '02',
    title: 'Identify your product’s edge',
    detail: 'We translate technical features into clear, commercial buyer outcomes—isolating the exact use cases and proof points that move real decision-makers to act.',
  },
  {
    index: '03',
    title: 'Select the right target market',
    detail: 'We define high-intent industries, company stages, geographies, and buying triggers across all global markets so every conversation counts.',
  },
  {
    index: '04',
    title: 'Create measurable revenue',
    detail: 'We execute outbound, discovery, tailored demos, proposal support, and RevOps to build repeatable revenue—designed to help scale your growth toward 2×.',
  },
];

export const TARGET_SECTORS = [
  {
    sector: 'B2B SaaS & Cloud',
    buyers: 'Founders, CROs, VPs of Sales, Heads of Growth',
    focus: 'Product launches, outbound pipeline, expansion motions',
  },
  {
    sector: 'AI & Data Platforms',
    buyers: 'CTOs, Heads of AI/Data, Enterprise Architects',
    focus: 'High-trust positioning, technical discovery, POC-to-deal flow',
  },
  {
    sector: 'FinTech & Enterprise Software',
    buyers: 'CFOs, COOs, Risk & Commercial Leaders',
    focus: 'Compliance-ready outreach, multi-stakeholder ABM, executive demos',
  },
  {
    sector: 'Cybersecurity & DevTools',
    buyers: 'CISOs, VPs of Engineering, Security Directors',
    focus: 'Signal-led targeting, technical enablement, enterprise cycles',
  },
  {
    sector: 'IT Services & Digital Transformation',
    buyers: 'Managing Directors, Practice Leads, CIOs',
    focus: 'Named-account programmes, partner co-selling, RFP pipeline',
  },
  {
    sector: 'High-Value B2B & Tech-Enabled',
    buyers: 'Business Owners, VPs of Operations, Procurement',
    focus: 'New market entry, CRM discipline, repeatable deal conversion',
  },
];

export const VISION_PILLARS = [
  {
    index: '01',
    title: 'No fixed SDR, BDR, or GTM payroll waste',
    description: 'Eliminate heavy fixed salaries, recruiting fees, software bloat, and multi-month hiring delays by deploying one coordinated global GTM partner instead.',
  },
  {
    index: '02',
    title: 'Revenue-aligned & product-driven',
    description: 'We ground every campaign in your real product vision and align commercial structure to measurable revenue progress—not idle activity or inflated retainers.',
  },
  {
    index: '03',
    title: 'Strict client information security',
    description: 'Every engagement runs under strict confidentiality with NDA-first onboarding, isolated client workspaces, least-privilege access, and zero cross-client data sharing.',
  },
];

export const SECURITY_PILLARS = [
  {
    title: 'NDA-first confidentiality',
    detail: 'Mutual non-disclosure and explicit data-handling terms are signed before accessing any customer list, CRM field, or product roadmap.',
  },
  {
    title: 'Isolated client environments',
    detail: 'Your ICP research, account lists, deal notes, and automation logic remain strictly separated—never pooled, resold, or reused for another client.',
  },
  {
    title: 'Least-privilege access',
    detail: 'We operate with role-scoped permissions inside your own CRM and tools, with instant access revocation upon project completion.',
  },
  {
    title: 'Global privacy compliance',
    detail: 'Outreach and data handling follow regional standards including GDPR, UK GDPR, CCPA, India DPDP Act, PDPA, and strict opt-out suppression.',
  },
  {
    title: 'No unauthorised AI training',
    detail: 'Confidential client documents, pipeline figures, and buyer transcripts are never used to train external models or shared outside approved systems.',
  },
  {
    title: 'Human security review',
    detail: 'Production CRM changes, data exports, and live outbound sequences maintain documented approvals and human verification checkpoints.',
  },
];

export interface ComparisonRow {
  dimension: string;
  traditionalAgency: string;
  fragmentedFreelancers: string;
  revenueEngine: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: 'Fixed payroll & cost risk',
    traditionalAgency: 'High fixed monthly fees regardless of pipeline quality or conversion.',
    fragmentedFreelancers: 'Stacking full-time SDR, BDR, and GTM salaries plus recruiter fees and tool sprawl.',
    revenueEngine: 'Flexible, revenue-aligned engagement replacing heavy fixed payroll overhead.',
  },
  {
    dimension: 'Global market reach',
    traditionalAgency: 'Often limited to one region, one language, or a single outbound channel.',
    fragmentedFreelancers: 'Inconsistent coverage across timezones with uneven regional compliance.',
    revenueEngine: 'All global markets supported—North America, Europe & UK, Middle East & Africa, APAC, India, and LATAM.',
  },
  {
    dimension: 'Scope ownership',
    traditionalAgency: 'Stops at sending cold emails or handing over raw contact lists.',
    fragmentedFreelancers: 'Split across separate contractors or silos with no single accountable lead.',
    revenueEngine: 'End-to-end lifecycle from positioning and lead gen through demos, proposals, and RevOps.',
  },
  {
    dimension: 'Product vision alignment',
    traditionalAgency: 'Recycled pitch templates disconnected from what your product actually solves.',
    fragmentedFreelancers: 'Out-of-sync messaging across outbound, website, LinkedIn, and sales demos.',
    revenueEngine: 'Deeply aligned to your clear product vision, real buyer pain, and verified proof.',
  },
  {
    dimension: 'CRM & automation ownership',
    traditionalAgency: 'Works inside its own black-box tools with minimal CRM transparency.',
    fragmentedFreelancers: 'Ad-hoc workflows and messy fields nobody maintains after departure.',
    revenueEngine: '100% client-owned CRM stages, routing, and automations built cleanly inside your accounts.',
  },
  {
    dimension: 'Client data security',
    traditionalAgency: 'Shared spreadsheets and broad inbox access across rotating account staff.',
    fragmentedFreelancers: 'No unified confidentiality controls, privacy governance, or access revocation.',
    revenueEngine: 'NDA-first onboarding, isolated environments, least-privilege access, and global privacy discipline.',
  },
  {
    dimension: 'Reporting & accountability',
    traditionalAgency: 'Highlights open rates and vanity activity; sells unrealistic fixed lead promises.',
    fragmentedFreelancers: 'Fragmented updates with no shared weekly operating scorecard.',
    revenueEngine: 'Honest baseline-driven reporting tracking fit, replies, pipeline movement, and revenue.',
  },
];

export const ENGAGEMENT_PHASES = [
  {
    window: 'Days 1–30',
    title: 'Baseline, ICP & Architecture',
    weDeliver: [
      'Discovery review of goals, current funnel, and constraints',
      'ICP tiers, buying-committee roles, and messaging alignment',
      'CRM stage audit, compliance check, and baseline KPI agreement',
    ],
    exitMilestone: 'Approved ICP, messaging matrix, and clean system plan',
  },
  {
    window: 'Days 31–60',
    title: 'Infrastructure Build & Controlled Pilot',
    weDeliver: [
      'Researched target-account lists from client-approved data sources',
      'Clay, n8n, and CRM workflows built and tested outside production',
      'Human-reviewed outbound pilot across email and LinkedIn with reply handling',
    ],
    exitMilestone: 'Live qualified conversations with full source attribution',
  },
  {
    window: 'Days 61–90+',
    title: 'Conversion, Optimisation & Scale',
    weDeliver: [
      'Tailored discovery frameworks, demo prep, and proposal coordination',
      'Weekly conversion review pruning weak angles and scaling strong cohorts',
      'Documented SOPs, dashboards, and optional clean hand-over to internal teams',
    ],
    exitMilestone: 'Repeatable, documented revenue engine owned 100% by your business',
  },
];

export const OWNERSHIP_COMMITMENTS = [
  {
    title: '100% client-owned stack',
    detail: 'All CRM properties, enrichment tables, automation workflows, and SOPs are built directly inside your accounts—zero agency lock-in.',
  },
  {
    title: 'Human-reviewed outreach',
    detail: 'Every target account list, claim, and outbound message undergoes editorial review prior to launch to protect domain health and brand reputation.',
  },
  {
    title: 'Transparent fee separation',
    detail: 'Service scope is quoted clearly apart from third-party tool subscriptions (such as Apollo, Clay, HubSpot, or paid ad spend) billed directly to your team.',
  },
];

export const CLIENT_RESPONSIBILITIES = [
  'Assign a single named point of contact for weekly reviews and approvals.',
  'Provide accurate product positioning, approved claims, and pricing boundaries.',
  'Grant scoped access to client-approved CRM, data, and communication accounts.',
  'Share honest feedback on discovery calls, demos, and deal objections to sharpen iteration.',
];

export interface BuyerFAQ {
  id: string;
  question: string;
  answer: string;
}

export const BUYER_FAQS: BuyerFAQ[] = [
  {
    id: 'faq-payroll',
    question: 'Why work with you instead of hiring full-time SDRs, BDRs, and a GTM engineer?',
    answer: 'Hiring full-time SDRs, BDRs, and GTM engineers commits your company to heavy fixed salaries, recruiting fees, software licences, and months of ramp before pipeline stabilises. We provide coordinated execution across research, outreach, demos, and RevOps on a flexible, revenue-aligned scope—so capital goes toward growth, not wasted fixed payroll.',
  },
  {
    id: 'faq-markets',
    question: 'Which global markets do you support?',
    answer: 'We support B2B go-to-market execution across all global markets—including North America, Europe & UK, Middle East & Africa, Asia-Pacific, India, and Latin America—adapting messaging, outreach windows, and privacy compliance to each region.',
  },
  {
    id: 'faq-security',
    question: 'How do you protect our client information, CRM data, and confidential strategy?',
    answer: 'Every engagement begins under mutual NDA with strict data confidentiality. We work inside isolated, least-privilege client environments—never mixing or reusing account lists, deal records, or proprietary product details across clients—and follow global privacy rules including GDPR, UK GDPR, CCPA, DPDP Act, and PDPA.',
  },
  {
    id: 'faq-revenue-model',
    question: 'Can you help double our revenue—and how do you measure success?',
    answer: 'Our systems are engineered with one clear ambition: multiplying your qualified pipeline and helping move your business toward 2× revenue growth without stacking fixed payroll. We agree on honest baseline KPIs—account fit, replies, qualified meetings, proposal progression, and closed revenue—while never issuing fabricated or fixed guarantees disconnected from product-market fit.',
  },
  {
    id: 'faq-ownership',
    question: 'Who owns the CRM workflows, data lists, and infrastructure if we stop working together?',
    answer: 'You retain 100% ownership. All CRM fields, enrichment workflows, dashboards, and operating guides live directly inside your own approved accounts, with instant access revocation whenever an engagement ends.',
  },
  {
    id: 'faq-fees',
    question: 'What is included in your engagement fee versus third-party software costs?',
    answer: 'Our fee covers agreed strategy, research, workflow engineering, outbound execution, presales demo support, and reporting. External software subscriptions (e.g., CRM licences, enrichment credits, domain infrastructure, or paid ads) stay transparent pass-through costs paid directly in your own accounts.',
  },
];

export const AUDIENCE_SEGMENTS: AudienceSegment[] = [
  {
    id: 'startups',
    title: 'Startups & scale-ups',
    description: 'Establish ICP, validate messaging, create outbound foundations, and support founder-led sales.',
    focus: 'Focused first offer · Clean CRM baseline',
  },
  {
    id: 'mid-market',
    title: 'Mid-market businesses',
    description: 'Improve account coverage, campaign execution, CRM discipline, and pipeline visibility.',
    focus: 'Account coverage · Repeatable reporting',
  },
  {
    id: 'saas',
    title: 'SaaS & technology companies',
    description: 'Support product launches, market expansion, demand generation, presales, and revenue operations.',
    focus: 'Launch motions · Demo-to-close support',
  },
  {
    id: 'enterprise',
    title: 'Enterprise teams',
    description: 'Support focused ABM programmes, strategic account research, sales process improvement, and GTM transformation.',
    focus: 'Named accounts · Procurement readiness',
  },
];

export const LIFECYCLE_STEPS: LifecycleStep[] = [
  {
    index: '01',
    name: 'Discover',
    summary: 'Business goals, product, market, competitors, current funnel and constraints.',
    activities: [
      'Review commercial targets, product scope, and baseline funnel data',
      'Map competitive landscape and current buyer alternatives',
      'Audit existing CRM hygiene, outreach workflows, and bottlenecks',
    ],
    output: 'Baseline GTM diagnostic and prioritised constraint map',
  },
  {
    index: '02',
    name: 'Define',
    summary: 'ICP, buyer personas, segments, account tiers and buying triggers.',
    activities: [
      'Sharpen ideal customer profile criteria and geography boundaries',
      'Map buying-committee roles across technical and executive stakeholders',
      'Define observable buying triggers and account tiering rules',
    ],
    output: 'Documented ICP scorecard and tiered target-account framework',
  },
  {
    index: '03',
    name: 'Position',
    summary: 'Value proposition, differentiation, use cases, messaging and proof points.',
    activities: [
      'Draft core value proposition tied to urgent buyer workflows',
      'Organise persona-specific hooks, objections, and verified proof points',
      'Align website narrative, outbound copy, and discovery pitch points',
    ],
    output: 'Approved messaging matrix and outreach angle library',
  },
  {
    index: '04',
    name: 'Build',
    summary: 'Target-account lists, data workflows, CRM stages, campaign assets and automation.',
    activities: [
      'Research and verify named target accounts using approved sources',
      'Configure Clay, n8n, and CRM lifecycle stages with clean fields',
      'Draft compliant sequences, discovery guides, and reporting views',
    ],
    output: 'Tested campaign infrastructure with human-review checkpoints',
  },
  {
    index: '05',
    name: 'Activate',
    summary: 'Email and LinkedIn outreach, ABM, partner motions and demand generation.',
    activities: [
      'Launch controlled, personalised outbound across email and LinkedIn',
      'Coordinate focused account-based and partner co-selling motions',
      'Track replies, opt-outs, and deliverability hygiene daily',
    ],
    output: 'Live market conversations with verified target decision-makers',
  },
  {
    index: '06',
    name: 'Convert',
    summary: 'Discovery, qualification, product demos, proposals and sales hand-offs.',
    activities: [
      'Run structured discovery covering pain, urgency, budget, and process',
      'Prepare tailored demo flows, use-case framing, and proof points',
      'Coordinate proposals, acceptance criteria, and commercial hand-offs',
    ],
    output: 'Qualified opportunities, scoped proposals, and structured closes',
  },
  {
    index: '07',
    name: 'Operate',
    summary: 'CRM governance, lead routing, pipeline reviews and reporting.',
    activities: [
      'Maintain clean lead routing, deal stages, and data ownership',
      'Lead weekly pipeline reviews tracking leading and lagging indicators',
      'Document SOPs so workflows remain transparent and auditable',
    ],
    output: 'Reliable Friday scorecard and single-source-of-truth CRM',
  },
  {
    index: '08',
    name: 'Optimise',
    summary: 'Conversion analysis, experimentation, campaign iteration and expansion signals.',
    activities: [
      'Evaluate conversion ratios across segments, triggers, and channels',
      'Retire weak messaging and double down on validated buyer cohorts',
      'Identify expansion signals and recurring productisation opportunities',
    ],
    output: 'Continuous quarterly iteration plan backed by observed data',
  },
];

export const SERVICE_MODULES: ServiceModule[] = [
  {
    id: 'strategy',
    index: '01',
    title: 'GTM Strategy & Market Research',
    shortDesc: 'Market and competitor research; ICP and persona design; segmentation; positioning; market-entry planning.',
    deliverables: [
      'Competitive positioning and alternative-workflow audit',
      'ICP criteria, segment tiers, and global multi-region market-entry plan',
      'Prioritised 30/90-day commercial roadmap with clear scope boundaries',
    ],
    tools: ['Buyer Research', 'Messaging Matrix', 'Market Sizing'],
  },
  {
    id: 'account-intel',
    index: '02',
    title: 'Account Intelligence & Lead Generation',
    shortDesc: 'Named-account research; buying-committee mapping; contact discovery; account prioritisation; enrichment and qualification.',
    deliverables: [
      'Verified target-account lists from client-approved data sources',
      'Buying-committee mapping across champions, technical, and finance roles',
      'Transparent ICP-fit scoring and documented qualification context',
    ],
    tools: ['LinkedIn Sales Nav', 'Apollo', 'Clay'],
  },
  {
    id: 'outbound',
    index: '03',
    title: 'Outbound & Demand Generation',
    shortDesc: 'Email and LinkedIn campaigns; account-based outreach; messaging and sequences; follow-up operations; meeting generation support.',
    deliverables: [
      'Persona-specific, compliant outbound sequences with human QA',
      'Daily reply handling, opt-out hygiene, and follow-up cadence',
      'Qualified discovery-meeting coordination with pre-call briefs',
    ],
    tools: ['Email Infrastructure', 'LinkedIn Outreach', 'ABM Cohorts'],
  },
  {
    id: 'engineering',
    index: '04',
    title: 'GTM Engineering & AI Automation',
    shortDesc: 'Clay and n8n workflows; API integrations; AI-assisted research and personalisation; enrichment and routing automation.',
    deliverables: [
      'Connected research, enrichment, and lead-routing pipelines',
      'Human-reviewed AI personalisation workflows integrated with CRM',
      'Test-environment validation, documentation, and clean handover',
    ],
    tools: ['Clay', 'n8n', 'APIs', 'Python'],
  },
  {
    id: 'presales',
    index: '05',
    title: 'Sales Enablement & Presales',
    shortDesc: 'Discovery frameworks; pitch refinement; demo preparation; use-case mapping; proposal coordination and sales hand-offs.',
    deliverables: [
      'Structured discovery agenda capturing pain, urgency, and budget',
      'Tailored product demo scripts mapped to buyer workflows',
      'Clear statement-of-work templates, proposals, and onboarding checklists',
    ],
    tools: ['Discovery Guides', 'Demo Flows', 'Proposal Templates'],
  },
  {
    id: 'revops',
    index: '06',
    title: 'Revenue Operations',
    shortDesc: 'CRM process support; lifecycle stages; lead routing; data hygiene; pipeline dashboards; reporting and process documentation.',
    deliverables: [
      'HubSpot or client-selected CRM stage and property architecture',
      'Data hygiene rules, access controls, and automated task routing',
      'Weekly pipeline scorecards tracking activity through cash collected',
    ],
    tools: ['HubSpot', 'CRM Governance', 'Dashboards'],
  },
  {
    id: 'partners',
    index: '07',
    title: 'Partnership & Channel GTM',
    shortDesc: 'Partner research; ecosystem mapping; co-selling motions; partner outreach and opportunity coordination.',
    deliverables: [
      'Target integration, consulting, and reseller ecosystem mapping',
      'Co-selling outreach motions and mutual introduction playbooks',
      'Shared opportunity tracking and partner review cadence',
    ],
    tools: ['Ecosystem Maps', 'Co-Sell Motion', 'CRM Attribution'],
  },
  {
    id: 'saas-growth',
    index: '08',
    title: 'SaaS Growth & Commercialisation',
    shortDesc: 'Product positioning; launch planning; ICP selection; demo flows; acquisition campaigns and prospect feedback loops.',
    deliverables: [
      'Focused first-offer wedge and commercial packaging structure',
      'Launch campaign orchestration paired with structured buyer interviews',
      'Feedback loops feeding recurring customer pain back to product roadmap',
    ],
    tools: ['Design Partners', 'Launch Playbooks', 'Feedback Loops'],
  },
];

export const PLATFORM_CONCEPTS: PlatformConcept[] = [
  {
    id: 'rev-intel',
    index: '01',
    title: 'Revenue Intelligence',
    description: 'Account research, ICP-fit scoring, enrichment and prioritisation to help teams focus on the right prospects.',
    workspaceTab: 'accounts',
    status: 'Interactive Prototype',
  },
  {
    id: 'gtm-auto',
    index: '02',
    title: 'GTM Automation',
    description: 'Connected workflows for research, enrichment, lead routing, task creation and operational hand-offs.',
    workspaceTab: 'roadmap',
    status: 'Roadmap Concept',
  },
  {
    id: 'outbound-intel',
    index: '03',
    title: 'Outbound Intelligence',
    description: 'Campaign planning, message personalisation, sequence operations and engagement insights.',
    workspaceTab: 'sequences',
    status: 'Interactive Prototype',
  },
  {
    id: 'revops-platform',
    index: '04',
    title: 'Revenue Operations Platform',
    description: 'Pipeline visibility, activity reporting, conversion analysis and revenue workflow management.',
    workspaceTab: 'scorecard',
    status: 'Interactive Prototype',
  },
];

export const TECH_ECOSYSTEM: TechStackGroup[] = [
  {
    category: 'Prospecting & data',
    tools: 'Apollo, LinkedIn Sales Navigator, Clay, and client-approved data sources.',
  },
  {
    category: 'CRM & sales systems',
    tools: 'HubSpot and other client-selected CRM platforms.',
  },
  {
    category: 'Automation & integration',
    tools: 'n8n, APIs, Python, AI integrations, and workflow orchestration.',
  },
  {
    category: 'Cloud & analytics',
    tools: 'AWS, PostgreSQL, reporting tools, and client-approved dashboards.',
  },
];

export const PRODUCT_PRINCIPLES = [
  'Start with one narrow, repeated customer workflow problem before expanding scope.',
  'Validate willingness to pay with design partners—never treat compliments as demand.',
  'Protect customer data, minimise personal records, and enforce strict access controls.',
  'Integrate cleanly with existing client CRM and communication systems.',
  'Measure real adoption and commercial outcome before adding platform complexity.',
];

export const MARKET_REGIONS: MarketRegion[] = [
  {
    id: 'na',
    region: 'North America',
    segments: 'B2B SaaS · AI · DevTools · Cybersecurity · Enterprise Software',
    motion: 'High-velocity signal outbound, multi-threaded executive ABM, and buyer-timezone discovery paired with structured product demos.',
    compliance: 'CAN-SPAM & CCPA compliance · Approved opt-out & suppression lists',
    focusNote: 'Covering US and Canada across EST, CST, and PST commercial hours.',
  },
  {
    id: 'europe',
    region: 'Europe & UK',
    segments: 'B2B SaaS · AI Platforms · FinTech · Cloud & Technology Consulting',
    motion: 'Direct, evidence-led outreach backed by disciplined research, technical demo prep, and clean CRM attribution.',
    compliance: 'GDPR & UK GDPR legitimate-interest discipline · PECR adherence',
    focusNote: 'Built for UK, DACH, Nordics, Benelux, and wider European buying committees.',
  },
  {
    id: 'mea',
    region: 'Middle East & Africa',
    segments: 'SaaS · FinTech · Enterprise Technology · Digital Transformation',
    motion: 'Account-based executive outreach, relationship-driven discovery, localized value framing, and structured proposal coordination.',
    compliance: 'Regional privacy & marketing rules · Authorised business contacts',
    focusNote: 'Serving UAE, Saudi Arabia, GCC, South Africa, and growing regional tech hubs.',
  },
  {
    id: 'apac',
    region: 'Asia-Pacific',
    segments: 'B2B SaaS · Cloud Infrastructure · AI · Enterprise Vendors',
    motion: 'Multi-channel outreach, executive roundtables, and coordinated regional demos tailored to high-growth enterprise buyers.',
    compliance: 'PDPA & regional data-transfer governance · Strict access hygiene',
    focusNote: 'Supporting Singapore, Australia, New Zealand, Japan, and ASEAN markets.',
  },
  {
    id: 'india',
    region: 'India',
    segments: 'B2B SaaS · AI Startups · IT Services · Enterprise & Cloud',
    motion: 'Founder-aligned outbound foundations, presales demo flows, and CRM discipline for both domestic and global-selling companies.',
    compliance: 'DPDP Act readiness · Client-approved business data sources',
    focusNote: 'Global delivery base enabling responsive cross-timezone commercial coverage.',
  },
  {
    id: 'latam',
    region: 'Latin America',
    segments: 'SaaS · FinTech · Payments · Enterprise Software',
    motion: 'Targeted account research, relationship-first outreach, and tailored sales enablement aligned to regional commercial teams.',
    compliance: 'LGPD & regional privacy awareness · Opt-out respect',
    focusNote: 'Supporting expansion across Brazil, Mexico, Colombia, Chile, and Argentina.',
  },
];

export const ENGAGEMENT_FORMATS: EngagementFormat[] = [
  {
    id: 'diagnostic',
    name: 'GTM Diagnostic',
    summary: 'Time-bound review of ICP, messaging, channels, funnel and systems with a prioritised action plan.',
    bestFor: 'Founders and sales leaders wanting clarity before committing to fixed headcount or ongoing campaigns.',
    structure: 'Fixed-scope review',
    includes: [
      'ICP, positioning, and current funnel audit',
      'Stakeholder interviews and constraint mapping',
      'Prioritised 30/90-day action plan and KPI baseline',
    ],
  },
  {
    id: 'sprint',
    name: 'Build & Launch Sprint',
    summary: 'Defined delivery such as an outbound campaign, account programme, CRM workflow or demo playbook.',
    bestFor: 'Teams needing one focused GTM system built, tested, documented, and handed over cleanly.',
    structure: 'Milestone-based project',
    includes: [
      'Researched target-account list and approved messaging',
      'One complete outbound, CRM, or demo workflow',
      'Acceptance criteria, results review, and handover SOPs',
    ],
  },
  {
    id: 'retainer',
    name: 'Revenue-Aligned Partner',
    summary: 'Ongoing end-to-end execution across agreed global markets—replacing fixed SDR, BDR, and GTM salaries.',
    bestFor: 'Startups and enterprises scaling global revenue with aligned commercial incentives and strict confidentiality.',
    structure: 'Revenue-aligned scope',
    includes: [
      'Global account research, outreach, demos, and reply operations',
      'Ongoing CRM hygiene, conversion review, and iteration',
      'Transparent weekly scorecard and isolated client workspace',
    ],
  },
  {
    id: 'embedded',
    name: 'Embedded GTM Support',
    summary: 'Specialist capacity aligned with internal growth, sales, presales or RevOps teams.',
    bestFor: 'Scaling and enterprise organisations plugging specific GTM engineering or presales capacity without full-time hiring.',
    structure: 'Scoped specialist capacity',
    includes: [
      'Seamless workflow integration inside client-approved systems',
      'Presales demo prep, ABM research, or automation delivery',
      'NDA-first security controls and transparent documentation',
    ],
  },
];

export const PROGRESS_METRICS = [
  'ICP and account fit',
  'Data quality',
  'Positive engagement',
  'Qualified meetings',
  'Opportunity progression',
  'Conversion rates',
  'Sales-cycle movement',
  'CRM adoption',
  'Workflow efficiency',
];

export const DELIVERY_PLAYBOOKS: DeliveryPlaybook[] = [
  {
    id: 'pb-diagnostic',
    title: 'GTM Diagnostic',
    category: 'Strategy',
    summary: 'Structured audit sequence to uncover why target accounts stall or disengage before scaling outreach.',
    flow: ['Kickoff', 'Collect context', 'Review ICP & funnel', 'Interview stakeholders', 'Findings', 'Prioritised recommendations'],
    controls: 'Requires agreed baseline data access and a named client decision-maker.',
  },
  {
    id: 'pb-outbound',
    title: 'Outbound Pilot',
    category: 'Execution',
    summary: 'Controlled, compliant outreach launch designed to validate message-to-market fit before scaling volume.',
    flow: ['Agree ICP & compliance', 'Build approved account list', 'Validate data', 'Approve messaging', 'Launch controlled test', 'Report results'],
    controls: 'Respect opt-outs and platform terms; keep human review on live outbound copy.',
  },
  {
    id: 'pb-automation',
    title: 'Automation Project',
    category: 'GTM Engineering',
    summary: 'Repeatable n8n, Clay, and CRM build process that avoids brittle production workflows.',
    flow: ['Map current workflow', 'Define requirements', 'Confirm data access', 'Build in test environment', 'User acceptance test', 'Document & hand over'],
    controls: 'Test outside production first; maintain clean access logs and rollback SOPs.',
  },
  {
    id: 'pb-presales',
    title: 'Presales Support',
    category: 'Sales Enablement',
    summary: 'Disciplined demo preparation and post-call coordination so technical buyers get clear, accurate answers.',
    flow: ['Understand buyer use case', 'Tailor demo flow', 'Prepare proof points', 'Run demo', 'Capture questions', 'Coordinate follow-up'],
    controls: 'Use only client-approved claims, roadmaps, and evidence-backed proof points.',
  },
];

export const ONBOARDING_CHECKLIST = [
  'Signed scope and commercial terms',
  'Named client owner',
  'Approved ICP and messaging',
  'Authorised data and system access',
  'Security and privacy requirements',
  'Communication cadence',
  'Baseline KPIs',
  'Acceptance criteria',
  'Invoice and payment schedule',
];

export const QUALITY_CONTROLS = [
  'Use only client-approved claims, metrics, and authorised data sources.',
  'Respect regional opt-outs, suppression lists, and platform terms of service.',
  'Minimise personal data stored and apply role-appropriate access controls.',
  'Document every automation workflow and test inside a staging environment before production.',
  'Keep a human review step on every high-stakes outbound campaign and CRM update.',
];

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: 'GTM Foundation Sprint',
    category: 'Services',
    definition: 'A focused initial engagement covering ICP refinement, target-account research, messaging, one outbound workflow, CRM hand-off design, and a results review.',
  },
  {
    term: 'Revenue Intelligence',
    category: 'Platform',
    definition: 'Organising target accounts, research context, transparent ICP-fit criteria, and next commercial actions inside one disciplined workspace.',
  },
  {
    term: 'Human-in-the-Loop Outbound',
    category: 'Quality',
    definition: 'Keeping human editorial review over account selection, claims, and campaign copy prior to launch—preventing generic bulk spam and compliance errors.',
  },
  {
    term: 'Buying Committee',
    category: 'ABM',
    definition: 'The group of champions, technical evaluators, security reviewers, and commercial decision-makers involved in evaluating a B2B purchase.',
  },
  {
    term: '90-Day Decision Gate',
    category: 'Governance',
    definition: 'Reviewing paid client retention, repeatable delivery quality, and documented recurring buyer pain before investing heavily in product code or premature hiring.',
  },
  {
    term: '13-Week Cash View',
    category: 'Discipline',
    definition: 'Tracking collected cash, tax reserves, fixed subscriptions, and milestone receivables over a rolling quarter instead of relying solely on unsigned pipeline.',
  },
];

export const REVENUE_SCENARIOS = [
  { id: 'conservative', label: 'Conservative', monthlyRevenue: 50000, interpretation: 'One small retainer or a mix of project work.' },
  { id: 'base', label: 'Base', monthlyRevenue: 150000, interpretation: 'Two retainers plus project or early SaaS revenue.' },
  { id: 'ambitious', label: 'Ambitious', monthlyRevenue: 300000, interpretation: 'More delivery capacity and multiple active clients.' },
];

export const WEEKLY_RHYTHM = [
  { day: 'Monday', focus: 'Pipeline review and weekly priorities.' },
  { day: 'Tuesday – Thursday', focus: 'Prospecting, discovery calls, demos, and client delivery.' },
  { day: 'Friday', focus: 'Client reporting, weekly scorecard review, invoicing, and process improvements.' },
];

export const SAAS_VALIDATION_STEPS = [
  { step: '1. Interview', detail: 'Speak with 10–15 relevant founders, sales leaders, or RevOps users about their current workflow and pain.' },
  { step: '2. Confirm urgency', detail: 'Look for repeated pain, measurable time or revenue impact, an existing workaround, and an identifiable budget owner.' },
  { step: '3. Prototype', detail: 'Use a clickable prototype or manual concierge workflow to test the proposed user journey.' },
  { step: '4. Secure design partners', detail: 'Recruit 3–5 suitable testers; agree feedback expectations and data boundaries.' },
  { step: '5. Test willingness to pay', detail: 'Offer a paid pilot or written commercial intent; do not treat compliments as validation.' },
  { step: '6. Build narrow MVP', detail: 'Develop only the essential workflow; instrument usage, retention, task completion, and user feedback.' },
];

export const DEFAULT_WORKSPACE_STATE: WorkspaceState = {
  companyName: 'Revenue Engine Technology',
  founderName: '',
  primaryMarket: 'All Global Markets (NA · Europe & UK · MEA · APAC · India · LATAM)',
  icpSummary: 'B2B SaaS, technology, and enterprise companies worldwide looking to scale revenue without wasting fixed SDR, BDR, and GTM payroll overhead.',
  firstOffer: 'GTM Foundation Sprint: ICP refinement, target-account research, messaging, one outbound workflow, CRM hand-off design, and a results review.',
  funnel: {
    currency: 'USD',
    monthlyRevenueTarget: 15000,
    avgRetainerValue: 3500,
    leadToDiscoveryRate: 45,
    discoveryToProposalRate: 50,
    proposalToCloseRate: 30,
    positiveReplyRate: 4.0,
  },
  accounts: [
    {
      id: 'acc-1',
      company: 'Example: US Cloud SaaS Co.',
      region: 'North America',
      segment: 'Startup',
      icpFit: 'High',
      trigger: 'Expanding outbound without adding fixed SDR payroll',
      contactRole: 'Founder / CEO',
      stage: '02 Research',
      notes: 'Sample record — replace with your researched target accounts.',
    },
    {
      id: 'acc-2',
      company: 'Example: Regional FinTech Platform',
      region: 'Middle East & Africa',
      segment: 'Mid-Market',
      icpFit: 'High',
      trigger: 'Launching new B2B payments module across GCC & Africa',
      contactRole: 'Head of Commercial',
      stage: '01 Target',
      notes: 'Sample record — map buying committee before drafting personalized outreach.',
    },
    {
      id: 'acc-3',
      company: 'Example: European Cloud Group',
      region: 'Europe & UK',
      segment: 'Enterprise',
      icpFit: 'Medium',
      trigger: 'New practice lead appointed for AI modernisation',
      contactRole: 'Managing Director',
      stage: '03 Engage',
      notes: 'Sample record — verify GDPR legitimate interest basis prior to contact.',
    },
  ],
  signals: [
    {
      id: 'sig-1',
      name: 'First Sales / GTM Hire Posted',
      category: 'Hiring',
      priority: 'High',
      source: 'LinkedIn & Careers Pages',
      triggerRule: 'Company hiring first AE, SDR, or RevOps manager—indicates pipeline urgency',
      active: true,
    },
    {
      id: 'sig-2',
      name: 'New Global Market Entry',
      category: 'Leadership',
      priority: 'High',
      source: 'Press & Executive Updates',
      triggerRule: 'Expansion announced into a new international region or enterprise segment',
      active: true,
    },
    {
      id: 'sig-3',
      name: 'Product Launch or Major Release',
      category: 'Product',
      priority: 'Medium',
      source: 'Changelog & Product Announcements',
      triggerRule: 'New B2B tier or enterprise capability launched within last 60 days',
      active: true,
    },
    {
      id: 'sig-4',
      name: 'Seed / Series A Funding Round',
      category: 'Funding',
      priority: 'Medium',
      source: 'Verified News Feeds',
      triggerRule: 'Recently funded SaaS/AI startup building repeatable outbound foundations',
      active: false,
    },
  ],
  sequence: [
    {
      id: 'seq-1',
      day: 1,
      channel: 'Email',
      subject: '{{signal}} at {{company}}',
      body: `Hi {{firstName}},\n\nNoticed {{signal}} at {{company}}. Many {{role}} teams find this is the point where hiring fixed SDRs or BDRs slows momentum while CRM follow-ups get missed.\n\nWe help B2B teams worldwide build focused ICP lists, compliant outbound workflows, and cleaner pipeline reporting—aligned to revenue rather than fixed payroll.\n\nOpen to a brief 20-minute discovery call to see if this fits your current priorities?`,
    },
    {
      id: 'seq-2',
      day: 4,
      channel: 'LinkedIn',
      body: `Hi {{firstName}} — sent a short note earlier regarding {{signal}} at {{company}}. We support global GTM execution across every major market with strict client confidentiality. Happy to connect here.`,
    },
    {
      id: 'seq-3',
      day: 9,
      channel: 'Discovery Note',
      body: `Discovery agenda for {{company}}:\n1. Current funnel baseline and key constraint\n2. Product vision, ICP & target global markets\n3. Existing CRM, security/NDA, and privacy requirements\n4. Whether a focused Diagnostic or Revenue-Aligned partnership fits`,
    },
  ],
  roadmap: [
    {
      id: 'rm-w1-1',
      phase: 'Days 1–30: Establish',
      weekLabel: 'Week 1',
      track: 'Foundation',
      title: 'Confirm brand spelling, legal entity, trademark, and domain availability',
      owner: 'Founder',
      done: false,
    },
    {
      id: 'rm-w1-2',
      phase: 'Days 1–30: Establish',
      weekLabel: 'Week 1',
      track: 'Foundation',
      title: 'Define one primary ICP and one repeatable Foundation Sprint offer',
      owner: 'Founder',
      done: true,
    },
    {
      id: 'rm-w1-3',
      phase: 'Days 1–30: Establish',
      weekLabel: 'Week 1',
      track: 'Foundation',
      title: 'Create business email, visual identity, and company LinkedIn page',
      owner: 'Founder',
      done: false,
    },
    {
      id: 'rm-w2-1',
      phase: 'Days 1–30: Establish',
      weekLabel: 'Week 2',
      track: 'Sales Readiness',
      title: 'Set up CRM stages, fields, tasks, and simple pipeline dashboard',
      owner: 'Founder',
      done: false,
    },
    {
      id: 'rm-w2-2',
      phase: 'Days 1–30: Establish',
      weekLabel: 'Week 2',
      track: 'Sales Readiness',
      title: 'Create proposal template, statement-of-work, and NDA onboarding checklist',
      owner: 'Founder',
      done: false,
    },
    {
      id: 'rm-w2-3',
      phase: 'Days 1–30: Establish',
      weekLabel: 'Week 2',
      track: 'Sales Readiness',
      title: 'Build researched starter list of target accounts across global markets',
      owner: 'Founder',
      done: false,
    },
    {
      id: 'rm-w3-1',
      phase: 'Days 1–30: Establish',
      weekLabel: 'Week 3',
      track: 'Market Conversations',
      title: 'Run personalised outreach to relevant decision-makers worldwide',
      owner: 'Founder',
      done: false,
    },
    {
      id: 'rm-w3-2',
      phase: 'Days 1–30: Establish',
      weekLabel: 'Week 3',
      track: 'Market Conversations',
      title: 'Conduct discovery calls and record exact buyer objections and triggers',
      owner: 'Founder',
      done: false,
    },
    {
      id: 'rm-w4-1',
      phase: 'Days 1–30: Establish',
      weekLabel: 'Week 4',
      track: 'Delivery & Legal',
      title: 'Send tailored proposal with explicit scope, security terms, and acceptance criteria',
      owner: 'Founder',
      done: false,
    },
    {
      id: 'rm-m2-1',
      phase: 'Days 31–60: Prove Delivery',
      weekLabel: 'Month 2',
      track: 'Delivery & Legal',
      title: 'Verify regional privacy, marketing, and data-transfer rules (GDPR, CCPA, DPDP, PDPA)',
      owner: 'Founder',
      done: false,
    },
    {
      id: 'rm-m2-2',
      phase: 'Days 31–60: Prove Delivery',
      weekLabel: 'Month 2',
      track: 'Delivery & Legal',
      title: 'Deliver first paid pilot with documented SOPs and concise weekly updates',
      owner: 'Founder',
      done: false,
    },
    {
      id: 'rm-m2-3',
      phase: 'Days 31–60: Prove Delivery',
      weekLabel: 'Month 2',
      track: 'Market Conversations',
      title: 'Collect structured feedback and request written permission for any case note',
      owner: 'Founder',
      done: false,
    },
    {
      id: 'rm-m3-1',
      phase: 'Days 61–90: Repeat & Validate',
      weekLabel: 'Month 3',
      track: 'Sales Readiness',
      title: 'Refine pricing, build referral motion, and pursue second and third clients',
      owner: 'Founder',
      done: false,
    },
    {
      id: 'rm-m3-2',
      phase: 'Days 61–90: Repeat & Validate',
      weekLabel: 'Month 3',
      track: 'SaaS Validation',
      title: 'Complete 10–15 user interviews on recurring Revenue Intelligence workflow pain',
      owner: 'Founder',
      done: false,
    },
    {
      id: 'rm-m3-3',
      phase: 'Days 61–90: Repeat & Validate',
      weekLabel: 'Month 3',
      track: 'SaaS Validation',
      title: '90-day decision gate: proceed to SaaS MVP only with validated urgency & intent',
      owner: 'Founder',
      done: false,
    },
  ],
  scorecard: [
    {
      id: 'sc-market',
      area: 'Market',
      measure: 'ICP-fit accounts researched',
      reviewQuestion: 'Are we targeting the right companies globally?',
      currentNote: 'Set numeric target after first 2 weeks of baseline activity.',
      status: 'Baseline',
    },
    {
      id: 'sc-outreach',
      area: 'Outreach',
      measure: 'Relevant messages and positive replies',
      reviewQuestion: 'Is our message earning attention?',
      currentNote: 'Track reply quality, regional compliance, and opt-outs globally.',
      status: 'Baseline',
    },
    {
      id: 'sc-sales',
      area: 'Sales',
      measure: 'Discovery calls, proposals and wins',
      reviewQuestion: 'Are conversations converting?',
      currentNote: 'Log objection themes after every discovery conversation.',
      status: 'Baseline',
    },
    {
      id: 'sc-delivery',
      area: 'Delivery',
      measure: 'Milestones, quality and client feedback',
      reviewQuestion: 'Are we delivering what was promised?',
      currentNote: 'Send concise Friday update with baseline vs. progress notes.',
      status: 'Baseline',
    },
    {
      id: 'sc-cash',
      area: 'Cash',
      measure: 'Invoices, collections and runway',
      reviewQuestion: 'Can the business fund the next month?',
      currentNote: 'Track cash collected and maintain rolling 13-week cash view.',
      status: 'Baseline',
    },
    {
      id: 'sc-product',
      area: 'Product',
      measure: 'Interviews, testers and willingness to pay',
      reviewQuestion: 'Is the SaaS problem validated?',
      currentNote: 'Focus on Revenue Intelligence workspace pain before building.',
      status: 'Baseline',
    },
  ],
};
