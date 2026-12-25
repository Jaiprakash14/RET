import { useState } from 'react';
import { Plus, Trash2, Copy, Check } from 'lucide-react';
import type { SequenceStep } from '../../data/gtmData';

interface SequenceTabProps {
  sequence: SequenceStep[];
  onUpdateStep: (id: string, patch: Partial<SequenceStep>) => void;
  onAddStep: () => void;
  onDeleteStep: (id: string) => void;
}

const SAMPLE_PROSPECTS = [
  {
    id: 'p1',
    firstName: 'Jordan',
    company: 'Sample SaaS North America',
    role: 'Founder',
    signal: 'replacing fixed SDR payroll',
  },
  {
    id: 'p2',
    firstName: 'Nadia',
    company: 'Sample FinTech MEA',
    role: 'Head of Commercial',
    signal: 'global market expansion',
  },
  {
    id: 'p3',
    firstName: 'Oliver',
    company: 'Sample Cloud Europe',
    role: 'Managing Director',
    signal: 'new AI practice launch',
  },
];

function interpolate(text: string, sample: (typeof SAMPLE_PROSPECTS)[number]): string {
  return text
    .replaceAll('{{firstName}}', sample.firstName)
    .replaceAll('{{company}}', sample.company)
    .replaceAll('{{role}}', sample.role)
    .replaceAll('{{signal}}', sample.signal);
}

