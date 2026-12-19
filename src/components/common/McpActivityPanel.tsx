import React, { useState } from 'react';
import { X, Activity, ShieldAlert, RefreshCw, CheckCircle2, Clock } from 'lucide-react';
import { useApp } from '../../store/AppContext';
import { MCP_CONNECTION_STATUS, swiggyMcpAdapter } from '../../services/swiggyMcpAdapter';

export const McpActivityPanel: React.FC = () => {
  const { mcpPanelOpen, setMcpPanelOpen, mcpLogs, selectedCampus } = useApp();
  const [testing, setTesting] = useState(false);

  if (!mcpPanelOpen) return null;

  const runProbe = async () => {
    setTesting(true);
    await swiggyMcpAdapter.discoverRestaurants(selectedCampus.id);
    await swiggyMcpAdapter.discoverMenuItems({ maxPrice: 120, dietary: 'veg' });
    await swiggyMcpAdapter.checkDineoutEligibility('rest-roll-syndicate', 4);
    setTesting(false);
  };

  return (
    <div className="fixed inset-0 z-[70] flex justify-end">
      <div className="fixed inset-0 bg-charcoal-950/50 backdrop-blur-xs" onClick={() => setMcpPanelOpen(false)} />
      <aside className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl border-l border-charcoal-200 flex flex-col animate-slide-up">
        <div className="px-5 py-4 border-b border-charcoal-100 flex items-center justify-between bg-charcoal-950 text-white">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center">
              <Activity className="h-4 w-4 text-indigo-300" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold">Integration Activity Panel</h3>
              <p className="text-[11px] text-charcoal-400">Swiggy MCP vs. Simulated Demo Adapters</p>
            </div>
          </div>
          <button onClick={() => setMcpPanelOpen(false)} className="p-1.5 rounded-lg hover:bg-white/10">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-4 border-b border-charcoal-100 space-y-3 bg-indigo-50/40">
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 flex items-start gap-2.5">
            <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-900">
              <p className="font-bold">No Swiggy MCP Server Detected</p>
              <p className="mt-0.5 text-amber-800/90 leading-relaxed">{MCP_CONNECTION_STATUS.notice}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl bg-white border border-charcoal-100 p-2.5">
              <p className="text-charcoal-400 font-semibold text-[10px] uppercase">Detected MCP</p>
              <p className="font-bold text-charcoal-800 mt-0.5 truncate">google-dev-knowledge</p>
            </div>
            <div className="rounded-xl bg-white border border-charcoal-100 p-2.5">
              <p className="text-charcoal-400 font-semibold text-[10px] uppercase">Active Mode</p>
              <p className="font-bold text-indigo-700 mt-0.5">SIMULATED_DEMO</p>
            </div>
          </div>

          <button onClick={runProbe} disabled={testing} className="btn-dark w-full text-xs py-2">
            <RefreshCw className={`h-3.5 w-3.5 ${testing ? 'animate-spin' : ''}`} />
            {testing ? 'Running Simulated Adapter Calls...' : 'Run Adapter Diagnostic Trace'}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-charcoal-400">
            Live Adapter Telemetry ({mcpLogs.length})
          </p>
          {mcpLogs.map((log) => (
            <div key={log.id} className="rounded-xl border border-charcoal-100 bg-charcoal-50/50 p-3 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-charcoal-900 truncate">{log.toolName}</span>
                <span
                  className={`pill-badge text-[9px] px-1.5 py-0.5 ${
                    log.status === 'SUCCESS'
                      ? 'bg-emerald-50 text-emerald-700'
                      : log.status === 'FALLBACK'
                      ? 'bg-swiggy-50 text-swiggy-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {log.status}
                </span>
              </div>
              <p className="text-xs text-charcoal-600 leading-snug">{log.summary}</p>
              <pre className="text-[10px] font-mono bg-charcoal-900 text-charcoal-200 rounded-lg p-2 overflow-x-auto">
                {log.payloadPreview}
              </pre>
              <div className="flex items-center justify-between text-[10px] text-charcoal-400">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3 text-indigo-500" />
                  {log.mode}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {log.timestamp} • {log.latencyMs}ms
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="p-3 border-t border-charcoal-100 text-[11px] text-charcoal-500 bg-charcoal-50">
          See <code className="font-mono font-semibold text-charcoal-800">MCP_INTEGRATION.md</code> for real vs.
          simulated capability boundaries.
        </div>
      </aside>
    </div>
  );
};
