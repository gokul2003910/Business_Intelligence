import { useState, useEffect } from "react";
import { Sparkles, Server, HelpCircle, Activity } from "lucide-react";
import LocalBusinessAssistant from "./components/LocalBusinessAssistant";

export default function App() {
  const [serverHealth, setServerHealth] = useState<{ status: string; hasKey: boolean } | null>(null);

  // Check backend server health on mount
  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => {
        setServerHealth({
          status: data.status,
          hasKey: data.hasKey
        });
      })
      .catch((e) => {
        console.error("Could not reach backend health endpoint:", e);
        setServerHealth({ status: "offline", hasKey: false });
      });
  }, []);

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-800 font-sans antialiased flex flex-col justify-between" id="app_root">
      
      {/* APP HEADER */}
      <header className="bg-white border-b border-slate-100 select-none sticky top-0 z-50 shadow-2xs" id="app_header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4.5 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white shadow-xl shadow-slate-900/10" id="brand_badge">
              <Sparkles className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-900 tracking-tight leading-none">
                Aura Local BI Assistant
              </h1>
              <p className="text-[10px] text-slate-400 font-medium tracking-wider block mt-1.5 uppercase font-mono">
                AI Growth Audit &amp; Customer Sentiment Analytics
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 bg-indigo-50 border border-indigo-100/50 text-indigo-700 px-3 py-1.5 rounded-lg text-xs font-bold leading-none">
              <Activity className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
              Task 2 Dashboard
            </span>
          </div>
        </div>
      </header>

      {/* MAIN WORKSPACE */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1" id="main_workspace">
        
        {/* Module Banner description */}
        <div className="bg-slate-900 text-white rounded-2xl p-6.5 mb-8 border border-slate-800 relative overflow-hidden shadow-lg shadow-slate-950/10" id="executive_banner">
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-x-12 translate-y-12">
            <Sparkles className="w-80 h-80 text-white" />
          </div>
          <div className="relative max-w-3xl">
            <div className="flex items-center gap-2">
              <span className="text-[9px] uppercase font-bold tracking-widest bg-indigo-500/30 text-indigo-300 px-3 py-1 rounded-full">Background &amp; Solution Scope</span>
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping" />
            </div>
            <h2 className="text-xl font-bold tracking-tight mt-2 text-white">Local Business growth &amp; Customer Review Audit Engine</h2>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              When a local business faces stagnant growth, identifying the root cause requires deeper insights than generic business summaries. Aura aggregates Google Reviews transcripts, processes competitive digital positions, audits sentiment Themes, and produces a concrete <strong className="text-indigo-300 font-bold">Chronological Action Plan</strong> with prioritized fixes to turn operations around.
            </p>
          </div>
        </div>

        {/* Core Component */}
        <div id="local_business_workspace">
          <LocalBusinessAssistant />
        </div>

      </main>

      {/* APP FOOTER - Clean & Compliant */}
      <footer className="bg-white border-t border-slate-100 py-6 mt-12 select-none" id="app_footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-400">
          
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Aura Analytics Engine - Single-Screen Enterprise Tool</span>
          </div>

          {/* Infrastructure Health Status */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Server className="w-3.5 h-3.5 text-slate-300" />
              <span>Diagnostic Server:</span>
              {serverHealth ? (
                <span className={`font-mono font-bold uppercase text-[9px] px-1.5 py-0.5 rounded-sm ${
                  serverHealth.status === "ok" ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                }`}>
                  {serverHealth.status === "ok" ? "Online" : "Offline"}
                </span>
              ) : (
                <span className="animate-pulse bg-slate-50 text-slate-300 text-[9px] px-1.5 py-0.5 rounded-sm font-mono">Pinging...</span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <span>Google GenAI:</span>
              {serverHealth ? (
                <span className={`font-mono font-bold uppercase text-[9px] px-1.5 py-0.5 rounded-sm ${
                  serverHealth.hasKey ? "bg-indigo-50 text-indigo-600" : "bg-amber-100 text-amber-700"
                }`}>
                  {serverHealth.hasKey ? "Active API" : "Fallback Engine"}
                </span>
              ) : (
                <span className="animate-pulse bg-slate-50 text-slate-300 text-[9px] px-1.5 py-0.5 rounded-sm font-mono">Pinging...</span>
              )}
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}
