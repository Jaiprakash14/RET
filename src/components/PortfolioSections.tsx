import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ShieldCheck, Lock, Check, FileDown } from 'lucide-react';
import {
  LIFECYCLE_STEPS,
  MARKET_REGIONS,
  ENGAGEMENT_FORMATS,
  PROGRESS_METRICS,
  PLATFORM_CONCEPTS,
  TECH_ECOSYSTEM,
  PRODUCT_PRINCIPLES,
  DELIVERY_PLAYBOOKS,
  ONBOARDING_CHECKLIST,
  QUALITY_CONTROLS,
  PORTFOLIO_PDF_URL,
  EXECUTIVE_ROOM_IMAGE,
  VISION_PILLARS,
  SECURITY_PILLARS,
  COMPARISON_ROWS,
  PRODUCT_TO_REVENUE_STEPS,
  TARGET_SECTORS,
} from '../data/gtmData';
import { ResilientImage } from './ResilientImage';

export function VisionAndComparisonSection() {
  return (
    <section id="vision" className="py-20 lg:py-24 bg-white border-b border-slate-200 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-6 space-y-20">
        {/* OUR VISION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-brand-teal mb-2.5">Our Vision</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-navy-900 leading-[1.12]">
              Building a more honest, connected standard for B2B growth
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <p className="font-display text-xl sm:text-2xl font-medium text-navy-900 leading-snug">
              To help ambitious B2B businesses—from early-stage startups to global enterprises in
              every major market worldwide—scale revenue without wasting capital on fixed SDR, BDR,
              and GTM payroll.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-[62ch]">
              Our model aligns directly to your real product vision and measurable revenue progress.
              We operate inside your own stack under strict confidentiality—never pooling client
              lists, reselling research, or locking your workflows in an opaque agency box.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-200">
              {VISION_PILLARS.map((pillar) => (
                <div key={pillar.index}>
                  <div className="font-mono text-xs text-brand-teal tabular-nums mb-1.5">
                    {pillar.index}.
                  </div>
                  <h3 className="font-display text-base font-semibold text-navy-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* HOW WE TURN YOUR VISION & PRODUCT INTO REVENUE */}
        <div className="pt-16 border-t border-slate-200">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-brand-teal mb-2.5">
                Trusted Partner Conviction
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-navy-900 leading-[1.12]">
                From your product vision to doubled revenue momentum
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md lg:text-right leading-relaxed">
              We don&rsquo;t push canned outreach. We believe in the product you built, identify its
              strongest buyer fit, and build a focused engine aimed at 2× revenue growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRODUCT_TO_REVENUE_STEPS.map((step) => (
              <div
                key={step.index}
                className="p-6 bg-[#f6f8fb] border border-slate-200 rounded-lg flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="font-mono text-xs font-medium text-brand-teal tabular-nums">
                    {step.index}.
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-navy-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-500">
            Growth targets such as 2× revenue represent the shared operating goal we architect
            toward after reviewing product readiness, baseline conversion, and market demand—not a
            fixed guarantee.
          </p>
        </div>

        {/* COMPARISON MATRIX: Revenue Engine Technology vs 2 Common Alternatives */}
        <div className="pt-16 border-t border-slate-200">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-brand-teal mb-2.5">How We Compare</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-navy-900 leading-[1.12]">
              One integrated partner vs. traditional alternatives
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              A practical comparison against the two paths companies usually consider: hiring a
              traditional outbound agency or stacking fixed in-house SDR, BDR, and freelancer costs.
            </p>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-lg bg-white">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-left">
                  <th className="py-4 px-5 text-xs font-medium text-slate-500 bg-[#f6f8fb] min-w-[165px]">
                    Operating Dimension
                  </th>
                  <th className="py-4 px-5 text-xs font-semibold text-slate-700 bg-[#f6f8fb] min-w-[230px]">
                    Traditional Lead-Gen Agency
                  </th>
                  <th className="py-4 px-5 text-xs font-semibold text-slate-700 bg-[#f6f8fb] min-w-[230px]">
                    In-House Hiring &amp; Freelancers
                  </th>
                  <th className="py-4 px-5 text-xs font-semibold text-white bg-navy-900 min-w-[270px]">
                    RET <span className="font-normal text-slate-400">· Revenue Engine Tech</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension} className="align-top">
                    <td className="py-4 px-5 font-medium text-navy-900">
                      {row.dimension}
                    </td>
                    <td className="py-4 px-5 text-slate-600 leading-relaxed text-[13px]">
                      {row.traditionalAgency}
                    </td>
                    <td className="py-4 px-5 text-slate-600 leading-relaxed text-[13px]">
                      {row.fragmentedFreelancers}
                    </td>
                    <td className="py-4 px-5 bg-teal-50/40 text-navy-900 font-medium leading-relaxed text-[13px]">
                      {row.revenueEngine}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LifecycleSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = LIFECYCLE_STEPS[selectedIndex];

  return (
    <section id="lifecycle" className="py-20 lg:py-24 bg-white border-b border-slate-200 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-brand-teal mb-2.5">
            02. End-to-End GTM Lifecycle
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-navy-900 leading-[1.12]">
            Eight disciplined stages from market discovery to revenue optimisation
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Engage the complete commercial journey or select focused workstreams based on your
            stage, goals, and internal capacity.
          </p>
        </div>

        {/* 8-stage interactive index strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 mb-8">
          {LIFECYCLE_STEPS.map((step, idx) => {
            const isActive = idx === selectedIndex;
            return (
              <button
                key={step.index}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`text-left px-3.5 py-3 rounded-md border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-navy-900 border-navy-900 text-white'
                    : 'bg-[#f6f8fb] border-slate-200 text-slate-800 hover:border-slate-400'
                }`}
              >
                <div
                  className={`font-mono text-[11px] tabular-nums ${
                    isActive ? 'text-brand-teal-light' : 'text-slate-400'
                  }`}
                >
                  {step.index}
                </div>
                <div className="mt-0.5 font-display text-sm font-semibold truncate">
                  {step.name}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected stage detail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-6 sm:p-8 bg-[#f6f8fb] border border-slate-200 rounded-lg">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <span className="font-mono text-xs text-brand-teal tabular-nums">
                Stage {current.index} of 08
              </span>
              <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-navy-900">
                {current.name}
              </h3>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">{current.summary}</p>
            </div>
            <div className="pt-4 border-t border-slate-200">
              <div className="text-xs font-medium text-slate-500 mb-1">Primary stage output</div>
              <div className="text-sm font-medium text-navy-900">{current.output}</div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="text-xs font-medium text-slate-500 mb-3">Key activities</div>
            <ul className="divide-y divide-slate-200 border-y border-slate-200 bg-white px-5 rounded-md">
              {current.activities.map((item) => (
                <li key={item} className="py-4 flex items-baseline gap-3 text-sm text-slate-800">
                  <span className="font-mono text-xs text-brand-teal shrink-0">–</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

interface PlatformRoadmapSectionProps {
  onOpenWorkspace: (tab: 'accounts' | 'pipeline' | 'sequences' | 'scorecard' | 'roadmap') => void;
}

export function PlatformRoadmapSection({ onOpenWorkspace }: PlatformRoadmapSectionProps) {
  return (
    <section className="py-20 lg:py-24 bg-navy-900 text-slate-100">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-brand-teal-light mb-2.5">
              04. SaaS &amp; Platform Enablement
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-[1.12]">
              Service-led intelligence, productised carefully
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              Our product strategy identifies repeated customer problems through live service
              delivery, validates willingness to pay, and builds focused software. Concepts below
              represent proposed roadmap modules alongside our working interactive workspace.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenWorkspace('accounts')}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-navy-950 bg-brand-teal-light hover:bg-teal-300 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
          >
            Open Live Workspace
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Platform Concepts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-navy-700 border border-navy-700 rounded-lg overflow-hidden">
          {PLATFORM_CONCEPTS.map((concept) => (
            <button
              key={concept.id}
              type="button"
              onClick={() => onOpenWorkspace(concept.workspaceTab || 'accounts')}
              className="text-left p-6 bg-navy-900 hover:bg-navy-800 transition-colors flex flex-col justify-between gap-6 group cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs text-brand-teal-light tabular-nums">
                    Concept {concept.index}
                  </span>
                  <span className="text-[11px] text-slate-400">{concept.status}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-white group-hover:text-brand-teal-light transition-colors">
                  {concept.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {concept.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-teal-light">
                Explore module
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </button>
          ))}
        </div>

        {/* Technology Ecosystem + Principles */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-10 border-t border-navy-700">
          <div className="lg:col-span-6">
            <h3 className="font-display text-lg font-semibold text-white mb-4">
              Example technology ecosystem
            </h3>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
              {TECH_ECOSYSTEM.map((group) => (
                <div key={group.category} className="pb-4 border-b border-navy-700">
                  <dt className="text-xs font-medium text-brand-teal-light mb-1">
                    {group.category}
                  </dt>
                  <dd className="text-sm text-slate-300 leading-relaxed">{group.tools}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6">
            <h3 className="font-display text-lg font-semibold text-white mb-4">
              Product delivery principles
            </h3>
            <ul className="space-y-3">
              {PRODUCT_PRINCIPLES.map((principle) => (
                <li key={principle} className="flex items-baseline gap-3 text-sm text-slate-300 leading-relaxed">
                  <span className="font-mono text-xs text-brand-teal-light shrink-0">–</span>
                  <span>{principle}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

interface MarketsAndEngagementsProps {
  onSelectEngagement: (name: string) => void;
}

export function MarketsAndEngagementsSection({
  onSelectEngagement,
}: MarketsAndEngagementsProps) {
  const [regionId, setRegionId] = useState(MARKET_REGIONS[0].id);
  const activeRegion = MARKET_REGIONS.find((r) => r.id === regionId) || MARKET_REGIONS[0];

  return (
    <section id="markets" className="py-20 lg:py-24 bg-[#f6f8fb] border-b border-slate-200 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-6 space-y-20">
        {/* Markets */}
        <div>
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium text-brand-teal mb-2.5">
              05. Markets &amp; Engagements
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-navy-900 leading-[1.12]">
              Full global market coverage across every major B2B region
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-6 bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-1.5 pb-6 border-b border-slate-200">
                  {MARKET_REGIONS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setRegionId(m.id)}
                      className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        m.id === activeRegion.id
                          ? 'bg-navy-900 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {m.region}
                    </button>
                  ))}
                </div>

                <h3 className="mt-6 font-display text-2xl font-semibold text-navy-900">
                  {activeRegion.region}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500">{activeRegion.segments}</p>
                <p className="mt-4 text-base text-slate-600 leading-relaxed">{activeRegion.motion}</p>
              </div>

              <dl className="pt-5 border-t border-slate-200 space-y-2.5 text-sm">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-slate-500">Compliance posture</dt>
                  <dd className="text-navy-900 font-medium sm:text-right">{activeRegion.compliance}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-slate-500">Operating context</dt>
                  <dd className="text-slate-700 sm:text-right max-w-md">{activeRegion.focusNote}</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] lg:aspect-auto lg:h-full w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                <ResilientImage
                  src={EXECUTIVE_ROOM_IMAGE}
                  alt="Quiet enterprise strategy room prepared for executive commercial planning"
                  className="w-full h-full object-cover"
                  fallbackLabel="Global Enterprise Markets"
                />
              </div>
            </div>
          </div>
          {/* Target Market Sectors We Build Revenue For */}
          <div className="mt-14 pt-12 border-t border-slate-200">
            <div className="max-w-2xl mb-8">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-navy-900">
                Target markets &amp; industries we serve
              </h3>
              <p className="mt-2 text-base text-slate-600">
                Where our product-first discovery, targeted outreach, and enterprise deal support
                create the strongest revenue impact globally.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {TARGET_SECTORS.map((item) => (
                <div
                  key={item.sector}
                  className="p-6 bg-white border border-slate-200 rounded-lg flex flex-col justify-between gap-3"
                >
                  <div>
                    <h4 className="font-display text-lg font-semibold text-navy-900">
                      {item.sector}
                    </h4>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.focus}</p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 text-xs text-slate-500">
                    Key buyers:{' '}
                    <span className="font-medium text-navy-900">{item.buyers}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Engagement Formats */}
        <div>
          <div className="max-w-2xl mb-8">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-navy-900">
              Engagement formats
            </h3>
            <p className="mt-2 text-base text-slate-600">
              Clear deliverables, named owners, and agreed acceptance criteria before work begins.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {ENGAGEMENT_FORMATS.map((fmt) => (
              <div
                key={fmt.id}
                className="flex flex-col justify-between p-6 bg-white border border-slate-200 rounded-lg"
              >
                <div>
                  <p className="text-xs font-medium text-brand-teal mb-2">{fmt.structure}</p>
                  <h4 className="font-display text-xl font-semibold text-navy-900">{fmt.name}</h4>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{fmt.summary}</p>
                  <ul className="mt-5 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-700">
                    {fmt.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-brand-teal shrink-0 mt-0.5" strokeWidth={2} />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectEngagement(fmt.name)}
                  className="mt-6 w-full py-2 px-3 text-xs font-medium text-navy-900 bg-slate-100 hover:bg-navy-900 hover:text-white rounded-md transition-colors cursor-pointer"
                >
                  Discuss {fmt.name}
                </button>
              </div>
            ))}
          </div>

          {/* Transparent Progress Measurement Bar */}
          <div className="mt-10 p-6 sm:p-7 bg-white border border-slate-200 rounded-lg">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-100">
              <h4 className="font-display text-lg font-semibold text-navy-900">
                How we measure progress
              </h4>
              <p className="text-xs text-slate-500 max-w-md lg:text-right">
                Targets and KPIs are agreed after reviewing the client&rsquo;s baseline, scope, and
                available data. We do not guarantee a fixed number of leads, meetings, or revenue.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-700">
              {PROGRESS_METRICS.map((metric, idx) => (
                <span key={metric} className="inline-flex items-center gap-4">
                  <span>{metric}</span>
                  {idx < PROGRESS_METRICS.length - 1 && (
                    <span className="text-slate-300" aria-hidden="true">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrustAndGovernanceSection() {
  return (
    <section id="security" className="py-20 lg:py-24 bg-white border-b border-slate-200 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-6 space-y-16">
        {/* Dedicated Client Information Security & Confidentiality */}
        <div>
          <div className="max-w-2xl mb-10">
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-teal mb-2.5">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span>Client Information Security &amp; Confidentiality</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-navy-900 leading-[1.12]">
              High-level protection for your product data, pipeline, and buyer records
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Your customer lists, commercial strategy, and product vision are treated as strictly
              confidential assets. Below are the concrete operational safeguards applied to every
              client engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SECURITY_PILLARS.map((item, idx) => (
              <div
                key={item.title}
                className="p-6 bg-[#f6f8fb] border border-slate-200 rounded-lg flex flex-col gap-2"
              >
                <div className="font-mono text-xs text-brand-teal tabular-nums">
                  {String(idx + 1).padStart(2, '0')}.
                </div>
                <h3 className="font-display text-lg font-semibold text-navy-900">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-slate-500">
            Security terms, data residency, and access boundaries are documented in your mutual NDA
            and statement of work before onboarding begins. Formal third-party security
            certifications are verified individually upon client procurement review rather than
            implied.
          </p>
        </div>

        <div className="pt-16 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Delivery Playbooks & Governance */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-brand-teal mb-2.5">
              Governance &amp; Quality Standards
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-navy-900 leading-[1.12]">
              Disciplined execution with built-in risk controls
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-[58ch]">
              Trust is earned through transparent process—not inflated promises. Every engagement
              follows documented delivery workflows, client-approved claims, and strict data
              handling boundaries.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {DELIVERY_PLAYBOOKS.map((pb) => (
                <div key={pb.id} className="p-5 bg-[#f6f8fb] border border-slate-200 rounded-lg">
                  <div className="text-xs font-medium text-slate-500 mb-1">{pb.category}</div>
                  <h3 className="font-display text-lg font-semibold text-navy-900">{pb.title}</h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{pb.summary}</p>
                  <p className="mt-3 pt-3 border-t border-slate-200 text-[11px] font-mono text-slate-700 leading-relaxed">
                    {pb.flow.join(' → ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Official PDF Downloads + Checklist */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 bg-navy-900 text-slate-100 rounded-lg">
              <div className="flex items-center gap-2 text-brand-teal-light text-xs font-medium mb-2">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Public company profile</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-white">
                Download our official company portfolio
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Share the complete service portfolio, lifecycle overview, market focus, and
                engagement formats with your leadership or procurement team.
              </p>

              <div className="mt-5">
                <a
                  href={PORTFOLIO_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 px-4 py-3 bg-navy-800 hover:bg-navy-700 border border-navy-700 rounded-md transition-colors text-sm font-medium text-white"
                >
                  <span>Company Portfolio PDF (7 pages)</span>
                  <FileDown className="w-4 h-4 text-brand-teal-light shrink-0" />
                </a>
              </div>
            </div>

            <div className="p-6 bg-[#f6f8fb] border border-slate-200 rounded-lg">
              <h3 className="font-display text-base font-semibold text-navy-900 mb-3">
                Quality &amp; data risk controls
              </h3>
              <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
                {QUALITY_CONTROLS.map((ctrl) => (
                  <li key={ctrl} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-brand-teal shrink-0 mt-0.5" strokeWidth={2} />
                    <span>{ctrl}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 pt-4 border-t border-slate-200">
                <div className="text-xs font-semibold text-navy-900 mb-1.5">
                  Client onboarding essentials
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {ONBOARDING_CHECKLIST.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
