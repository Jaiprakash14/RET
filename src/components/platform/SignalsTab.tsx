import { useState, useMemo, FormEvent } from 'react';
import { Plus, Trash2, Search } from 'lucide-react';
import type { BuyingSignal } from '../../data/gtmData';

interface SignalsTabProps {
  signals: BuyingSignal[];
  onToggleSignal: (id: string) => void;
  onAddSignal: (signal: Omit<BuyingSignal, 'id'>) => void;
  onDeleteSignal: (id: string) => void;
}

const CATEGORIES: Array<'All' | BuyingSignal['category']> = [
  'All',
  'Funding',
  'Hiring',
  'Leadership',
  'Tech Stack',
  'Product',
];

export function SignalsTab({
  signals,
  onToggleSignal,
  onAddSignal,
  onDeleteSignal,
}: SignalsTabProps) {
  const [categoryFilter, setCategoryFilter] = useState<'All' | BuyingSignal['category']>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const [name, setName] = useState('');
  const [category, setCategory] = useState<BuyingSignal['category']>('Hiring');
  const [priority, setPriority] = useState<BuyingSignal['priority']>('High');
  const [source, setSource] = useState('');
  const [triggerRule, setTriggerRule] = useState('');
  const [formError, setFormError] = useState('');

  const activeCount = signals.filter((s) => s.active).length;

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return signals.filter((s) => {
      const catOk = categoryFilter === 'All' || s.category === categoryFilter;
      const qOk =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.source.toLowerCase().includes(q) ||
        s.triggerRule.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [signals, categoryFilter, searchQuery]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !source.trim() || !triggerRule.trim()) {
      setFormError('Fill in signal name, data source, and trigger rule.');
      return;
    }
    onAddSignal({
      name: name.trim(),
      category,
      priority,
      source: source.trim(),
      triggerRule: triggerRule.trim(),
      active: true,
    });
    setName('');
    setSource('');
    setTriggerRule('');
    setFormError('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-950">
            Buying signal registry
          </h2>
          <p className="text-sm text-slate-600 mt-0.5 tabular-nums">
            {activeCount} active of {signals.length} configured triggers feeding outbound tables.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddForm((prev) => !prev)}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-navy-900 hover:bg-navy-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Add Signal
        </button>
      </div>

      {/* Add Signal Form */}
      {showAddForm && (
        <form
          onSubmit={handleSubmit}
          className="p-5 bg-white border border-slate-300 rounded-lg space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-950">New buying signal</h3>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              Cancel
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-1">
              <label htmlFor="sig-name" className="block text-xs font-medium text-slate-700 mb-1">
                Signal name
              </label>
              <input
                id="sig-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="SOC 2 Type II Announcement"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:border-brand-teal focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="sig-cat" className="block text-xs font-medium text-slate-700 mb-1">
                Category
              </label>
              <select
                id="sig-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as BuyingSignal['category'])}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:border-brand-teal focus:outline-none"
              >
                <option>Funding</option>
                <option>Hiring</option>
                <option>Leadership</option>
                <option>Tech Stack</option>
                <option>Product</option>
              </select>
            </div>
            <div>
              <label htmlFor="sig-prio" className="block text-xs font-medium text-slate-700 mb-1">
                Priority
              </label>
              <select
                id="sig-prio"
                value={priority}
                onChange={(e) => setPriority(e.target.value as BuyingSignal['priority'])}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:border-brand-teal focus:outline-none"
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="sig-source" className="block text-xs font-medium text-slate-700 mb-1">
                Data source
              </label>
              <input
                id="sig-source"
                type="text"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="Trust Center & Press RSS"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:border-brand-teal focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="sig-rule" className="block text-xs font-medium text-slate-700 mb-1">
                Qualification rule
              </label>
              <input
                id="sig-rule"
                type="text"
                value={triggerRule}
                onChange={(e) => setTriggerRule(e.target.value)}
                placeholder="Published within last 30 days on 50+ FTE accounts"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:border-brand-teal focus:outline-none"
              />
            </div>
          </div>

          {formError && (
            <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">
              {formError}
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
            >
              Save Signal
            </button>
          </div>
        </form>
      )}

      {/* Filter & search bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-64 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter signals..."
            className="w-full pl-9 pr-3 py-1.5 text-sm bg-white border border-slate-300 rounded-md focus:border-brand-teal focus:outline-none"
          />
        </div>
      </div>

      {/* Signals data table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-sm text-slate-600">No signals match your current filters.</p>
            <button
              type="button"
              onClick={() => {
                setCategoryFilter('All');
                setSearchQuery('');
              }}
              className="mt-2 text-sm font-medium text-brand-teal hover:underline cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-left text-xs text-slate-500">
                  <th className="py-3 px-4 font-medium">Signal</th>
                  <th className="py-3 px-4 font-medium">Category</th>
                  <th className="py-3 px-4 font-medium">Priority</th>
                  <th className="py-3 px-4 font-medium">Data Source</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filtered.map((sig) => (
                  <tr key={sig.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4 min-w-[220px]">
                      <div className="font-medium text-slate-950">{sig.name}</div>
                      <div className="text-xs text-slate-500 mt-0.5 max-w-md">{sig.triggerRule}</div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">{sig.category}</td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`text-xs font-medium ${
                          sig.priority === 'High'
                            ? 'text-brand-teal'
                            : sig.priority === 'Medium'
                              ? 'text-amber-700'
                              : 'text-slate-500'
                        }`}
                      >
                        {sig.priority}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 text-xs whitespace-nowrap">
                      {sig.source}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onToggleSignal(sig.id)}
                        className={`text-xs font-medium px-2.5 py-1 rounded-md border transition-colors cursor-pointer ${
                          sig.active
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                            : 'bg-slate-50 border-slate-200 text-slate-500'
                        }`}
                      >
                        {sig.active ? 'Active' : 'Paused'}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onDeleteSignal(sig.id)}
                        className="p-1.5 text-slate-400 hover:text-red-700 transition-colors cursor-pointer"
                        aria-label={`Delete ${sig.name}`}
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
    </div>
  );
}
