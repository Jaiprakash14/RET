import { useState, FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
} from 'lucide-react';
import {
  HERO_IMAGE,
  ARCHITECTURE_IMAGE,
  BRAND_PROMISE,
  AUDIENCE_SEGMENTS,
  SERVICE_MODULES,
  PORTFOLIO_PDF_URL,
} from '../data/gtmData';
import { ResilientImage } from './ResilientImage';
import { Header } from './Header';
import { RetLogo } from './RetLogo';
import {
  VisionAndComparisonSection,
  LifecycleSection,
  PlatformRoadmapSection,
  MarketsAndEngagementsSection,
  TrustAndGovernanceSection,
} from './PortfolioSections';
import {
  EngagementProcessSection,
  BuyerFAQSection,
} from './TrustProcessFAQ';

export type WorkspaceTabId =
  | 'accounts'
  | 'pipeline'
  | 'funnel'
  | 'signals'
  | 'sequences'
  | 'roadmap'
  | 'scorecard'
  | 'export';

interface MarketingSiteProps {
  onOpenWorkspace: (tab?: WorkspaceTabId) => void;
  onOpenBooking: (engagementName?: string) => void;
}

export function MarketingSite({
  onOpenWorkspace,
  onOpenBooking,
}: MarketingSiteProps) {
  const [expandedService, setExpandedService] = useState<string>('strategy');

  // Inline discovery enquiry form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [region, setRegion] = useState('Multi-Region Global');
  const [engagement, setEngagement] = useState('GTM Diagnostic');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const navigateSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleEnquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid business email address.');
      return;
    }
    if (!company.trim()) {
      setError('Please enter your company name or website.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div id="top" className="min-h-screen bg-[#f6f8fb] text-navy-900">
      <Header
        onOpenPlatform={() => onOpenWorkspace('accounts')}
        onOpenBooking={() => onOpenBooking()}
        onNavigateSection={navigateSection}
      />

      <main>
        {/* EXECUTIVE NAVY HERO (Mirroring Official Portfolio Cover) */}
        <section className="bg-navy-900 text-white border-b border-navy-800">
          <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-22">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="mb-6">
                    <RetLogo variant="dark" size="md" showFullName />
                  </div>
                  <p className="text-xs font-medium text-brand-teal-light tracking-wide mb-4">
                    Trusted End-to-End GTM Partner <span aria-hidden="true">·</span> Vision to Revenue
                  </p>
                  <h1 className="font-display font-semibold tracking-tight text-white leading-[1.08] text-[clamp(2.25rem,4vw,3.75rem)]">
                    We believe in your vision—and turn it into revenue
                  </h1>
                  <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-[56ch]">
                    As your trusted global GTM partner, we identify your product&rsquo;s real value,
                    pinpoint the right target markets worldwide, and execute lead-to-close systems
                    built to help double your revenue—without fixed SDR, BDR, or GTM payroll waste.
                  </p>
                </div>

                <div className="mt-10 space-y-6">
                  <div className="flex flex-wrap items-center gap-6">
                    <button
                      type="button"
                      onClick={() => onOpenBooking('GTM Diagnostic')}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-navy-950 bg-brand-teal-light hover:bg-teal-300 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Book Discovery Call
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenWorkspace('accounts')}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-100 hover:text-brand-teal-light transition-colors underline underline-offset-4 decoration-slate-500 hover:decoration-brand-teal-light whitespace-nowrap shrink-0 cursor-pointer py-2"
                    >
                      Open Operating Workspace
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs font-medium text-slate-400">
                    All Global Markets Worldwide <span aria-hidden="true">·</span> North America{' '}
                    <span aria-hidden="true">·</span> Europe &amp; UK{' '}
                    <span aria-hidden="true">·</span> MEA <span aria-hidden="true">·</span> APAC{' '}
                    <span aria-hidden="true">·</span> India <span aria-hidden="true">·</span> LATAM
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="w-full aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[420px] rounded-lg overflow-hidden border border-navy-700 bg-navy-800">
                  <ResilientImage
                    src={HERO_IMAGE}
                    alt="Executive B2B go-to-market strategy studio"
                    className="w-full h-full object-cover"
                    fallbackLabel="Revenue Engine Technology"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 3-Part Honest Promise Strip */}
          <div className="border-t border-navy-800 bg-navy-950">
            <div className="max-w-[1200px] mx-auto px-6">
              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-navy-800">
                {BRAND_PROMISE.map((item) => (
                  <div key={item.title} className="py-7 md:px-8 first:md:pl-0 last:md:pr-0">
                    <h2 className="font-display text-lg font-semibold text-white">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 01. WHO WE SERVE */}
        <section className="py-20 lg:py-24 bg-[#f6f8fb] border-b border-slate-200">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-medium text-brand-teal mb-2.5">01. Who We Are</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-navy-900 leading-[1.12]">
                Connecting strategy, data, execution, and revenue operations
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Our approach is practical and measurable: identify the right customers, communicate
                a relevant value proposition, create qualified conversations, support conversion,
                and improve the systems behind the sales process.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {AUDIENCE_SEGMENTS.map((seg) => (
                <div
                  key={seg.id}
                  className="p-7 bg-white border border-slate-200 rounded-lg flex flex-col justify-between gap-4"
                >
                  <div>
                    <h3 className="font-display text-xl font-semibold text-navy-900">
                      {seg.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      {seg.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 text-xs font-medium text-brand-teal">
                    {seg.focus}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OUR VISION & COMPANY COMPARISON */}
        <VisionAndComparisonSection />

        {/* 02. 8-STAGE LIFECYCLE */}
        <LifecycleSection />

        {/* 03. MODULAR SERVICE PORTFOLIO (8 SERVICES) */}
        <section id="services" className="py-20 lg:py-24 bg-[#f6f8fb] border-b border-slate-200 scroll-mt-16">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-brand-teal mb-2.5">
                  03. Service Portfolio
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-navy-900 leading-[1.12]">
                  Eight modular services combined into one coordinated engine
                </h2>
                <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-[44ch]">
                  Start with one focused workstream—such as ICP refinement and outbound setup—and
                  expand into presales, partner motions, or ongoing RevOps only when justified by
                  results.
                </p>

                <div className="mt-8 aspect-[4/3] w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                  <ResilientImage
                    src={ARCHITECTURE_IMAGE}
                    alt="Precision modular blocks representing connected GTM services"
                    className="w-full h-full object-cover"
                    fallbackLabel="Modular Service Portfolio"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 divide-y divide-slate-200 border-y border-slate-200 bg-white rounded-lg px-6">
                {SERVICE_MODULES.map((svc) => {
                  const isOpen = expandedService === svc.id;
                  return (
                    <div key={svc.id}>
                      <button
                        type="button"
                        onClick={() => setExpandedService(isOpen ? '' : svc.id)}
                        className="w-full py-5 flex items-start justify-between gap-6 text-left group cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        <div className="flex items-baseline gap-4 min-w-0">
                          <span className="font-mono text-xs font-medium text-slate-400 tabular-nums shrink-0">
                            {svc.index}.
                          </span>
                          <div>
                            <h3 className="font-display text-lg font-semibold text-navy-900 group-hover:text-brand-teal transition-colors">
                              {svc.title}
                            </h3>
                            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                              {svc.shortDesc}
                            </p>
                          </div>
                        </div>
                        <span className="mt-1 text-slate-400 group-hover:text-navy-900 shrink-0">
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="pb-5 pl-8 pr-2 space-y-3">
                          <ul className="space-y-1.5 text-sm text-slate-700">
                            {svc.deliverables.map((d) => (
                              <li key={d} className="flex items-baseline gap-2.5">
                                <span className="font-mono text-xs text-brand-teal shrink-0">
                                  –
                                </span>
                                <span>{d}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="pt-2 text-xs text-slate-500">
                            Focus tools: <strong className="font-medium text-navy-900">{svc.tools.join(' · ')}</strong>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 04. SAAS & PLATFORM ROADMAP */}
        <PlatformRoadmapSection onOpenWorkspace={(tab) => onOpenWorkspace(tab)} />

        {/* 05. MARKETS, ENGAGEMENTS & MEASUREMENT */}
        <MarketsAndEngagementsSection onSelectEngagement={(name) => onOpenBooking(name)} />

        {/* 90-DAY PROCESS, OWNERSHIP & SHARED RESPONSIBILITIES */}
        <EngagementProcessSection onOpenBooking={() => onOpenBooking('GTM Diagnostic')} />

        {/* GOVERNANCE, RISK CONTROLS & OFFICIAL PDFS */}
        <TrustAndGovernanceSection />

        {/* BUYER OBJECTION FAQ */}
        <BuyerFAQSection />

        {/* 06. LET'S BUILD YOUR REVENUE ENGINE */}
        <section id="contact" className="py-20 lg:py-24 bg-[#f6f8fb]">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-brand-teal mb-2.5">
                  06. Let&rsquo;s Build Your Revenue Engine
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-navy-900 leading-[1.12]">
                  Build. Automate. Scale Revenue.
                </h2>
                <p className="mt-4 text-base text-slate-600 leading-relaxed">
                  Whether you are launching a SaaS product, expanding across global markets without
                  hiring fixed SDR/BDR teams, or strengthening revenue operations, we align scope
                  directly to your product vision and commercial goals.
                </p>

                <dl className="mt-8 pt-6 border-t border-slate-200 space-y-3 text-sm">
                  <div>
                    <dt className="font-medium text-navy-900">Global reach</dt>
                    <dd className="text-slate-600 mt-0.5">
                      Serving North America, Europe &amp; UK, Middle East &amp; Africa,
                      Asia-Pacific, India, and Latin America
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-navy-900">How we start</dt>
                    <dd className="text-slate-600 mt-0.5 text-xs leading-relaxed">
                      Every engagement starts with a mutual NDA and discovery conversation reviewing
                      your product vision, ICP, funnel baseline, and data security requirements.
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
                {submitted ? (
                  <div className="py-10 text-center">
                    <CheckCircle2 className="w-10 h-10 text-brand-teal mx-auto mb-3" strokeWidth={1.75} />
                    <h3 className="font-display text-2xl font-semibold text-navy-900">
                      Enquiry saved for {company}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                      Thank you, {name}. We logged your {engagement} enquiry targeting{' '}
                      <span className="font-medium text-navy-900">{region}</span> with contact email{' '}
                      <span className="font-medium text-navy-900">{email}</span>.
                    </p>
                    <p className="mt-3 text-xs text-slate-500">
                      Preview mode stores submissions in browser session only.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-4">
                      <button
                        type="button"
                        onClick={() => onOpenWorkspace('accounts')}
                        className="px-4 py-2 text-sm font-medium text-white bg-navy-900 hover:bg-navy-800 rounded-md transition-colors cursor-pointer"
                      >
                        Open Operating Workspace
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setEmail('');
                          setCompany('');
                          setNotes('');
                        }}
                        className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-navy-900 transition-colors cursor-pointer"
                      >
                        Submit another enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleEnquirySubmit} className="space-y-4" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="c-name" className="block text-xs font-medium text-slate-700 mb-1">
                          Full name
                        </label>
                        <input
                          id="c-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your full name"
                          className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-md text-navy-900 placeholder:text-slate-400 focus:border-brand-teal focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="c-email" className="block text-xs font-medium text-slate-700 mb-1">
                          Business email
                        </label>
                        <input
                          id="c-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-md text-navy-900 placeholder:text-slate-400 focus:border-brand-teal focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label htmlFor="c-company" className="block text-xs font-medium text-slate-700 mb-1">
                          Company / domain
                        </label>
                        <input
                          id="c-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="company.com"
                          className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-md text-navy-900 placeholder:text-slate-400 focus:border-brand-teal focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="c-region" className="block text-xs font-medium text-slate-700 mb-1">
                          Primary market
                        </label>
                        <select
                          id="c-region"
                          value={region}
                          onChange={(e) => setRegion(e.target.value)}
                          className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-md text-navy-900 focus:border-brand-teal focus:outline-none"
                        >
                          <option>Multi-Region Global</option>
                          <option>North America</option>
                          <option>Europe &amp; UK</option>
                          <option>Middle East &amp; Africa</option>
                          <option>Asia-Pacific</option>
                          <option>India</option>
                          <option>Latin America</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="c-format" className="block text-xs font-medium text-slate-700 mb-1">
                          Engagement format
                        </label>
                        <select
                          id="c-format"
                          value={engagement}
                          onChange={(e) => setEngagement(e.target.value)}
                          className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-md text-navy-900 focus:border-brand-teal focus:outline-none"
                        >
                          <option>GTM Diagnostic</option>
                          <option>Build &amp; Launch Sprint</option>
                          <option>Revenue-Aligned Partner</option>
                          <option>Embedded GTM Support</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="c-notes" className="block text-xs font-medium text-slate-700 mb-1">
                        Current GTM priorities (optional)
                      </label>
                      <textarea
                        id="c-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Describe your target customer, current CRM setup, or immediate bottleneck."
                        className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-md text-navy-900 placeholder:text-slate-400 focus:border-brand-teal focus:outline-none resize-none"
                      />
                    </div>

                    {error && (
                      <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2" role="alert">
                        {error}
                      </p>
                    )}

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                      <span className="text-xs text-slate-500">
                        Transparent scoping — no fabricated guarantees.
                      </span>
                      <button
                        type="submit"
                        className="px-5 py-2.5 text-sm font-medium text-white bg-navy-900 hover:bg-navy-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Request Discovery Call
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET EXECUTIVE FOOTER */}
      <footer className="bg-navy-950 text-slate-400 py-12 border-t border-navy-800">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <RetLogo variant="dark" size="md" showFullName />
            <p className="mt-2.5 text-xs text-slate-400">
              Build. Automate. Scale Revenue. <span aria-hidden="true">·</span> All Global Markets
              Worldwide <span aria-hidden="true">·</span> Revenue-Aligned &amp; NDA-Protected
            </p>
          </div>
          <nav className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-300">
            <a
              href="#vision"
              onClick={(e) => {
                e.preventDefault();
                navigateSection('vision');
              }}
              className="hover:text-white transition-colors"
            >
              Vision &amp; Compare
            </a>
            <a
              href="#faq"
              onClick={(e) => {
                e.preventDefault();
                navigateSection('faq');
              }}
              className="hover:text-white transition-colors"
            >
              FAQ
            </a>
            <a
              href={PORTFOLIO_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Company Portfolio
            </a>
            <button
              type="button"
              onClick={() => onOpenWorkspace('accounts')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Workspace
            </button>
            <span className="text-slate-500 font-normal">© 2026 RET · Revenue Engine Technology</span>
          </nav>
        </div>
      </footer>
    </div>
  );
}
