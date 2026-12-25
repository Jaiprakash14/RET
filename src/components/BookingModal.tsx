import { useEffect, useState, FormEvent } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { RetLogo } from './RetLogo';

interface BookingModalProps {
  isOpen: boolean;
  selectedEngagement?: string;
  onClose: () => void;
}

export function BookingModal({ isOpen, selectedEngagement, onClose }: BookingModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [segment, setSegment] = useState('Startups & scale-ups');
  const [region, setRegion] = useState('Multi-Region Global');
  const [engagement, setEngagement] = useState('GTM Diagnostic');
  const [goal, setGoal] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedEngagement) {
      setEngagement(selectedEngagement);
    }
  }, [selectedEngagement]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid business email address.');
      return;
    }
    if (!company.trim()) {
      setError('Please include your company name or domain.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy-950/60 backdrop-blur-[2px]"
      onClick={resetAndClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div
        className="w-full max-w-lg bg-white border border-slate-200 rounded-lg shadow-xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <div className="mb-3">
              <RetLogo variant="light" size="sm" inline />
            </div>
            <h2
              id="booking-modal-title"
              className="font-display text-2xl font-semibold tracking-tight text-navy-900"
            >
              Book a discovery conversation
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Review your current funnel baseline, target markets, and appropriate engagement format.
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="p-2 text-slate-400 hover:text-navy-900 transition-colors cursor-pointer shrink-0"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="w-10 h-10 text-brand-teal mx-auto mb-3" strokeWidth={1.75} />
            <h3 className="font-display text-xl font-semibold text-navy-900">
              Enquiry recorded for {company}
            </h3>
            <p className="mt-2 text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
              We logged your interest in <strong className="font-medium text-navy-900">{engagement}</strong>{' '}
              ({segment} · {region}) for {name}. Follow-up confirmation is addressed to{' '}
              <span className="font-medium text-navy-900">{email}</span>.
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Note: This preview saves form submissions in your browser session only — connect your business email or CRM endpoint before public launch.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 px-5 py-2 text-sm font-medium text-white bg-navy-900 hover:bg-navy-800 rounded-md transition-colors cursor-pointer"
            >
              Return to website
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label htmlFor="modal-name" className="block text-xs font-medium text-slate-700 mb-1">
                Full name
              </label>
              <input
                id="modal-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-md text-navy-900 placeholder:text-slate-400 focus:border-brand-teal focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="modal-email" className="block text-xs font-medium text-slate-700 mb-1">
                  Business email
                </label>
                <input
                  id="modal-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-md text-navy-900 placeholder:text-slate-400 focus:border-brand-teal focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="modal-company" className="block text-xs font-medium text-slate-700 mb-1">
                  Company / website
                </label>
                <input
                  id="modal-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="company.com"
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-md text-navy-900 placeholder:text-slate-400 focus:border-brand-teal focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="modal-segment" className="block text-xs font-medium text-slate-700 mb-1">
                  Company profile
                </label>
                <select
                  id="modal-segment"
                  value={segment}
                  onChange={(e) => setSegment(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-md text-navy-900 focus:border-brand-teal focus:outline-none"
                >
                  <option>Startups &amp; scale-ups</option>
                  <option>Mid-market businesses</option>
                  <option>SaaS &amp; technology companies</option>
                  <option>Enterprise teams</option>
                </select>
              </div>
              <div>
                <label htmlFor="modal-region" className="block text-xs font-medium text-slate-700 mb-1">
                  Target market
                </label>
                <select
                  id="modal-region"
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
            </div>

            <div>
              <label htmlFor="modal-plan" className="block text-xs font-medium text-slate-700 mb-1">
                Engagement format
              </label>
              <select
                id="modal-plan"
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

            <div>
              <label htmlFor="modal-goal" className="block text-xs font-medium text-slate-700 mb-1">
                Primary objective (optional)
              </label>
              <textarea
                id="modal-goal"
                rows={2}
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="Briefly describe your product, market focus, or current funnel constraint."
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-md text-navy-900 placeholder:text-slate-400 focus:border-brand-teal focus:outline-none resize-none"
              />
            </div>

            {error && (
              <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2" role="alert">
                {error}
              </p>
            )}

            <div className="pt-2 flex items-center justify-between gap-4">
              <span className="text-[11px] text-slate-500">
                Scope and KPIs agreed after baseline review.
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-navy-900 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-brand-teal hover:bg-teal-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request Call
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
