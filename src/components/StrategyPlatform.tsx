import {
  ArrowLeft,
  Building2,
  BarChart3,
  Radar,
  Mail,
  CheckSquare,
  ClipboardCheck,
  FileText,
  RotateCcw,
} from 'lucide-react';
import type {
  BuyingSignal,
  FunnelModel,
  RoadmapTask,
  ScorecardRow,
  SequenceStep,
  TargetAccount,
  WorkspaceState,
} from '../data/gtmData';
import type { WorkspaceTabId } from './MarketingSite';
import { AccountsTab } from './platform/AccountsTab';
import { FunnelTab } from './platform/FunnelTab';
import { SignalsTab } from './platform/SignalsTab';
import { SequenceTab } from './platform/SequenceTab';
import { RoadmapTab } from './platform/RoadmapTab';
import { ScorecardTab } from './platform/ScorecardTab';
import { ExportTab } from './platform/ExportTab';
import { RetLogo } from './RetLogo';

interface StrategyPlatformProps {
  activeTab: WorkspaceTabId;
  onChangeTab: (tab: WorkspaceTabId) => void;
  state: WorkspaceState;
  onUpdateState: (updater: (prev: WorkspaceState) => WorkspaceState) => void;
  onResetState: () => void;
  onBackToSite: () => void;
  onOpenBooking: () => void;
}

const NAV_ITEMS: Array<{
  id: WorkspaceTabId;
  label: string;
  icon: typeof Building2;
}> = [
  { id: 'accounts', label: 'Target Accounts', icon: Building2 },
  { id: 'signals', label: 'Buying Signals', icon: Radar },
  { id: 'sequences', label: 'Outbound Studio', icon: Mail },
  { id: 'funnel', label: 'Revenue Scenarios', icon: BarChart3 },
  { id: 'roadmap', label: '30/90-Day Plan', icon: CheckSquare },
  { id: 'scorecard', label: 'Weekly Scorecard', icon: ClipboardCheck },
  { id: 'export', label: 'Brief & PDFs', icon: FileText },
];

