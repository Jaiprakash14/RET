import { useState } from 'react';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import {
  ENGAGEMENT_PHASES,
  OWNERSHIP_COMMITMENTS,
  CLIENT_RESPONSIBILITIES,
  BUYER_FAQS,
} from '../data/gtmData';

interface ProcessAndFAQProps {
  onOpenBooking: () => void;
}

export function EngagementProcessSection({ onOpenBooking }: ProcessAndFAQProps) {
  return (
    <section className="py-20 lg:py-24 bg-[#f6f8fb] border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-6 space-y-16">
        {/* 90-Day Engagement Process */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-brand-teal mb-2.5">
                How Engagement Works
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-navy-900 leading-[1.12]">
                A structured 90-day path with clear milestones
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                No black-box retainers. You see what is built, tested, measured, and handed over in
                each phase before expanding scope.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 text-sm font-medium text-navy-900 hover:text-brand-teal transition-colors underline underline-offset-4 decoration-slate-300 hover:decoration-brand-teal whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              Scope a diagnostic
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {ENGAGEMENT_PHASES.map((phase) => (
              <div
                key={phase.window}
                className="flex flex-col justify-between p-6 sm:p-7 bg-white border border-slate-200 rounded-lg"
              >
                <div>
                  <span className="font-mono text-xs font-medium text-brand-teal tabular-nums">
                    {phase.window}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-navy-900">
                    {phase.title}
                  </h3>
                  <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                    {phase.weDeliver.map((item) => (
                      <li key={item} className="flex items-baseline gap-2.5 leading-relaxed">
                        <span className="font-mono text-xs text-brand-teal shrink-0">–</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <div className="text-[11px] font-medium text-slate-500">Phase outcome</div>
                  <div className="mt-1 text-xs font-semibold text-navy-900 leading-snug">
                    {phase.exitMilestone}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 100% Ownership + Shared Client Responsibilities */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-navy-900 mb-5">
              Ownership &amp; transparency commitments
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {OWNERSHIP_COMMITMENTS.map((item) => (
                <div key={item.title} className="space-y-1.5">
                  <h4 className="text-sm font-semibold text-navy-900">{item.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-navy-900 text-slate-100 rounded-lg p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-white mb-4">
              What we ask from your team
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {CLIENT_RESPONSIBILITIES.map((item) => (
                <li key={item} className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs text-brand-teal-light shrink-0">–</span>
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

export function BuyerFAQSection() {
  const [openId, setOpenId] = useState<string>(BUYER_FAQS[0].id);

  return (
    <section id="faq" className="py-20 lg:py-24 bg-white border-b border-slate-200 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-brand-teal mb-2.5">Common Questions</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-navy-900 leading-[1.12]">
              Straight answers before you commit
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Key questions startups, mid-market leaders, and enterprise procurement teams ask
              around ownership, timelines, fees, and expectations.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-slate-200 border-y border-slate-200">
            {BUYER_FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="w-full py-5 flex items-start justify-between gap-6 text-left group cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <h3 className="font-display text-base sm:text-lg font-semibold text-navy-900 group-hover:text-brand-teal transition-colors">
                      {item.question}
                    </h3>
                    <span className="mt-1 text-slate-400 group-hover:text-navy-900 shrink-0">
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pb-5 pr-8 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
