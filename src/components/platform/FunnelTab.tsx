import type { FunnelModel } from '../../data/gtmData';
import { REVENUE_SCENARIOS } from '../../data/gtmData';

interface FunnelTabProps {
  companyName: string;
  primaryMarket: string;
  icpSummary: string;
  firstOffer: string;
  funnel: FunnelModel;
  onUpdateMeta: (
    field: 'companyName' | 'primaryMarket' | 'icpSummary' | 'firstOffer',
    value: string,
  ) => void;
  onUpdateFunnel: (patch: Partial<FunnelModel>) => void;
}

function formatMoney(amount: number, currency: 'INR' | 'USD'): string {
  const symbol = currency === 'INR' ? '₹' : '$';
  return `${symbol}${Math.round(amount).toLocaleString(currency === 'INR' ? 'en-IN' : 'en-US')}`;
}

export function FunnelTab({
  companyName,
  primaryMarket,
  icpSummary,
  firstOffer,
  funnel,
  onUpdateMeta,
  onUpdateFunnel,
}: FunnelTabProps) {
  const retainersNeeded =
    funnel.avgRetainerValue > 0
      ? Math.ceil(funnel.monthlyRevenueTarget / funnel.avgRetainerValue)
      : 0;
  const proposalsNeeded =
    funnel.proposalToCloseRate > 0
      ? Math.ceil(retainersNeeded / (funnel.proposalToCloseRate / 100))
      : 0;
  const discoveryNeeded =
    funnel.discoveryToProposalRate > 0
      ? Math.ceil(proposalsNeeded / (funnel.discoveryToProposalRate / 100))
      : 0;
  const repliesNeeded =
    funnel.leadToDiscoveryRate > 0
      ? Math.ceil(discoveryNeeded / (funnel.leadToDiscoveryRate / 100))
      : 0;
  const accountsToReach =
    funnel.positiveReplyRate > 0
      ? Math.ceil(repliesNeeded / (funnel.positiveReplyRate / 100))
      : 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold tracking-tight text-navy-900">
          Planning scenarios &amp; funnel model
        </h2>
        <p className="text-sm text-slate-600 mt-0.5">
          Use scenarios as planning tools, not promises. Actual revenue depends on market response,
          pricing, delivery capacity, and cash collection.
        </p>
      </div>

      {/* Month-12 Illustrative Revenue Scenario Presets (from PDF 2 p.8) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {REVENUE_SCENARIOS.map((sc) => {
          const isSelected =
            funnel.currency === 'INR' && funnel.monthlyRevenueTarget === sc.monthlyRevenue;
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() =>
                onUpdateFunnel({
                  currency: 'INR',
                  monthlyRevenueTarget: sc.monthlyRevenue,
                })
              }
              className={`text-left p-5 rounded-lg border transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-navy-900 border-navy-900 text-white'
                  : 'bg-white border-slate-200 text-navy-900 hover:border-slate-400'
              }`}
            >
              <div
                className={`text-xs font-medium ${
                  isSelected ? 'text-brand-teal-light' : 'text-slate-500'
                }`}
              >
                Illustrative scenario · {sc.label}
              </div>
              <div className="mt-1 font-mono text-2xl font-semibold tabular-nums">
                ₹{sc.monthlyRevenue.toLocaleString('en-IN')}/mo
              </div>
              <p
                className={`mt-1.5 text-xs leading-relaxed ${
                  isSelected ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {sc.interpretation}
              </p>
            </button>
          );
        })}
      </div>

      {/* Profile Context */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-5 bg-white border border-slate-200 rounded-lg">
        <div>
          <label htmlFor="ws-company" className="block text-xs font-medium text-slate-500 mb-1">
            Company name
          </label>
          <input
            id="ws-company"
            type="text"
            value={companyName}
            onChange={(e) => onUpdateMeta('companyName', e.target.value)}
            className="w-full px-3 py-1.5 text-sm font-medium text-navy-900 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-brand-teal focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="ws-market" className="block text-xs font-medium text-slate-500 mb-1">
            Target geographies
          </label>
          <input
            id="ws-market"
            type="text"
            value={primaryMarket}
            onChange={(e) => onUpdateMeta('primaryMarket', e.target.value)}
            className="w-full px-3 py-1.5 text-sm text-navy-900 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-brand-teal focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="ws-icp" className="block text-xs font-medium text-slate-500 mb-1">
            Primary ICP wedge
          </label>
          <textarea
            id="ws-icp"
            rows={2}
            value={icpSummary}
            onChange={(e) => onUpdateMeta('icpSummary', e.target.value)}
            className="w-full px-3 py-1.5 text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-brand-teal focus:outline-none resize-none"
          />
        </div>
        <div>
          <label htmlFor="ws-offer" className="block text-xs font-medium text-slate-500 mb-1">
            Focused first offer
          </label>
          <textarea
            id="ws-offer"
            rows={2}
            value={firstOffer}
            onChange={(e) => onUpdateMeta('firstOffer', e.target.value)}
            className="w-full px-3 py-1.5 text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-brand-teal focus:outline-none resize-none"
          />
        </div>
      </div>

      {/* Interactive Inputs + Funnel Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-6 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-display text-lg font-semibold text-navy-900">
              Planning assumptions
            </h3>
            <div className="inline-flex p-0.5 bg-slate-100 rounded-md border border-slate-200">
              {(['INR', 'USD'] as const).map((cur) => (
                <button
                  key={cur}
                  type="button"
                  onClick={() => onUpdateFunnel({ currency: cur })}
                  className={`px-2.5 py-1 text-xs font-medium rounded cursor-pointer ${
                    funnel.currency === cur
                      ? 'bg-white text-navy-900 shadow-sm'
                      : 'text-slate-500 hover:text-navy-900'
                  }`}
                >
                  {cur}
                </button>
              ))}
            </div>
          </div>

          <SliderRow
            id="mrr-target"
            label="Target Monthly Revenue"
            display={formatMoney(funnel.monthlyRevenueTarget, funnel.currency)}
            min={funnel.currency === 'INR' ? 25000 : 1000}
            max={funnel.currency === 'INR' ? 1000000 : 25000}
            step={funnel.currency === 'INR' ? 25000 : 500}
            value={funnel.monthlyRevenueTarget}
            onChange={(val) => onUpdateFunnel({ monthlyRevenueTarget: val })}
          />
          <SliderRow
            id="avg-retainer"
            label="Avg Monthly Engagement Value"
            display={formatMoney(funnel.avgRetainerValue, funnel.currency)}
            min={funnel.currency === 'INR' ? 20000 : 500}
            max={funnel.currency === 'INR' ? 250000 : 10000}
            step={funnel.currency === 'INR' ? 5000 : 250}
            value={funnel.avgRetainerValue}
            onChange={(val) => onUpdateFunnel({ avgRetainerValue: val })}
          />
          <SliderRow
            id="reply-rate"
            label="Positive Reply Rate"
            display={`${funnel.positiveReplyRate.toFixed(1)}%`}
            min={1}
            max={12}
            step={0.5}
            value={funnel.positiveReplyRate}
            onChange={(val) => onUpdateFunnel({ positiveReplyRate: val })}
          />
          <SliderRow
            id="reply-disc"
            label="Reply → Discovery Call Rate"
            display={`${funnel.leadToDiscoveryRate}%`}
            min={10}
            max={80}
            step={5}
            value={funnel.leadToDiscoveryRate}
            onChange={(val) => onUpdateFunnel({ leadToDiscoveryRate: val })}
          />
          <SliderRow
            id="disc-prop"
            label="Discovery → Proposal Rate"
            display={`${funnel.discoveryToProposalRate}%`}
            min={10}
            max={80}
            step={5}
            value={funnel.discoveryToProposalRate}
            onChange={(val) => onUpdateFunnel({ discoveryToProposalRate: val })}
          />
          <SliderRow
            id="prop-close"
            label="Proposal → Client Won Rate"
            display={`${funnel.proposalToCloseRate}%`}
            min={10}
            max={70}
            step={5}
            value={funnel.proposalToCloseRate}
            onChange={(val) => onUpdateFunnel({ proposalToCloseRate: val })}
          />
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between gap-6">
          <div>
            <h3 className="font-display text-lg font-semibold text-navy-900 mb-4">
              Required activity breakdown (illustrative math)
            </h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs text-slate-500">
                  <th className="py-2 font-medium">Stage</th>
                  <th className="py-2 font-medium text-right">Volume Needed</th>
                  <th className="py-2 font-medium text-right">Assumed Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-3 text-slate-800">Researched Accounts Contacted</td>
                  <td className="py-3 text-right font-mono font-semibold text-navy-900 tabular-nums">
                    {accountsToReach.toLocaleString('en-US')}
                  </td>
                  <td className="py-3 text-right font-mono text-slate-500 tabular-nums">—</td>
                </tr>
                <tr>
                  <td className="py-3 text-slate-800">Positive Replies</td>
                  <td className="py-3 text-right font-mono text-navy-900 tabular-nums">
                    {repliesNeeded}
                  </td>
                  <td className="py-3 text-right font-mono text-brand-teal tabular-nums">
                    {funnel.positiveReplyRate.toFixed(1)}%
                  </td>
                </tr>
                <tr>
                  <td className="py-3 text-slate-800">Discovery Calls Held</td>
                  <td className="py-3 text-right font-mono text-navy-900 tabular-nums">
                    {discoveryNeeded}
                  </td>
                  <td className="py-3 text-right font-mono text-brand-teal tabular-nums">
                    {funnel.leadToDiscoveryRate}%
                  </td>
                </tr>
                <tr>
                  <td className="py-3 text-slate-800">Tailored Proposals Issued</td>
                  <td className="py-3 text-right font-mono text-navy-900 tabular-nums">
                    {proposalsNeeded}
                  </td>
                  <td className="py-3 text-right font-mono text-brand-teal tabular-nums">
                    {funnel.discoveryToProposalRate}%
                  </td>
                </tr>
                <tr>
                  <td className="py-3 font-semibold text-navy-900">Active Paying Clients Needed</td>
                  <td className="py-3 text-right font-mono text-lg font-semibold text-brand-teal tabular-nums">
                    {retainersNeeded}
                  </td>
                  <td className="py-3 text-right font-mono text-brand-teal tabular-nums">
                    {funnel.proposalToCloseRate}%
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="p-4 bg-[#f6f8fb] border border-slate-200 rounded-md space-y-1.5">
            <div className="text-xs font-semibold text-navy-900">Cash discipline reminders</div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Separate business and personal finances; track cash collected rather than only
              invoices; maintain a rolling 13-week cash view; set aside tax reserves; require
              deposits or milestone payments; and avoid hiring ahead of signed contracts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface SliderRowProps {
  id: string;
  label: string;
  display: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (val: number) => void;
}

function SliderRow({ id, label, display, min, max, step, value, onChange }: SliderRowProps) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-1.5">
        <label htmlFor={id} className="text-xs font-medium text-slate-700">
          {label}
        </label>
        <span className="font-mono text-xs font-semibold text-navy-900 tabular-nums">
          {display}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-700"
      />
    </div>
  );
}
