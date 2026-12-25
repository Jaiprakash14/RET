/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { DEFAULT_WORKSPACE_STATE, type WorkspaceState } from './data/gtmData';
import { MarketingSite, type WorkspaceTabId } from './components/MarketingSite';
import { StrategyPlatform } from './components/StrategyPlatform';
import { BookingModal } from './components/BookingModal';

const STORAGE_KEY = 'revenue_engine_tech_workspace_v2';

function loadWorkspace(): WorkspaceState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_WORKSPACE_STATE;
    const parsed = JSON.parse(raw) as Partial<WorkspaceState>;
    if (
      !parsed.funnel ||
      !Array.isArray(parsed.accounts) ||
      !Array.isArray(parsed.roadmap) ||
      !Array.isArray(parsed.scorecard)
    ) {
      return DEFAULT_WORKSPACE_STATE;
    }
    return {
      ...DEFAULT_WORKSPACE_STATE,
      ...parsed,
      funnel: { ...DEFAULT_WORKSPACE_STATE.funnel, ...parsed.funnel },
    };
  } catch {
    return DEFAULT_WORKSPACE_STATE;
  }
}

export default function App() {
  const [view, setView] = useState<'website' | 'workspace'>('website');
  const [workspaceTab, setWorkspaceTab] = useState<WorkspaceTabId>('accounts');
  const [workspace, setWorkspace] = useState<WorkspaceState>(() => loadWorkspace());

  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedEngagement, setSelectedEngagement] = useState<string | undefined>(undefined);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [workspace]);

  const openBooking = (engagementName?: string) => {
    setSelectedEngagement(engagementName);
    setBookingOpen(true);
  };

  const openWorkspace = (tab?: WorkspaceTabId) => {
    if (tab && tab !== 'pipeline') {
      setWorkspaceTab(tab);
    } else if (tab === 'pipeline') {
      setWorkspaceTab('accounts');
    }
    setView('workspace');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const backToWebsite = () => {
    setView('website');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleResetWorkspace = () => {
    setWorkspace(DEFAULT_WORKSPACE_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <>
      {view === 'website' ? (
        <MarketingSite
          onOpenWorkspace={openWorkspace}
          onOpenBooking={openBooking}
        />
      ) : (
        <StrategyPlatform
          activeTab={workspaceTab}
          onChangeTab={setWorkspaceTab}
          state={workspace}
          onUpdateState={(updater) => setWorkspace((prev) => updater(prev))}
          onResetState={handleResetWorkspace}
          onBackToSite={backToWebsite}
          onOpenBooking={() => openBooking()}
        />
      )}

      <BookingModal
        isOpen={bookingOpen}
        selectedEngagement={selectedEngagement}
        onClose={() => setBookingOpen(false)}
      />
    </>
  );
}
