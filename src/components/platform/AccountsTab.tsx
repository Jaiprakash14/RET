import { useState, useMemo, FormEvent } from 'react';
import { Plus, Search, Trash2 } from 'lucide-react';
import type { TargetAccount } from '../../data/gtmData';

interface AccountsTabProps {
  accounts: TargetAccount[];
  onAddAccount: (account: Omit<TargetAccount, 'id'>) => void;
  onUpdateAccount: (id: string, patch: Partial<TargetAccount>) => void;
  onDeleteAccount: (id: string) => void;
}

const REGIONS: Array<'All' | TargetAccount['region']> = [
  'All',
  'North America',
  'Europe & UK',
  'Middle East & Africa',
  'Asia-Pacific',
  'India',
  'Latin America',
];

const STAGES: TargetAccount['stage'][] = [
  '01 Target',
  '02 Research',
  '03 Engage',
  '04 Discover',
  '05 Propose',
  '06 Close & Onboard',
  '07 Deliver & Expand',
];

export function AccountsTab({
  accounts,
  onAddAccount,
  onUpdateAccount,
  onDeleteAccount,
}: AccountsTabProps) {
  const [regionFilter, setRegionFilter] = useState<'All' | TargetAccount['region']>('All');
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);

  const [company, setCompany] = useState('');
  const [region, setRegion] = useState<TargetAccount['region']>('North America');
  const [segment, setSegment] = useState<TargetAccount['segment']>('Startup');
  const [icpFit, setIcpFit] = useState<TargetAccount['icpFit']>('High');
  const [contactRole, setContactRole] = useState('');
  const [trigger, setTrigger] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return accounts.filter((a) => {
      const rOk = regionFilter === 'All' || a.region === regionFilter;
      const qOk =
        !q ||
        a.company.toLowerCase().includes(q) ||
        a.trigger.toLowerCase().includes(q) ||
        a.contactRole.toLowerCase().includes(q);
      return rOk && qOk;
    });
  }, [accounts, regionFilter, search]);

  const highFitCount = accounts.filter((a) => a.icpFit === 'High').length;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !trigger.trim()) {
      setError('Enter both company name and observed buying trigger.');
      return;
    }
    onAddAccount({
      company: company.trim(),
      region,
      segment,
      icpFit,
      contactRole: contactRole.trim() || 'Founder / Decision-Maker',
      trigger: trigger.trim(),
      stage: '01 Target',
      notes: notes.trim(),
    });
    setCompany('');
    setContactRole('');
    setTrigger('');
    setNotes('');
    setError('');
    setShowAdd(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-navy-900">
            Revenue Intelligence — Target Accounts
          </h2>
          <p className="text-sm text-slate-600 mt-0.5 tabular-nums">
            {accounts.length} researched accounts · {highFitCount} high ICP fit · 7-stage Sales Operating System
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAdd((p) => !p)}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-navy-900 hover:bg-navy-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Add Account
        </button>
      </div>

      {/* Add Account Form */}
      {showAdd && (
        <form onSubmit={handleSubmit} className="p-5 bg-white border border-slate-300 rounded-lg space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-navy-900">New researched account</h3>
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="text-xs font-medium text-slate-500 hover:text-navy-900 cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="lg:col-span-2">
              <label htmlFor="acc-company" className="block text-xs font-medium text-slate-700 mb-1">
                Company name
              </label>
              <input
                id="acc-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Acme Cloud Systems"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:border-brand-teal focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="acc-region" className="block text-xs font-medium text-slate-700 mb-1">
                Region
              </label>
              <select
                id="acc-region"
                value={region}
                onChange={(e) => setRegion(e.target.value as TargetAccount['region'])}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:border-brand-teal focus:outline-none"
              >
                <option>North America</option>
                <option>Europe &amp; UK</option>
                <option>Middle East &amp; Africa</option>
                <option>Asia-Pacific</option>
                <option>India</option>
                <option>Latin America</option>
              </select>
            </div>
            <div>
              <label htmlFor="acc-fit" className="block text-xs font-medium text-slate-700 mb-1">
                ICP fit
              </label>
              <select
                id="acc-fit"
                value={icpFit}
                onChange={(e) => setIcpFit(e.target.value as TargetAccount['icpFit'])}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:border-brand-teal focus:outline-none"
              >
                <option>High</option>
                <option>Medium</option>
                <option>Review</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="acc-segment" className="block text-xs font-medium text-slate-700 mb-1">
                Segment
              </label>
              <select
                id="acc-segment"
                value={segment}
                onChange={(e) => setSegment(e.target.value as TargetAccount['segment'])}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:border-brand-teal focus:outline-none"
              >
                <option>Startup</option>
                <option>Mid-Market</option>
                <option>Enterprise</option>
              </select>
            </div>
            <div>
              <label htmlFor="acc-role" className="block text-xs font-medium text-slate-700 mb-1">
                Primary buyer role
              </label>
              <input
                id="acc-role"
                type="text"
                value={contactRole}
                onChange={(e) => setContactRole(e.target.value)}
                placeholder="VP Sales / Founder"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:border-brand-teal focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="acc-trigger" className="block text-xs font-medium text-slate-700 mb-1">
                Research context / trigger
              </label>
              <input
                id="acc-trigger"
                type="text"
                value={trigger}
                onChange={(e) => setTrigger(e.target.value)}
                placeholder="Launching UK sales team"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:border-brand-teal focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="acc-notes" className="block text-xs font-medium text-slate-700 mb-1">
              Research notes / compliance check
            </label>
            <input
              id="acc-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Document approved source, use case, and next step."
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:border-brand-teal focus:outline-none"
            />
          </div>

          {error && (
            <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">
              {error}
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-brand-teal hover:bg-teal-800 rounded-md transition-colors cursor-pointer"
            >
              Save Account
            </button>
          </div>
        </form>
      )}

      {/* Region filters & search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {REGIONS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegionFilter(r)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                regionFilter === r
                  ? 'bg-navy-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-64 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search accounts or triggers..."
            className="w-full pl-9 pr-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:border-brand-teal focus:outline-none"
          />
        </div>
      </div>

      {/* Accounts Table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-sm text-slate-600">No target accounts match your current filter.</p>
            <button
              type="button"
              onClick={() => {
                setRegionFilter('All');
                setSearch('');
              }}
              className="mt-2 text-sm font-medium text-brand-teal hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-left text-xs text-slate-500">
                  <th className="py-3 px-4 font-medium">Account &amp; Context</th>
                  <th className="py-3 px-4 font-medium">Market</th>
                  <th className="py-3 px-4 font-medium">ICP Fit</th>
                  <th className="py-3 px-4 font-medium">Sales Stage</th>
                  <th className="py-3 px-4 font-medium text-right">Remove</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filtered.map((acc) => (
                  <tr key={acc.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4 min-w-[260px]">
                      <div className="font-semibold text-navy-900">{acc.company}</div>
                      <div className="text-xs text-slate-600 mt-0.5">
                        {acc.contactRole} <span aria-hidden="true">·</span> {acc.trigger}
                      </div>
                      {acc.notes && (
                        <div className="text-[11px] text-slate-500 mt-1">{acc.notes}</div>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-700 whitespace-nowrap">
                      <div>{acc.region}</div>
                      <div className="text-slate-500">{acc.segment}</div>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <select
                        aria-label={`ICP fit for ${acc.company}`}
                        value={acc.icpFit}
                        onChange={(e) =>
                          onUpdateAccount(acc.id, {
                            icpFit: e.target.value as TargetAccount['icpFit'],
                          })
                        }
                        className={`text-xs font-medium px-2 py-1 rounded border bg-white focus:outline-none ${
                          acc.icpFit === 'High'
                            ? 'border-teal-300 text-teal-800'
                            : acc.icpFit === 'Medium'
                              ? 'border-amber-300 text-amber-800'
                              : 'border-slate-300 text-slate-600'
                        }`}
                      >
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Review">Review</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <select
                        aria-label={`Sales stage for ${acc.company}`}
                        value={acc.stage}
                        onChange={(e) =>
                          onUpdateAccount(acc.id, {
                            stage: e.target.value as TargetAccount['stage'],
                          })
                        }
                        className="text-xs font-medium px-2.5 py-1 rounded border border-slate-300 bg-white text-navy-900 focus:border-brand-teal focus:outline-none"
                      >
                        {STAGES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onDeleteAccount(acc.id)}
                        className="p-1.5 text-slate-400 hover:text-red-700 transition-colors cursor-pointer"
                        aria-label={`Delete ${acc.company}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="text-xs text-slate-500">
        Initial records above are illustrative templates. Replace them with real researched accounts before launching campaigns.
      </p>
    </div>
  );
}
