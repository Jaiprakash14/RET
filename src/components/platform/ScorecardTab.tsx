import type { ScorecardRow } from '../../data/gtmData';
import { WEEKLY_RHYTHM, SAAS_VALIDATION_STEPS } from '../../data/gtmData';

interface ScorecardTabProps {
  scorecard: ScorecardRow[];
  onUpdateRow: (id: string, patch: Partial<ScorecardRow>) => void;
}

export function ScorecardTab({ scorecard, onUpdateRow }: ScorecardTabProps) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-2xl font-semibold tracking-tight text-navy-900">
          Weekly operating scorecard
        </h2>
        <p className="text-sm text-slate-600 mt-0.5">
          Review leading and lagging indicators every Friday. Set numeric targets after the first
          two weeks of baseline activity.
        </p>
      </div>

      {/* Interactive Weekly Scorecard Table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-left text-xs text-slate-500">
                <th className="py-3 px-4 font-medium min-w-[110px]">Area</th>
                <th className="py-3 px-4 font-medium min-w-[200px]">Measure &amp; Question</th>
                <th className="py-3 px-4 font-medium min-w-[260px]">Weekly Note / Observation</th>
                <th className="py-3 px-4 font-medium min-w-[140px]">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {scorecard.map((row) => (
                <tr key={row.id}>
                  <td className="py-4 px-4 font-display font-semibold text-navy-900 align-top">
                    {row.area}
                  </td>
                  <td className="py-4 px-4 align-top">
                    <div className="font-medium text-slate-900">{row.measure}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{row.reviewQuestion}</div>
                  </td>
                  <td className="py-4 px-4 align-top">
                    <textarea
                      rows={2}
                      aria-label={`Weekly note for ${row.area}`}
                      value={row.currentNote}
                      onChange={(e) => onUpdateRow(row.id, { currentNote: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-brand-teal focus:outline-none resize-none"
                    />
                  </td>
                  <td className="py-4 px-4 align-top">
                    <select
                      aria-label={`Status for ${row.area}`}
                      value={row.status}
                      onChange={(e) =>
                        onUpdateRow(row.id, {
                          status: e.target.value as ScorecardRow['status'],
                        })
                      }
                      className={`w-full text-xs font-medium px-2.5 py-1.5 rounded-md border bg-white focus:outline-none ${
                        row.status === 'On Track'
                          ? 'border-teal-300 text-teal-800'
                          : row.status === 'Needs Focus'
                            ? 'border-amber-300 text-amber-800'
                            : 'border-slate-300 text-slate-600'
                      }`}
                    >
                      <option value="Baseline">Baseline</option>
                      <option value="On Track">On Track</option>
                      <option value="Needs Focus">Needs Focus</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Operating Rule */}
      <div className="p-6 bg-navy-900 text-white rounded-lg">
        <div className="text-xs font-medium text-brand-teal-light mb-1.5">The operating rule</div>
        <p className="font-display text-lg sm:text-xl font-semibold leading-snug">
          Sell a focused outcome. Deliver it well. Learn from the customer. Systemise what repeats.
          Build software only when the problem is validated.
        </p>
      </div>

      {/* Weekly Rhythm + SaaS Validation Sequence */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-lg p-6">
          <h3 className="font-display text-lg font-semibold text-navy-900 mb-4">
            Weekly founder rhythm
          </h3>
          <dl className="divide-y divide-slate-100">
            {WEEKLY_RHYTHM.map((item) => (
              <div key={item.day} className="py-3.5 first:pt-0 last:pb-0">
                <dt className="text-xs font-semibold text-brand-teal">{item.day}</dt>
                <dd className="mt-1 text-sm text-slate-700 leading-relaxed">{item.focus}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-6">
          <h3 className="font-display text-lg font-semibold text-navy-900 mb-4">
            SaaS validation sequence
          </h3>
          <ul className="divide-y divide-slate-100">
            {SAAS_VALIDATION_STEPS.map((item) => (
              <li key={item.step} className="py-2.5 first:pt-0 last:pb-0 text-xs leading-relaxed">
                <strong className="font-semibold text-navy-900">{item.step}:</strong>{' '}
                <span className="text-slate-600">{item.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
