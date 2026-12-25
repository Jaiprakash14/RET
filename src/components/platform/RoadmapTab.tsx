import { useState, FormEvent } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import type { RoadmapTask } from '../../data/gtmData';

interface RoadmapTabProps {
  roadmap: RoadmapTask[];
  onToggleTask: (id: string) => void;
  onAddTask: (task: Omit<RoadmapTask, 'id' | 'done'>) => void;
  onDeleteTask: (id: string) => void;
}

const PHASES: RoadmapTask['phase'][] = [
  'Days 1–30: Establish',
  'Days 31–60: Prove Delivery',
  'Days 61–90: Repeat & Validate',
];

const TRACKS: Array<'All' | RoadmapTask['track']> = [
  'All',
  'Foundation',
  'Sales Readiness',
  'Market Conversations',
  'Delivery & Legal',
  'SaaS Validation',
];

export function RoadmapTab({
  roadmap,
  onToggleTask,
  onAddTask,
  onDeleteTask,
}: RoadmapTabProps) {
  const [trackFilter, setTrackFilter] = useState<'All' | RoadmapTask['track']>('All');
  const [title, setTitle] = useState('');
  const [phase, setPhase] = useState<RoadmapTask['phase']>('Days 1–30: Establish');
  const [track, setTrack] = useState<RoadmapTask['track']>('Sales Readiness');
  const [owner, setOwner] = useState('Founder');

  const doneCount = roadmap.filter((t) => t.done).length;
  const pct = roadmap.length > 0 ? Math.round((doneCount / roadmap.length) * 100) : 0;

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddTask({
      title: title.trim(),
      phase,
      weekLabel: phase === 'Days 1–30: Establish' ? 'Month 1' : phase === 'Days 31–60: Prove Delivery' ? 'Month 2' : 'Month 3',
      track,
      owner: owner.trim() || 'Founder',
    });
    setTitle('');
  };

  return (
    <div className="space-y-6">
      {/* Progress Card */}
      <div className="bg-white border border-slate-200 rounded-lg p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-navy-900">
              30 / 90-day execution plan
            </h2>
            <p className="text-sm text-slate-600 mt-0.5 tabular-nums">
              {doneCount} of {roadmap.length} milestones complete ({pct}%)
            </p>
          </div>
          <span className="font-mono text-2xl font-semibold text-brand-teal tabular-nums">
            {pct}%
          </span>
        </div>
        <div className="mt-4 w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-brand-teal transition-all duration-200"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Add Task */}
      <form
        onSubmit={handleAdd}
        className="grid grid-cols-1 md:grid-cols-12 gap-3 p-4 bg-white border border-slate-200 rounded-lg"
      >
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add execution milestone..."
          className="md:col-span-4 px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-brand-teal focus:outline-none"
        />
        <select
          aria-label="Execution phase"
          value={phase}
          onChange={(e) => setPhase(e.target.value as RoadmapTask['phase'])}
          className="md:col-span-3 px-3 py-2 text-sm bg-white border border-slate-200 rounded-md focus:border-brand-teal focus:outline-none"
        >
          {PHASES.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
        <select
          aria-label="Workstream track"
          value={track}
          onChange={(e) => setTrack(e.target.value as RoadmapTask['track'])}
          className="md:col-span-2 px-3 py-2 text-sm bg-white border border-slate-200 rounded-md focus:border-brand-teal focus:outline-none"
        >
          {TRACKS.filter((t) => t !== 'All').map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <input
          type="text"
          aria-label="Milestone owner"
          value={owner}
          onChange={(e) => setOwner(e.target.value)}
          placeholder="Owner"
          className="md:col-span-1 px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:border-brand-teal focus:outline-none"
        />
        <button
          type="submit"
          className="md:col-span-2 inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-navy-900 hover:bg-navy-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </form>

      {/* Filter Tracks */}
      <div className="flex flex-wrap items-center gap-1.5">
        {TRACKS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTrackFilter(t)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              trackFilter === t
                ? 'bg-navy-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Phase Checklists */}
      <div className="space-y-6">
        {PHASES.map((phaseName) => {
          const tasks = roadmap.filter(
            (t) => t.phase === phaseName && (trackFilter === 'All' || t.track === trackFilter),
          );
          if (tasks.length === 0) return null;
          const phaseDone = tasks.filter((t) => t.done).length;
          return (
            <section key={phaseName} className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-4">
                <h3 className="font-display text-base font-semibold text-navy-900">
                  {phaseName}
                </h3>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {phaseDone}/{tasks.length} done
                </span>
              </div>
              <ul className="divide-y divide-slate-100">
                {tasks.map((task) => (
                  <li
                    key={task.id}
                    className="px-5 py-3.5 flex items-start justify-between gap-4 hover:bg-slate-50/60 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => onToggleTask(task.id)}
                      className="flex items-start gap-3 text-left flex-1 min-w-0 cursor-pointer"
                    >
                      <span
                        className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                          task.done
                            ? 'bg-brand-teal border-brand-teal text-white'
                            : 'bg-white border-slate-300'
                        }`}
                      >
                        {task.done && <Check className="w-3 h-3" strokeWidth={2.5} />}
                      </span>
                      <div className="min-w-0">
                        <div
                          className={`text-sm ${
                            task.done ? 'line-through text-slate-400' : 'text-navy-900 font-medium'
                          }`}
                        >
                          {task.title}
                        </div>
                        <div className="mt-0.5 text-xs text-slate-500">
                          {task.weekLabel} <span aria-hidden="true">·</span> {task.track}{' '}
                          <span aria-hidden="true">·</span> Owner: {task.owner}
                        </div>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteTask(task.id)}
                      className="p-1 text-slate-400 hover:text-red-700 transition-colors shrink-0 cursor-pointer"
                      aria-label={`Remove ${task.title}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      {/* 90-Day Decision Gate */}
      <div className="p-5 bg-white border border-slate-200 rounded-lg">
        <div className="text-xs font-semibold text-brand-teal mb-1">90-day decision gate</div>
        <p className="text-sm text-slate-700 leading-relaxed">
          Continue scaling the service offer if customers pay, delivery is repeatable, and client
          outcomes are credible. Only proceed with a SaaS MVP when multiple target customers describe
          a similar problem, show urgency, and are willing to test or pay for a solution.
        </p>
      </div>
    </div>
  );
}
