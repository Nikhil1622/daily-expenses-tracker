import React, { useState } from 'react';
import PhoneSimulator from './components/PhoneSimulator';
import DeveloperHub from './components/DeveloperHub';
import { 
  Terminal, 
  Trash2, 
  Code, 
  Smartphone, 
  Layout, 
  Sparkles,
  RefreshCw
} from 'lucide-react';

export default function App() {
  const [logs, setLogs] = useState<string[]>([
    "[05:33:40] Initializing Flutter Applet Sandbox Engine...",
    "[05:33:40] Secure Firestore database cache synced: cacheSizeBytes = UNLIMITED.",
    "[05:33:41] Firebase Security Rules validator compiled: Zero-Trust Fortress Rules active.",
    "[05:33:41] Dynamic Material 3 seed color palettes injected.",
    "[05:33:42] Developer Hub connected. Code templates ready."
  ]);

  const handleSyncLog = (message: string) => {
    const timestamp = new Date().toTimeString().split(' ')[0];
    setLogs(prev => [`[${timestamp}] ${message}`, ...prev.slice(0, 39)]); // Limit to last 40 logs
  };

  const clearLogs = () => {
    setLogs([`[${new Date().toTimeString().split(' ')[0]}] System logs cleared.`]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans overflow-x-hidden selection:bg-indigo-500/30">
      
      {/* Universal Desktop Top Banner */}
      <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 z-10 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-gradient-to-tr from-indigo-600 to-violet-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Code className="text-white h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-display font-bold text-white tracking-tight leading-none">Expensio Developer Suite</h1>
              <span className="text-[10px] bg-indigo-500/15 text-indigo-400 font-semibold px-2 py-0.5 rounded-full border border-indigo-500/20">
                Flutter + Firebase
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Flutter Material 3 Clean Architecture client with Zero-Trust Secure Firestore rules.
            </p>
          </div>
        </div>

        {/* Visual Info Tags */}
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-slate-950 rounded-lg border border-slate-800">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Firestore Offline Sync Simulator</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-slate-950 rounded-lg border border-slate-800">
            <span className="w-2 h-2 rounded-full bg-violet-400"></span>
            <span>Riverpod 2.x State Engine</span>
          </div>
        </div>
      </header>

      {/* Main Split Layout Workspace */}
      <main className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
        
        {/* LEFT COLUMN: INTERACTIVE MOBILE PREVIEW FRAME */}
        <section id="simulator-section" className="w-full lg:w-[420px] bg-slate-950 border-r border-slate-900 flex flex-col items-center justify-center p-4 md:p-6 overflow-y-auto shrink-0 relative">
          
          {/* Ambient Background decoration glow */}
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-violet-500/5 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="text-center mb-4 z-10">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-1.5">
              <Smartphone className="h-3.5 w-3.5 text-indigo-400" />
              Material 3 Mobile Sandbox
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Interact with the app. Try adding expenses, toggling WiFi offline, and modifying profile.
            </p>
          </div>

          <PhoneSimulator onSyncLog={handleSyncLog} />

          {/* Activity Log Terminal */}
          <div className="w-full max-w-[340px] mt-6 bg-slate-900/60 rounded-2xl border border-slate-800/80 p-3 shadow-md z-10">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <Terminal className="h-3 w-3 text-indigo-400" />
                Firestore Transaction Engine Logs
              </div>
              <button 
                id="clear-logs-btn"
                onClick={clearLogs}
                className="text-[9px] text-slate-500 hover:text-slate-300 transition-all cursor-pointer"
                title="Clear Logs Console"
              >
                Clear
              </button>
            </div>
            
            <div className="h-28 overflow-y-auto space-y-1 font-mono text-[10px] text-slate-400 pr-1 select-text scrollbar-thin">
              {logs.map((log, index) => {
                let colorClass = "text-slate-400";
                if (log.includes("[Notification Trigger]") || log.includes("[Offline Caching]")) {
                  colorClass = "text-amber-400";
                } else if (log.includes("success") || log.includes("SUCCESS") || log.includes("recorded") || log.includes("synced")) {
                  colorClass = "text-emerald-400";
                } else if (log.includes("Security") || log.includes("Auth")) {
                  colorClass = "text-indigo-400 font-medium";
                } else if (log.includes("Deleted")) {
                  colorClass = "text-red-400";
                }
                return (
                  <div key={index} className={`leading-normal ${colorClass} break-all hover:bg-slate-800/20 px-1 rounded transition-all`}>
                    {log}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: CODE HUB EXPLORER */}
        <section id="devhub-section" className="flex-1 min-w-0 h-full overflow-hidden">
          <DeveloperHub />
        </section>

      </main>

    </div>
  );
}