export function SequenceTab({
  sequence,
  onUpdateStep,
  onAddStep,
  onDeleteStep,
}: SequenceTabProps) {
  const [selectedStepId, setSelectedStepId] = useState<string>(sequence[0]?.id || '');
  const [sampleId, setSampleId] = useState<string>(SAMPLE_PROSPECTS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeStep = sequence.find((s) => s.id === selectedStepId) || sequence[0] || null;
  const sample = SAMPLE_PROSPECTS.find((p) => p.id === sampleId) || SAMPLE_PROSPECTS[0];

  const handleCopyPreview = () => {
    if (!activeStep) return;
    const text = activeStep.subject
      ? `Subject: ${interpolate(activeStep.subject, sample)}\n\n${interpolate(activeStep.body, sample)}`
      : interpolate(activeStep.body, sample);
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(activeStep.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleCreateStep = () => {
    const prevIds = new Set(sequence.map((s) => s.id));
    onAddStep();
    // Newly created step uses timestamp ID; select it on next frame via parent or effect
    setTimeout(() => {
      const added = document.querySelectorAll<HTMLButtonElement>('[data-step-btn]');
      const last = added[added.length - 1];
      if (last && !prevIds.has(last.dataset.stepBtn || '')) {
        last.click();
      }
    }, 0);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-950">
            Outbound sequence studio
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Draft multi-channel touches with merge variables: <span className="font-mono text-xs text-slate-800">{'{{firstName}}'}</span>{' '}
            <span className="font-mono text-xs text-slate-800">{'{{company}}'}</span>{' '}
            <span className="font-mono text-xs text-slate-800">{'{{role}}'}</span>{' '}
            <span className="font-mono text-xs text-slate-800">{'{{signal}}'}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={handleCreateStep}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-navy-900 hover:bg-navy-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Add Step
        </button>
      </div>

      {/* Step selector timeline strip */}
      <div className="flex flex-wrap items-center gap-2">
        {sequence.map((step, idx) => {
          const isSelected = activeStep?.id === step.id;
          return (
            <button
              key={step.id}
              data-step-btn={step.id}
              type="button"
              onClick={() => setSelectedStepId(step.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSelected
                  ? 'bg-slate-900 border-slate-900 text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
              }`}
            >
              <span className="font-mono tabular-nums mr-1.5">D{step.day}</span>
              Step {idx + 1} · {step.channel}
            </button>
          );
        })}
      </div>

      {!activeStep ? (
        <div className="p-12 bg-white border border-slate-200 rounded-lg text-center">
          <p className="text-sm text-slate-600">No sequence steps yet. Add your first touchpoint.</p>
          <button
            type="button"
            onClick={onAddStep}
            className="mt-3 px-4 py-2 text-sm font-medium text-white bg-navy-900 rounded-md cursor-pointer"
          >
            Add First Step
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Editor pane */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-100">
              <h3 className="text-sm font-semibold text-slate-950">Edit template</h3>
              {sequence.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    const remaining = sequence.filter((s) => s.id !== activeStep.id);
                    onDeleteStep(activeStep.id);
                    setSelectedStepId(remaining[0]?.id || '');
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-red-700 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete step
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="seq-day" className="block text-xs font-medium text-slate-700 mb-1">
                  Send day offset
                </label>
                <input
                  id="seq-day"
                  type="number"
                  min={1}
                  max={90}
                  value={activeStep.day}
                  onChange={(e) => onUpdateStep(activeStep.id, { day: Math.max(1, Number(e.target.value) || 1) })}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-md focus:border-brand-teal focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="seq-channel" className="block text-xs font-medium text-slate-700 mb-1">
                  Channel
                </label>
                <select
                  id="seq-channel"
                  value={activeStep.channel}
                  onChange={(e) =>
                    onUpdateStep(activeStep.id, { channel: e.target.value as SequenceStep['channel'] })
                  }
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:border-brand-teal focus:outline-none"
                >
                  <option>Email</option>
                  <option>LinkedIn</option>
                  <option>Discovery Note</option>
                </select>
              </div>
            </div>

            {activeStep.channel === 'Email' && (
              <div>
                <label htmlFor="seq-subject" className="block text-xs font-medium text-slate-700 mb-1">
                  Subject line
                </label>
                <input
                  id="seq-subject"
                  type="text"
                  value={activeStep.subject || ''}
                  onChange={(e) => onUpdateStep(activeStep.id, { subject: e.target.value })}
                  placeholder="{{signal}} at {{company}}"
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md focus:border-brand-teal focus:outline-none"
                />
              </div>
            )}

            <div>
              <label htmlFor="seq-body" className="block text-xs font-medium text-slate-700 mb-1">
                Message body / action note
              </label>
              <textarea
                id="seq-body"
                rows={9}
                value={activeStep.body}
                onChange={(e) => onUpdateStep(activeStep.id, { body: e.target.value })}
                className="w-full px-3 py-2.5 text-sm font-mono leading-relaxed bg-white border border-slate-300 rounded-md focus:border-brand-teal focus:outline-none resize-none"
              />
            </div>
          </div>

          {/* Live interpolated preview pane */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <h3 className="text-sm font-semibold text-slate-950">Live prospect preview</h3>
                <select
                  aria-label="Choose sample prospect"
                  value={sampleId}
                  onChange={(e) => setSampleId(e.target.value)}
                  className="text-xs px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-slate-800 focus:border-brand-teal focus:outline-none"
                >
                  {SAMPLE_PROSPECTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.firstName} · {p.company}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-md space-y-3">
                <div className="text-xs text-slate-500">
                  <strong className="text-slate-700 font-medium">To:</strong> {sample.firstName} ({sample.role},{' '}
                  {sample.company}) <span aria-hidden="true">·</span> Trigger: {sample.signal}
                </div>
                {activeStep.channel === 'Email' && (
                  <div className="pt-2 border-t border-slate-200 text-sm font-medium text-slate-950">
                    {interpolate(activeStep.subject || '(No subject)', sample)}
                  </div>
                )}
                <div className="pt-2 border-t border-slate-200 text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
                  {interpolate(activeStep.body, sample)}
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {interpolate(activeStep.body, sample).trim().split(/\s+/).filter(Boolean).length} words rendered
              </span>
              <button
                type="button"
                onClick={handleCopyPreview}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
              >
                {copiedId === activeStep.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy preview
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
