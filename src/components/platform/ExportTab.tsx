import { useState, useMemo } from 'react';
import { Copy, Check, Download, FileDown } from 'lucide-react';
import type { WorkspaceState } from '../../data/gtmData';
import { PORTFOLIO_PDF_URL } from '../../data/gtmData';

interface ExportTabProps {
  state: WorkspaceState;
}

export function ExportTab({ state }: ExportTabProps) {
  const [copied, setCopied] = useState(false);

  const markdown = useMemo(() => {
    const symbol = state.funnel.currency === 'INR' ? '₹' : '$';
    const doneTasks = state.roadmap.filter((t) => t.done).length;

    return [
      `# ${state.companyName} — Operating Blueprint`,
      `Markets: ${state.primaryMarket}`,
      ``,
      `## 1. Focused Positioning & Offer`,
      `- **Primary ICP:** ${state.icpSummary}`,
      `- **First Offer:** ${state.firstOffer}`,
      ``,
      `## 2. Revenue Planning Scenario (Illustrative)`,
      `- Currency: ${state.funnel.currency}`,
      `- Target Monthly Revenue: ${symbol}${state.funnel.monthlyRevenueTarget.toLocaleString('en-IN')}`,
      `- Average Monthly Engagement Value: ${symbol}${state.funnel.avgRetainerValue.toLocaleString('en-IN')}`,
      `- Positive Reply Rate Assumption: ${state.funnel.positiveReplyRate.toFixed(1)}%`,
      ``,
      `## 3. Target Accounts (${state.accounts.length})`,
      ...state.accounts.map(
        (a) => `- **${a.company}** (${a.region} · ${a.segment} · ${a.icpFit} Fit · ${a.stage}) — ${a.trigger}`,
      ),
      ``,
      `## 4. Weekly Founder Scorecard`,
      ...state.scorecard.map(
        (s) => `- **${s.area}** [${s.status}]: ${s.measure} — ${s.currentNote}`,
      ),
      ``,
      `## 5. 30 / 90-Day Execution Plan (${doneTasks}/${state.roadmap.length} complete)`,
      ...state.roadmap.map(
        (t) => `- [${t.done ? 'x' : ' '}] ${t.title} _(${t.phase} · ${t.track})_`,
      ),
      ``,
      `_Note: Planning document only; replace illustrative sample records and targets with verified client data before external sharing._`,
    ].join('\n');
  }, [state]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(markdown).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    const slug = (state.companyName || 'revenue-engine').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${slug}-operating-brief.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-navy-900">
            Export brief &amp; official documents
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Download your live workspace snapshot or open the public company portfolio PDF.
          </p>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-navy-900 bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-brand-teal" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Markdown
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-navy-900 hover:bg-navy-800 rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Download .md
          </button>
        </div>
      </div>

      {/* Public Company Portfolio PDF */}
      <div>
        <a
          href={PORTFOLIO_PDF_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 p-4 bg-white border border-slate-200 hover:border-brand-teal rounded-lg transition-colors max-w-md"
        >
          <div>
            <div className="text-sm font-semibold text-navy-900">Company Portfolio PDF</div>
            <div className="text-xs text-slate-500 mt-0.5">7-page public service portfolio</div>
          </div>
          <FileDown className="w-5 h-5 text-brand-teal shrink-0" />
        </a>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg p-6 overflow-x-auto">
        <pre className="font-mono text-xs sm:text-[13px] text-slate-800 leading-relaxed whitespace-pre-wrap">
          {markdown}
        </pre>
      </div>
    </div>
  );
}