export function StrategyPlatform({
  activeTab,
  onChangeTab,
  state,
  onUpdateState,
  onResetState,
  onBackToSite,
  onOpenBooking,
}: StrategyPlatformProps) {
  const highFitAccounts = state.accounts.filter((a) => a.icpFit === 'High').length;
  const doneRoadmapCount = state.roadmap.filter((t) => t.done).length;
  const currentTabLabel = NAV_ITEMS.find((i) => i.id === activeTab)?.label || 'Workspace';

  const handleUpdateMeta = (
    field: 'companyName' | 'primaryMarket' | 'icpSummary' | 'firstOffer',
    value: string,
  ) => {
    onUpdateState((prev) => ({ ...prev, [field]: value }));
  };

  const handleUpdateFunnel = (patch: Partial<FunnelModel>) => {
    onUpdateState((prev) => ({ ...prev, funnel: { ...prev.funnel, ...patch } }));
  };

  const handleAddAccount = (account: Omit<TargetAccount, 'id'>) => {
    const newId = `acc-${Date.now()}`;
    onUpdateState((prev) => ({
      ...prev,
      accounts: [{ ...account, id: newId }, ...prev.accounts],
    }));
  };

  const handleUpdateAccount = (id: string, patch: Partial<TargetAccount>) => {
    onUpdateState((prev) => ({
      ...prev,
      accounts: prev.accounts.map((a) => (a.id === id ? { ...a, ...patch } : a)),
    }));
  };

  const handleDeleteAccount = (id: string) => {
    onUpdateState((prev) => ({
      ...prev,
      accounts: prev.accounts.filter((a) => a.id !== id),
    }));
  };

  const handleToggleSignal = (id: string) => {
    onUpdateState((prev) => ({
      ...prev,
      signals: prev.signals.map((s) => (s.id === id ? { ...s, active: !s.active } : s)),
    }));
  };

  const handleAddSignal = (signal: Omit<BuyingSignal, 'id'>) => {
    const newId = `sig-${Date.now()}`;
    onUpdateState((prev) => ({
      ...prev,
      signals: [{ ...signal, id: newId }, ...prev.signals],
    }));
  };

  const handleDeleteSignal = (id: string) => {
    onUpdateState((prev) => ({
      ...prev,
      signals: prev.signals.filter((s) => s.id !== id),
    }));
  };

  const handleUpdateStep = (id: string, patch: Partial<SequenceStep>) => {
    onUpdateState((prev) => ({
      ...prev,
      sequence: prev.sequence.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const handleAddStep = () => {
    const lastDay = state.sequence[state.sequence.length - 1]?.day || 0;
    const newStep: SequenceStep = {
      id: `seq-${Date.now()}`,
      day: lastDay + 4,
      channel: 'Email',
      subject: 'Follow-up on {{signal}}',
      body: 'Hi {{firstName}},\n\nChecking back in regarding {{signal}} at {{company}}. Let me know if reviewing a focused GTM Foundation Sprint is useful this quarter.',
    };
    onUpdateState((prev) => ({ ...prev, sequence: [...prev.sequence, newStep] }));
  };

  const handleDeleteStep = (id: string) => {
    onUpdateState((prev) => ({
      ...prev,
      sequence: prev.sequence.filter((s) => s.id !== id),
    }));
  };

  const handleToggleTask = (id: string) => {
    onUpdateState((prev) => ({
      ...prev,
      roadmap: prev.roadmap.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    }));
  };

  const handleAddTask = (task: Omit<RoadmapTask, 'id' | 'done'>) => {
    const newTask: RoadmapTask = {
      ...task,
      id: `rm-${Date.now()}`,
      done: false,
    };
    onUpdateState((prev) => ({ ...prev, roadmap: [...prev.roadmap, newTask] }));
  };

  const handleDeleteTask = (id: string) => {
    onUpdateState((prev) => ({
      ...prev,
      roadmap: prev.roadmap.filter((t) => t.id !== id),
    }));
  };

  const handleUpdateScorecard = (id: string, patch: Partial<ScorecardRow>) => {
    onUpdateState((prev) => ({
      ...prev,
      scorecard: prev.scorecard.map((r) => (r.id === id ? { ...r, ...patch } : r)),
    }));
  };

  return (
    <div className="min-h-screen bg-[#f6f8fb] text-navy-900 flex flex-col lg:flex-row">
      {/* Executive Navy Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-[264px] shrink-0 bg-navy-900 text-slate-200 border-r border-navy-800 sticky top-0 h-screen">
        <div className="h-16 px-5 flex items-center border-b border-navy-800">
          <button
            type="button"
            onClick={onBackToSite}
            className="inline-flex items-center cursor-pointer"
            aria-label="Back to RET website"
          >
            <RetLogo variant="dark" size="sm" inline showFullName={false} />
          </button>
        </div>

        <div className="px-4 pt-5 pb-3 border-b border-navy-800">
          <div className="text-[11px] font-medium text-brand-teal-light px-2">Operating workspace</div>
          <div className="mt-0.5 text-sm font-semibold text-white px-2 truncate">
            {state.companyName || 'RET · Revenue Engine Technology'}
          </div>
          <div className="text-xs text-slate-400 px-2 truncate mt-0.5 tabular-nums">
            {highFitAccounts} high-fit · {doneRoadmapCount}/{state.roadmap.length} tasks
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto" aria-label="Operating workspace sections">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-navy-800 text-brand-teal-light'
                    : 'text-slate-300 hover:bg-navy-800/60 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-navy-800 space-y-1.5">
          <button
            type="button"
            onClick={onResetState}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-400 hover:text-white hover:bg-navy-800 rounded-md transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            Reset sample workspace
          </button>
          <button
            type="button"
            onClick={onBackToSite}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-200 hover:text-white hover:bg-navy-800 rounded-md transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
            Back to website
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackToSite}
              className="lg:hidden inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-navy-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Site
            </button>
            <span className="lg:hidden text-slate-300">/</span>
            <div className="text-sm text-slate-500 truncate">
              <span className="hidden sm:inline">Workspace / </span>
              <span className="font-medium text-navy-900">{currentTabLabel}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenBooking}
            className="px-4 py-2 text-sm font-medium text-white bg-navy-900 hover:bg-navy-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Discovery
          </button>
        </header>

        {/* Mobile Tab Switcher */}
        <nav
          className="lg:hidden bg-white border-b border-slate-200 px-4 py-2 flex items-center gap-1.5 overflow-x-auto"
          aria-label="Workspace tabs"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeTab(item.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-navy-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8 max-w-[1160px] w-full mx-auto">
          {activeTab === 'accounts' && (
            <AccountsTab
              accounts={state.accounts}
              onAddAccount={handleAddAccount}
              onUpdateAccount={handleUpdateAccount}
              onDeleteAccount={handleDeleteAccount}
            />
          )}
          {activeTab === 'signals' && (
            <SignalsTab
              signals={state.signals}
              onToggleSignal={handleToggleSignal}
              onAddSignal={handleAddSignal}
              onDeleteSignal={handleDeleteSignal}
            />
          )}
          {activeTab === 'sequences' && (
            <SequenceTab
              sequence={state.sequence}
              onUpdateStep={handleUpdateStep}
              onAddStep={handleAddStep}
              onDeleteStep={handleDeleteStep}
            />
          )}
          {activeTab === 'funnel' && (
            <FunnelTab
              companyName={state.companyName}
              primaryMarket={state.primaryMarket}
              icpSummary={state.icpSummary}
              firstOffer={state.firstOffer}
              funnel={state.funnel}
              onUpdateMeta={handleUpdateMeta}
              onUpdateFunnel={handleUpdateFunnel}
            />
          )}
          {activeTab === 'roadmap' && (
            <RoadmapTab
              roadmap={state.roadmap}
              onToggleTask={handleToggleTask}
              onAddTask={handleAddTask}
              onDeleteTask={handleDeleteTask}
            />
          )}
          {activeTab === 'scorecard' && (
            <ScorecardTab scorecard={state.scorecard} onUpdateRow={handleUpdateScorecard} />
          )}
          {activeTab === 'export' && <ExportTab state={state} />}
        </main>
      </div>
    </div>
  );
}
